'use client';

import { Image as ImageIcon, Mic, Paperclip, RotateCcw, Wand2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function Eyes() { return <span className="mini-eyes" aria-hidden="true"><i/><i/></span>; }

/** The notch at the top of a Mac screen opens into Iris. ⌃⌥Space works here too. */
function NotchModule() {
  const [open, setOpen] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  // Peek open once when the tile first comes into view, then close again.
  useEffect(() => {
    const el = screen.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      setOpen(true);
      timer = window.setTimeout(() => setOpen(false), 2600);
    }, { threshold: .6 });
    seen.observe(el);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, []);
  // The shortcut only works while the tile is on screen.
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    let inView = false;
    const watch = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    watch.observe(el);
    const key = (event: KeyboardEvent) => {
      if (!inView) return;
      if (event.ctrlKey && event.altKey && event.code === 'Space') { event.preventDefault(); setOpen(o => !o); }
      if (event.key === 'Escape') setOpen(false);
    };
    addEventListener('keydown', key);
    return () => { watch.disconnect(); removeEventListener('keydown', key); };
  }, []);
  return <article className="module dark module-notch">
    <div className="screen" ref={screen} data-open={open || undefined}>
      <span className="menubar" aria-hidden="true"><b/><b/><b/><b/><i/><i/></span>
      <img className="screen-shot" src="/images/tour/library.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false}/>
      <button type="button" className="notch" aria-expanded={open} aria-label={open ? 'Close the Iris notch' : 'Open the Iris notch'} onClick={() => setOpen(!open)}>
        <Eyes/>
        <span className="notch-panel" aria-hidden={!open}>
          <span className="notch-field">Ask Iris…</span>
          <span className="notch-tools"><Paperclip size={15}/><ImageIcon size={15}/><Mic size={15}/></span>
        </span>
      </button>
    </div>
    <div className="module-copy"><h3>Iris lives in the notch.</h3><p>Summon it at the top of your screen with <span className="kbd small"><kbd>⌃</kbd><kbd>⌥</kbd><kbd>Space</kbd></span>. Type or speak, attach an image, then open the full chat when you need room.</p></div>
  </article>;
}

const providers = [
  ['OpenAI', 'GPT models with your own API key.'],
  ['Gemini', 'Google’s Gemini models with your API key.'],
  ['Claude', 'Anthropic’s Claude models with your API key.'],
  ['OpenRouter', 'Sign in with OpenRouter to reach many models.'],
  ['Groq', 'Fast hosted open models with your Groq key.'],
  ['Ollama Cloud', 'Ollama’s hosted models with your API key.'],
  ['LM Studio', 'A local model running on your own Mac.'],
] as const;

/** A machined knob that steps through every provider Iris can use. */
function ProviderDial() {
  const [index, setIndex] = useState(0);
  const knob = useRef<HTMLDivElement>(null);
  const step = 360 / providers.length;
  const turn = (by: number) => setIndex(i => (i + by + providers.length) % providers.length);
  const drag = (event: React.PointerEvent) => {
    const el = knob.current;
    if (!el) return;
    el.setPointerCapture(event.pointerId);
    const box = el.getBoundingClientRect();
    const angleAt = (e: { clientX: number, clientY: number }) => Math.atan2(e.clientX - (box.left + box.width / 2), -(e.clientY - (box.top + box.height / 2))) * 180 / Math.PI;
    const move = (e: PointerEvent) => setIndex(((Math.round(angleAt(e) / step) % providers.length) + providers.length) % providers.length);
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
  };
  const [name, line] = providers[index];
  return <article className="module module-dial">
    <div className="readout" aria-hidden="true"><Eyes/><span>{name}</span></div>
    <div className="dial-wrap">
      <div className="dial-ticks" aria-hidden="true">{providers.map((p, i) => <i key={p[0]} data-on={i === index || undefined} style={{ transform: `rotate(${i * step}deg)` }}/>)}</div>
      <div ref={knob} className="dial" role="slider" tabIndex={0} aria-label="AI provider" aria-valuemin={1} aria-valuemax={providers.length} aria-valuenow={index + 1} aria-valuetext={name}
        style={{ ['--turn' as string]: `${index * step}deg` }}
        onPointerDown={drag}
        onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); turn(1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); turn(-1); } }}>
        <span className="dial-cap"/>
      </div>
    </div>
    <div className="module-copy"><h3>Bring your own model.</h3><p aria-live="polite"><strong>{name}.</strong> {line}</p></div>
  </article>;
}

const shortcuts = [
  { keys: ['⌃', '⌥', 'Space'], codes: ['Control', 'Alt', 'Space'], label: 'Open the notch' },
  { keys: ['⌃', '⌥', 'F'], codes: ['Control', 'Alt', 'KeyF'], label: 'Talk to floating Iris' },
  { keys: ['⌃', '⌥', 'T'], codes: ['Control', 'Alt', 'KeyT'], label: 'Type to floating Iris' },
  { keys: ['Right ⌘ ×2'], codes: ['MetaRight'], label: 'Double-tap to draft' },
  { keys: ['Esc'], codes: ['Escape'], label: 'Dismiss' },
];

