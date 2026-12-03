'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';

const scenes = [
  { label: 'Desktop', title: 'Make room for a longer conversation.', text: 'Ask a question, attach a file, or type @ to bring a source or tool into chat. Pick up previous conversations from the sidebar.', image: '/images/tour/desktop.webp', w: 2080, h: 1446, alt: 'Iris desktop chat and composer' },
  { label: 'Notch', title: 'Ask without leaving your work.', text: 'Summon Iris at the top of your screen. Type or speak, attach an image, and open the full conversation when you need more space.', image: '/images/tour/notch.webp', w: 1198, h: 598, alt: 'Expanded Iris notch with text, microphone and attachment controls' },
  { label: 'Floating', title: 'Get help right where you’re looking.', text: 'Keep Iris beside the app you’re using. With screen access and a supported model, Iris can point to a control, label a diagram, or sketch an explanation.', image: '/images/tour/floating.webp', w: 740, h: 956, alt: 'Floating Iris with the guide-in-an-app control' },
  { label: 'Drafting', title: 'Write in the field you’re already in.', text: 'Double-tap your drafting shortcut to rewrite selected text or start a reply from the context you share. Edit the result before sending.', image: '/images/tour/drafting.jpg', w: 1300, h: 883, alt: 'The Iris onboarding lesson for Double Tap drafting in TextEdit' },
  { label: 'Knowledge', title: 'Give answers more context.', text: 'Bring in files, notes, and selected connections. Use @ to reference a source in chat, or scan enabled sources to save useful details to memory.', image: '/images/tour/connections.jpg', w: 1622, h: 1446, alt: 'Iris Knowledge showing Scan now and the Connections section' },
  { label: 'Agents', title: 'Hand off the longer jobs.', text: 'Start a specialist agent for a larger task, then follow its progress while you keep using Iris. Give each agent a specific brief.', image: '/images/tour/agents.jpg', w: 1300, h: 851, alt: 'Iris Agents showing several agents and an example task' },
  { label: 'Library', title: 'Find what you made again.', text: 'Reopen generated files, projects, and study material from the Library. Bring a saved item back into chat to keep working on it.', image: '/images/tour/library.jpg', w: 1300, h: 873, alt: 'Iris Library with Files, Study, Projects and Drafts categories' },
];

/** Real app screens, one at a time and large enough to read. The scene list picks the screen;
 *  on small screens the list becomes chips and the screen can be swiped. */
export function ProductTour({ animated }: { animated: boolean }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = scenes.length;
  const go = (i: number, focus = false) => {
    const next = (i + n) % n;
    setActive(next);
    const tab = tabs.current[next];
    if (focus) tab?.focus();
    // On small screens the list is a chip row: centre the chosen chip without moving the page.
    const list = tab?.parentElement;
    if (tab && list && list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: animated ? 'smooth' : 'auto' });
  };
  const keys = (event: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (d) { event.preventDefault(); go(active + d, true); }
  };
  const swipe = useRef(0);
  const scene = scenes[active];
  return <section className="tour" id="features" aria-labelledby="tour-title">
    <div className="tour-head">
      <h2 id="tour-title">See Iris at work.</h2>
      <p>Real screens from Iris for Mac.</p>
    </div>
    <div className="tour-grid">
      <div className="tour-list" role="tablist" aria-label="Iris screens" aria-orientation="vertical" onKeyDown={keys}>
        {scenes.map((s, i) => <button key={s.label} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`tour-tab-${i}`} aria-controls="tour-view" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => go(i)}>
          <span className="tour-label">{s.label}</span>
          <span className="tour-title">{s.title}</span>
          <span className="tour-text">{s.text}</span>
        </button>)}
      </div>
      <div className="tour-view" id="tour-view" role="tabpanel" aria-labelledby={`tour-tab-${active}`}
        onPointerDown={e => { swipe.current = e.clientX; }}
        onPointerUp={e => { const dx = e.clientX - swipe.current; if (Math.abs(dx) > 48) go(active + (dx < 0 ? 1 : -1)); }}>
        {scenes.map((s, i) => <img key={s.label} src={s.image} width={s.w} height={s.h} alt={s.alt} aria-hidden={i !== active} data-on={i === active || undefined} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" draggable={false}/>)}
        <div className="tour-nav">
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous screen"><ArrowLeft size={17}/></button>
          <span aria-hidden="true">{active + 1} / {n}</span>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next screen"><ArrowRight size={17}/></button>
        </div>
      </div>
      <div className="tour-caption" aria-hidden="true"><h3>{scene.title}</h3><p>{scene.text}</p></div>
    </div>
  </section>;
}
