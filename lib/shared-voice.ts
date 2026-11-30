interface VoiceEnvironment {
 DB?: D1Database;
 FISH_API_KEY?: string;
 FISH_SECONDARY_API_KEY?: string;
 FISH_VOICE_ID?: string;
}
const additionalVoices = {
 ananya: '4c7e69d6cdd84c028eb48e6ebc9b40ad',
 tamanna: '2b0810dbcafd4c3c96caf81b8337d301',
} as const;
const secondaryVoices = {
 surya: '2b76284487a844e98d56bb834ddce99e',
 'surya-old': 'f1c4520623f2495a91a5deed83d799f9',
 kratos: 'b56bd7aa995f4a8dacd66764bad7a6f8',
} as const;

function isSecondaryVoice(slug: string): slug is keyof typeof secondaryVoices {
 return Object.hasOwn(secondaryVoices, slug);
}

export function isSharedVoice(slug: string): slug is SharedVoice {
 return slug === 'simonne' || Object.hasOwn(additionalVoices, slug) || isSecondaryVoice(slug);
}
type SharedVoice = 'simonne' | keyof typeof additionalVoices | keyof typeof secondaryVoices;

const failure = (error: string, status: number) => Response.json({error}, {status, headers: {'Cache-Control':'no-store'}});
export async function sharedVoice(request: Request, env: VoiceEnvironment, voice: SharedVoice = 'simonne'): Promise<Response> {
 const apiKey = isSecondaryVoice(voice) ? env.FISH_SECONDARY_API_KEY : env.FISH_API_KEY;
 const referenceID = isSecondaryVoice(voice)
  ? secondaryVoices[voice]
  : voice === 'simonne' ? env.FISH_VOICE_ID : additionalVoices[voice];
 if (!env.DB || !env.FISH_API_KEY || !apiKey || !referenceID) return failure('The selected voice is temporarily unavailable.',503);
 const reader = request.body?.getReader();
 if (!reader) return failure('A message is required.',400);
 let total = 0;
 const chunks: Uint8Array[] = [];
 while (true) {
  const {done,value} = await reader.read();
  if (done) break;
  total += value.length;
  if (total > 6000) { await reader.cancel(); return failure('Message is too long.',413); }
  chunks.push(value);
 }
 let text: unknown;
 let format = "mp3";
 try {
  const data = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {data.set(chunk,offset); offset+=chunk.length;}
  const payload = JSON.parse(new TextDecoder().decode(data));
  text = payload.text;
  format = payload.format === "pcm" ? "pcm" : "mp3";
 } catch { return failure('Invalid speech request.',400); }
 if (typeof text !== 'string' || !text.trim() || text.length > 800) return failure('Use between 1 and 800 characters per speech request.',400);
 const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
 const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(env.FISH_API_KEY + ip));
 const fingerprint = Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
 const now = Date.now();
 const hourly = 'ip:' + Math.floor(now/3600000) + ':' + fingerprint;
 const daily = 'global:' + Math.floor(now/86400000);
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS voice_limits (bucket TEXT PRIMARY KEY, used INTEGER NOT NULL, expires INTEGER NOT NULL)').run();
 const update = (bucket:string,limit:number,expiry:number) => env.DB!.prepare(
  'INSERT INTO voice_limits (bucket,used,expires) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET used=used+1 WHERE used < ? RETURNING used'
 ).bind(bucket,expiry,limit);
 const counters = await env.DB.batch([update(hourly,60,now+7200000),update(daily,5000,now+172800000)]);
 if (counters.some(result=>!result.results.length)) return failure('The shared voice limit has been reached. Please try again later.',429);
 await env.DB.prepare('DELETE FROM voice_limits WHERE expires < ?').bind(now).run();
 let upstream: Response;
 try {
  upstream = await fetch('https://api.fish.audio/v1/tts',{
   method:'POST',
   headers:{'Authorization':'Bearer '+apiKey,'Content-Type':'application/json','model':'s2.1-pro-free'},
   body:JSON.stringify({text:text.trim(),reference_id:referenceID,format,sample_rate:format === 'pcm' ? 24000 : 44100,latency:'normal',normalize:true}),
   signal:AbortSignal.any([request.signal,AbortSignal.timeout(60000)])
  });
 } catch { return failure('The voice could not finish speaking. Please try again.',503); }
 if (!upstream.ok) {
  if (upstream.status===429) return failure('Fish Audio is busy. Please try again shortly.',429);
  return failure('The selected voice is temporarily unavailable. Your text reply is kept.',503);
 }
 if (!(upstream.headers.get('Content-Type') || '').toLowerCase().startsWith('audio/')) return failure('The voice service returned an invalid response.',502);
 return new Response(upstream.body,{headers:{'Content-Type':format === 'pcm' ? 'audio/pcm' : 'audio/mpeg','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
