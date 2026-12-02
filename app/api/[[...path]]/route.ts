import { isSharedVoice, sharedVoice } from '../../../lib/shared-voice';
import { env } from 'cloudflare:workers';
import { admin, configured, cookie } from '../../../lib/auth';
import { releaseFields, sameOrigin, validDmgFooter } from '../../../lib/release-policy';
import { builtin } from '../../../lib/builtin';
import {appcast} from '../../../lib/appcast';
import {WEB_UPLOAD_LIMIT,assetName,uploadAsset,deleteAsset,readRange} from '../../../lib/github';
export const dynamic='force-dynamic';
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
async function limited(request:Request,maximum:number) {
 const reader=request.body?.getReader(); if (!reader) return new Uint8Array();
 const chunks:Uint8Array[]=[]; let size=0;
 while (true) { const {done,value}=await reader.read(); if (done) break; size+=value.length; if(size>maximum){await reader.cancel();throw new Error('Request is too large.');}chunks.push(value); }
 const bytes=new Uint8Array(size);let offset=0;for(const value of chunks){bytes.set(value,offset);offset+=value.length;}return bytes;
}
async function body(request:Request) { return JSON.parse(new TextDecoder().decode(await limited(request,10000))); }
const isWindows=(v:string)=>v.startsWith('windows-');
const clearActive=(v='')=>`UPDATE releases SET active=0 WHERE version ${isWindows(v)?'LIKE':'NOT LIKE'} 'windows-%'`;
async function current(platform='macos') { return env.DB ? await env.DB.prepare(`SELECT * FROM releases WHERE active=1 AND version ${platform==='windows'?'LIKE':'NOT LIKE'} 'windows-%' LIMIT 1`).first<any>() : null; }
function publicRelease(release:any) { return {id:release.id,version:release.version.replace(/^windows-/,''),platform:isWindows(release.version)?'windows':'macos',minimum:release.minimum,size:release.size,created:release.created,notes:release.notes,url:'/api/download/'+encodeURIComponent(release.id),builtin:false,active:release.active===1}; }
async function handle(request:Request) {
 const url=new URL(request.url), path=url.pathname.slice(5).split('/').filter(Boolean), method=request.method;
 if(method==='POST' && path.length===2 && path[0]==='voice' && isSharedVoice(path[1])) return sharedVoice(request,env,path[1]);
 if(method==='GET' && path.join('/')==='appcast') {
  const release=await current();
  return new Response(appcast(url.origin,release,release?.build?{irisBuild:release.build,irisEdSignature:release.signature}:undefined),{headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
 }
 if(method==='GET' && path.join('/')==='windows-release') { const release=await current('windows');return release?json(publicRelease(release)):json({error:'Windows is not published yet.'},404); }
 if(method==='GET' && path.join('/')==='release') { const release=await current();return json(release?publicRelease(release):builtin); }
 if(method==='GET' && path.join('/')==='releases') { const rows=await env.DB?.prepare('SELECT * FROM releases ORDER BY created DESC').all<any>();return json([...(rows?.results??[]).map(publicRelease),{...builtin,active:!(rows?.results??[]).some((r:any)=>r.active===1&&!isWindows(r.version))}]); }
 if((method==='GET'||method==='HEAD') && path[0]==='download' && path.length<=2) {
  const id=path[1];
  if(id===builtin.id) return Response.redirect(url.origin+builtin.url,302);
  const release=id
    ? await env.DB?.prepare('SELECT * FROM releases WHERE id=?').bind(id).first<any>()
    : await current();
  if(!release) return id ? json({error:'Release not found.'},404) : Response.redirect(url.origin+builtin.url,302);
  if(!/^https:\/\/github\.com\//.test(release.key)) return json({error:'This download is temporarily unavailable. Please try again later.'},503);
  return new Response(null,{status:302,headers:{Location:release.key,'Cache-Control':'public, max-age=60'}});
 }
 if(path.join('/')==='admin/session'&&method==='GET'){const user=await admin(request);return json({authenticated:!!user,email:user?.email,configured:configured()});}
 if(path[0]!=='admin')return json({error:'Not found.'},404);
 if(method!=='GET'&&!sameOrigin(request))return json({error:'This action must come from the Iris website.'},403);
 const user=await admin(request);if(!user)return json({error:'Sign in with the authorized AriZe Google account.'},401);
 if(path.join('/')==='admin/logout'&&method==='POST')return new Response(null,{status:204,headers:{'Set-Cookie':cookie('iris_session','',0),'Cache-Control':'no-store'}});
 if(!env.DB)return json({error:'Release storage is unavailable.'},503);
 const db=env.DB;
 if(path.join('/')==='admin/releases'&&method==='GET'){const rows=await db.prepare('SELECT * FROM releases ORDER BY active DESC, created DESC').all<any>();return json({releases:rows.results.map(publicRelease),current:(await current())?.id??builtin.id});}
 if(path.join('/')==='admin/activate'&&method==='POST'){
  const {id}=await body(request);if(id===builtin.id){await db.prepare(clearActive()).run();return json({ok:true});}
  const release=await db.prepare('SELECT * FROM releases WHERE id=?').bind(String(id)).first<any>();if(!release)return json({error:'That release file is not available.'},404);
  await db.batch([db.prepare(clearActive(release.version)),db.prepare('UPDATE releases SET active=1 WHERE id=?').bind(release.id)]);return json({ok:true});
 }
 if(path.join('/')==='admin/uploads'&&method==='GET'){const pending=await db.prepare("SELECT id,version,size,created FROM uploads WHERE owner=? AND state='pending' ORDER BY created DESC").bind(user.sub).all();return json(pending.results);}
 if(path.join('/')==='admin/uploads'&&method==='POST'){
  const fields=releaseFields(await body(request));
  const pending=await db.prepare("SELECT COUNT(*) AS count FROM uploads WHERE owner=? AND state='pending'").bind(user.sub).first<{count:number}>();
  if((pending?.count??0)>=3)return json({error:'Three uploads are already pending. Cancel an unfinished upload before starting another.'},409);
  if(fields.size>WEB_UPLOAD_LIMIT)return json({error:'Installers over 95 MB must be published from the terminal with scripts/publish-release.mjs.'},413);
  const id=crypto.randomUUID(),name=await assetName(fields.version,id,fields.platform==='windows');
  await db.prepare('INSERT INTO uploads(id,owner,key,multipart,version,size,notes,minimum,created,state,build,signature) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,user.sub,name,'',fields.version,fields.size,fields.notes,fields.minimum,new Date().toISOString(),'pending',fields.update?.irisBuild??null,fields.update?.irisEdSignature??null).run();
  return json({id,partSize:fields.size});
 }
 if(path[1]==='uploads'&&path[2]){
  const upload=await db.prepare('SELECT * FROM uploads WHERE id=? AND owner=?').bind(path[2],user.sub).first<any>();if(!upload)return json({error:'Upload not found.'},404);
  if(method==='DELETE'&&path.length===3){if(upload.state==='pending'){if(upload.multipart){try{await deleteAsset(upload.multipart);}catch{}}await db.prepare("UPDATE uploads SET state='cancelled' WHERE id=?").bind(upload.id).run();}return json({ok:true});}
  if(upload.state==='completed'&&method==='POST'&&path[3]==='complete')return json({ok:true,id:upload.id});
  if(upload.state!=='pending')return json({error:'This upload is no longer pending.'},409);
  if(method==='PUT'&&path[3]==='parts'&&path[4]){
   if(path[4]!=='1'||!request.body)return json({error:'Invalid upload part.'},400);
   if(Number(request.headers.get('content-length'))!==upload.size)return json({error:'Upload part size did not match. Please retry.'},400);
   if(upload.multipart){try{await deleteAsset(upload.multipart);}catch{}}
   const asset=await uploadAsset(upload.key,request.body,upload.size,isWindows(upload.version)?'application/vnd.microsoft.portable-executable':'application/x-apple-diskimage');
   await db.batch([db.prepare('UPDATE uploads SET multipart=? WHERE id=?').bind(String(asset.assetId),upload.id),db.prepare('INSERT OR REPLACE INTO upload_parts(id,upload,number,etag,size) VALUES(?,?,?,?,?)').bind(upload.id+':1',upload.id,1,asset.url,upload.size)]);
   return json({ok:true});
  }
  if(method==='POST'&&path[3]==='complete'){
   const part=await db.prepare('SELECT etag,size FROM upload_parts WHERE upload=? AND number=1').bind(upload.id).first<any>();
   if(!part||part.size!==upload.size||!upload.multipart)return json({error:'Some file parts are missing. The previous download is unchanged.'},400);
   let valid=false;
   if(isWindows(upload.version)){const bytes=await readRange(part.etag,0,64);if(bytes.length===64&&bytes[0]===77&&bytes[1]===90){const pe=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(60,true);if(pe>=64&&pe<Math.min(upload.size-4,2000000)){const signature=await readRange(part.etag,pe,4);valid=signature.length===4&&signature[0]===80&&signature[1]===69&&signature[2]===0&&signature[3]===0;}}}else valid=validDmgFooter(await readRange(part.etag,upload.size-512,512));
   if(!valid){await deleteAsset(upload.multipart);await db.prepare("UPDATE uploads SET state='invalid' WHERE id=?").bind(upload.id).run();return json({error:'This file does not match its installer format. Upload a valid Windows EXE or macOS UDIF DMG. The previous download is unchanged.'},400);}
   const created=new Date().toISOString();
   await db.batch([db.prepare(clearActive(upload.version)),db.prepare('INSERT INTO releases(id,version,key,size,notes,minimum,created,active,build,signature) VALUES(?,?,?,?,?,?,?,1,?,?)').bind(upload.id,upload.version,part.etag,upload.size,upload.notes,upload.minimum,created,upload.build,upload.signature),db.prepare("UPDATE uploads SET state='completed' WHERE id=?").bind(upload.id)]);
   return json({ok:true,id:upload.id});
  }
 }
 return json({error:'Not found.'},404);
}
export async function GET(request:Request){try{return await handle(request);}catch{return json({error:'This service is temporarily unavailable. Please try again.'},503);}}
export const HEAD=GET;
async function write(request:Request){try{return await handle(request);}catch(error){console.error('Release desk request failed:',error);return json({error:error instanceof Error&&/Enter |Choose |Release notes|Request is too large|Unexpected token|GitHub/.test(error.message)?error.message:'The update could not finish. Your current download was kept. Try again.'},400);}}
export const POST=write;export const PUT=write;export const DELETE=write;
