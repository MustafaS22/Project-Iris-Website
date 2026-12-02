'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

const scenes = [
  { label: 'Desktop', title: 'Make room for a longer conversation.', text: 'Ask a question, attach a file, or type @ to bring a source or tool into chat. Pick up previous conversations from the sidebar.', image: '/images/tour/desktop.webp', w: 2080, h: 1446, alt: 'Iris desktop chat and composer' },
  { label: 'Notch', title: 'Ask without leaving your work.', text: 'Summon Iris at the top of your screen. Type or speak, attach an image, and open the full conversation when you need more space.', image: '/images/tour/notch.webp', w: 1198, h: 598, alt: 'Expanded Iris notch with text, microphone and attachment controls' },
  { label: 'Floating', title: 'Get help right where you’re looking.', text: 'Keep Iris beside the app you’re using. With screen access and a supported model, Iris can point to a control, label a diagram, or sketch an explanation.', image: '/images/tour/floating.webp', w: 740, h: 956, alt: 'Floating Iris with the guide-in-an-app control' },
  { label: 'Drafting', title: 'Write in the field you’re already in.', text: 'Double-tap your drafting shortcut to rewrite selected text or start a reply from the context you share. Edit the result before sending.', image: '/images/tour/drafting.jpg', w: 1300, h: 883, alt: 'The Iris onboarding lesson for Double Tap drafting in TextEdit' },
  { label: 'Knowledge', title: 'Give answers more context.', text: 'Bring in files, notes, and selected connections. Use @ to reference a source in chat, or scan enabled sources to save useful details to memory.', image: '/images/tour/connections.jpg', w: 1622, h: 1446, alt: 'Iris Knowledge showing Scan now and the Connections section' },
  { label: 'Agents', title: 'Hand off the longer jobs.', text: 'Start a specialist agent for a larger task, then follow its progress while you keep using Iris. Give each agent a specific brief.', image: '/images/tour/agents.jpg', w: 1300, h: 851, alt: 'Iris Agents showing several agents and an example task' },
  { label: 'Create', title: 'Turn a prompt into something you can open.', text: 'Choose a creation tool with @ in chat. Ask for a document, website, or image and open the resulting file from the conversation.', image: '/images/current/desktop.jpg', w: 1700, h: 1182, alt: 'Iris chat with Website and Document creation tools' },
  { label: 'Library', title: 'Find what you made again.', text: 'Reopen generated files, projects, and study material from the Library. Bring a saved item back into chat to keep working on it.', image: '/images/tour/library.jpg', w: 1300, h: 873, alt: 'Iris Library with Files, Study, Projects and Drafts categories' },
  { label: 'Voice & setup', title: 'Choose how Iris listens and answers.', text: 'Set a voice and keyboard shortcuts, then pick OpenAI, Gemini, Claude, OpenRouter, Groq, Ollama Cloud, or a local model through LM Studio. Manage screen and folder access in Settings.', image: '/images/tour/voice.jpg', w: 1300, h: 1078, alt: 'Iris onboarding with Gemini, VoiceBox, and macOS voice options' },
];
const last = scenes.length - 1;

/** The real app screens on a slowly turning drum. Page scroll turns it; dragging, the arrows,
 *  the scene names and the arrow keys move between scenes. Reduced motion and small screens
 *  get a flat, swipeable row instead. */