/** Keycaps press down when you press the same keys. */
function Keycaps() {
  const [down, setDown] = useState<Set<string>>(new Set());
  const [touch, setTouch] = useState(false);
  useEffect(() => setTouch(matchMedia('(hover: none)').matches), []);
  useEffect(() => {
    const name = (e: KeyboardEvent) => e.key === 'Control' ? 'Control' : e.key === 'Alt' ? 'Alt' : e.code;
    const press = (e: KeyboardEvent) => setDown(d => new Set(d).add(name(e)));
    const lift = (e: KeyboardEvent) => setDown(d => { const n = new Set(d); n.delete(name(e)); return n; });
    const clear = () => setDown(new Set());
    addEventListener('keydown', press); addEventListener('keyup', lift); addEventListener('blur', clear);
    return () => { removeEventListener('keydown', press); removeEventListener('keyup', lift); removeEventListener('blur', clear); };
  }, []);
  return <article className="module module-keys">
    <div className="module-copy"><h3>A shortcut away.</h3><p>{touch ? 'Iris’s default shortcuts. Press them on your Mac, and change any of them in Settings.' : 'Iris’s default shortcuts. Try them here, and change any of them in Settings.'}</p></div>
    <dl className="shortcut-list">
      {shortcuts.map(s => <div key={s.label}><dt className="kbd">{s.keys.map((k, i) => <kbd key={i} data-down={down.has(s.codes[i]) || undefined}>{k}</kbd>)}</dt><dd>{s.label}</dd></div>)}
    </dl>
    <p className="module-note">Prefer Right Option for drafting? Pick it in Settings.</p>
  </article>;
}

/** A floating Iris you can drag around a tiny desktop. */
function FloatingModule() {
  const area = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: .72, y: .3 });
  const place = (x: number, y: number) => setPos({ x: Math.min(.92, Math.max(.08, x)), y: Math.min(.86, Math.max(.14, y)) });
  const drag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const box = area.current?.getBoundingClientRect();
    if (!box) return;
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);
    const move = (e: PointerEvent) => place((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    const up = () => { target.removeEventListener('pointermove', move); target.removeEventListener('pointerup', up); };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', up);
  };
  return <article className="module dark module-float">
    <div className="desk" ref={area}>
      <img className="desk-window" src="/images/tour/drafting.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false}/>
      <button type="button" className="float-iris" aria-label="Floating Iris. Drag it, or use the arrow keys to move it." style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%` }}
        onPointerDown={drag}
        onKeyDown={e => { const d = { ArrowLeft: [-.05, 0], ArrowRight: [.05, 0], ArrowUp: [0, -.07], ArrowDown: [0, .07] }[e.key]; if (d) { e.preventDefault(); place(pos.x + d[0], pos.y + d[1]); } }}>
        <Eyes/>
      </button>
    </div>
    <div className="module-copy"><h3>Floating Iris stays close.</h3><p>Keep Iris beside the app you’re using, and drag it out of the way. Try moving this one.</p></div>
  </article>;
}

const rough = 'hey can u send the deck before fri, need to check the numbers';
const polished = 'Hi! Could you send the deck before Friday? I’d like to check the numbers.';

/** Drafting: the rough line rewrites itself. An illustration, not live output. */
function DraftingModule() {
  const [done, setDone] = useState(false);
  const [typed, setTyped] = useState(rough);
  useEffect(() => {
    if (!done) { setTyped(rough); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(polished); return; }
    let i = 0;
    const timer = setInterval(() => { i += 2; setTyped(polished.slice(0, i)); if (i >= polished.length) clearInterval(timer); }, 22);
    return () => clearInterval(timer);
  }, [done]);
  return <article className="module module-draft">
    <div className="module-copy"><h3>Draft where you type.</h3><p>Select text in any app and double-tap your drafting key. Iris rewrites it in place, ready for you to edit.</p></div>
    <div className="draft-field" data-done={done || undefined}>
      <span className="draft-app" aria-hidden="true"><i/><i/><i/> Mail</span>
      <p aria-live="polite">{typed}<span className="caret" aria-hidden="true"/></p>
    </div>
    <div className="draft-actions">
      <button type="button" className="button dark small-button" onClick={() => setDone(true)} disabled={done}><Wand2 size={15}/> Rewrite with Iris</button>
      {done && <button type="button" className="button small-button" onClick={() => setDone(false)}><RotateCcw size={14}/> Show original</button>}
    </div>
    <p className="module-note">An illustration. Real rewrites depend on your model and what you select.</p>
  </article>;
}

const voices = ['Gemini', 'VoiceBox', 'macOS'];

/** Voice choices, with a waveform that plays when you pick one. Visual only. */
function VoiceModule() {
  const [voice, setVoice] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => { if (!speaking) return; const t = setTimeout(() => setSpeaking(false), 1800); return () => clearTimeout(t); }, [speaking, voice]);
  return <article className="module dark module-voice">
    <div className="module-copy"><h3>Talk, and hear it back.</h3><p>Ask out loud and Iris answers in the voice you choose.</p></div>
    <div className="voice-wave" data-speaking={speaking || undefined} aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ ['--i' as string]: i }}/>)}</div>
    <div className="voice-chips" role="radiogroup" aria-label="Voice">
      {voices.map((v, i) => <button type="button" role="radio" aria-checked={voice === i} key={v} onClick={() => { setVoice(i); setSpeaking(true); }}>{v}</button>)}
    </div>
  </article>;
}

export function Modules() {
  return <div className="modules">
    <NotchModule/>
    <ProviderDial/>
    <Keycaps/>
    <FloatingModule/>
    <DraftingModule/>
    <VoiceModule/>
  </div>;
}