export function ProductTour({ animated }: { animated: boolean }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const [flat, setFlat] = useState(true);
  const active = Math.min(last, Math.max(0, Math.round(turn)));

  useEffect(() => {
    const query = matchMedia('(max-width: 760px), (max-height: 620px)');
    const sync = () => setFlat(query.matches || !animated);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [animated]);

  // Scroll position inside the tall section sets the drum's turn.
  useEffect(() => {
    if (flat) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = section.current, panel = stage.current;
      if (!box || !panel) return;
      const distance = box.offsetHeight - panel.offsetHeight;
      const progress = Math.min(1, Math.max(0, -box.getBoundingClientRect().top / Math.max(1, distance)));
      setTurn(progress * last);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, [flat]);

  const scrollFor = useCallback((index: number) => {
    const box = section.current, panel = stage.current;
    if (!box || !panel) return 0;
    const top = box.getBoundingClientRect().top + scrollY;
    return top + (box.offsetHeight - panel.offsetHeight) * (index / last);
  }, []);

  const go = useCallback((index: number) => {
    const target = Math.min(last, Math.max(0, index));
    if (flat) {
      const row = drum.current;
      const card = row?.children[target] as HTMLElement | undefined;
      if (row && card) row.scrollTo({ left: card.offsetLeft - row.offsetLeft - 20, behavior: animated ? 'smooth' : 'auto' });
      setTurn(target);
      return;
    }
    scrollTo({ top: scrollFor(target), behavior: 'smooth' });
  }, [flat, animated, scrollFor]);

  // Drag turns the drum by scrolling the page, so scroll stays the single source of truth.
  useEffect(() => {
    const panel = stage.current;
    if (flat || !panel) return;
    let startX = 0, startY = 0, dragging = false, moved = false;
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragging = true; moved = false; startX = event.clientX; startY = scrollY;
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      if (!moved) return;
      const width = (drum.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 600;
      const perScene = scrollFor(1) - scrollFor(0);
      scrollTo({ top: startY - dx / width * perScene, behavior: 'instant' as ScrollBehavior });
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (moved) {
        const perScene = scrollFor(1) - scrollFor(0);
        go(Math.round((scrollY - scrollFor(0)) / perScene));
      }
    };
    const click = (event: MouseEvent) => { if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; } };
    panel.addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    panel.addEventListener('click', click, true);
    return () => { panel.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); panel.removeEventListener('click', click, true); };
  }, [flat, go, scrollFor]);

  // Flat row: the card nearest the left edge is the active scene.
  useEffect(() => {
    const row = drum.current;
    if (!flat || !row) return;
    const sync = () => {
      const cards = [...row.children] as HTMLElement[];
      let best = 0, gap = Infinity;
      cards.forEach((card, i) => { const d = Math.abs(card.offsetLeft - row.offsetLeft - 20 - row.scrollLeft); if (d < gap) { gap = d; best = i; } });
      setTurn(best);
    };
    row.addEventListener('scroll', sync, { passive: true });
    return () => row.removeEventListener('scroll', sync);
  }, [flat]);

  const keys = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(active === last ? 0 : active + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(active === 0 ? last : active - 1); }
  };

  const scene = scenes[active];
  return <section ref={section} className={'tour ' + (flat ? 'is-flat' : 'is-drum')} id="features" aria-labelledby="tour-title" style={flat ? undefined : { height: `calc(100vh + ${last * 28}vh)` }}>
    <div ref={stage} className="tour-stage">
      <div className="tour-head">
        <h2 id="tour-title">See Iris at work.</h2>
        <p>Real screens from Iris for Mac. Scroll, drag, or pick a scene.</p>
      </div>
      <div className="tour-drum" ref={drum} role="group" aria-roledescription="carousel" aria-label="Iris screens" tabIndex={0} onKeyDown={keys}>
        {scenes.map((s, i) => {
          const n = scenes.length, delta = ((i - turn + n * 1.5) % n) - n / 2, angle = delta * 34;
          const style = flat ? undefined : {
            transform: `translate(-50%, -50%) translateZ(calc(var(--radius) * -1)) rotateY(${angle}deg) translateZ(var(--radius))`,
            opacity: Math.abs(delta) > 2.6 ? 0 : 1 - Math.max(0, Math.abs(delta) - .2) * .22,
            filter: `brightness(${1 - Math.min(.5, Math.abs(delta) * .16)})`,
            zIndex: 20 - Math.round(Math.abs(delta) * 4),
            visibility: Math.abs(delta) > 2.8 ? 'hidden' as const : undefined,
          };
          return <figure key={s.label} className="tour-card" style={style} aria-hidden={!flat && i !== active ? true : undefined} aria-label={`${i + 1} of ${scenes.length}: ${s.label}`} onClick={() => i !== active && go(i)}>
            <img src={s.image} width={s.w} height={s.h} alt={s.alt} loading={i < 2 || i === last ? 'eager' : 'lazy'} decoding="async" draggable={false}/>
                      </figure>;
        })}
      </div>
      <div className="tour-controls">
        <button type="button" className="tour-arrow" onClick={() => go(active === 0 ? last : active - 1)} aria-label="Previous scene"><ArrowLeft size={18}/></button>
        <div className="tour-scenes" role="group" aria-label="Scenes">
          {scenes.map((s, i) => <button type="button" key={s.label} aria-current={i === active ? 'true' : undefined} onClick={() => go(i)}>{s.label}</button>)}
        </div>
        <button type="button" className="tour-arrow" onClick={() => go(active === last ? 0 : active + 1)} aria-label="Next scene"><ArrowRight size={18}/></button>
      </div>
      <div className="tour-caption" aria-live="polite"><h3>{scene.title}</h3><p>{scene.text}</p></div>
    </div>
  </section>;
}
