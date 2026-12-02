'use client';

import { useEffect, useRef, useState } from 'react';

type Mood = 'awake' | 'happy' | 'squash' | 'asleep';

/** Iris's face in space-black glass. The eyes follow the pointer, blink, smile on hover,
 *  squash when pressed and fall asleep when nobody has moved for a while. */
export function IrisPuck({ animated }: { animated: boolean }) {
  const puck = useRef<HTMLButtonElement>(null);
  const [mood, setMood] = useState<Mood>('awake');
  const [blink, setBlink] = useState(false);
  const hovering = useRef(false);

  useEffect(() => {
    if (!animated) { setMood('awake'); return; }
    let frame = 0, sleepTimer = 0, blinkTimer = 0, x = 0, y = 0;
    const look = () => {
      frame = 0;
      const el = puck.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const dx = x - (box.left + box.width / 2), dy = y - (box.top + box.height * .45);
      const reach = Math.max(Math.hypot(dx, dy), 220);
      el.style.setProperty('--lx', (dx / reach * box.width * .075).toFixed(1) + 'px');
      el.style.setProperty('--ly', (dy / reach * box.width * .05).toFixed(1) + 'px');
    };
    const rest = () => { sleepTimer = window.setTimeout(() => setMood(m => m === 'awake' ? 'asleep' : m), 14000); };
    const move = (event: PointerEvent) => {
      x = event.clientX; y = event.clientY;
      if (!frame) frame = requestAnimationFrame(look);
      clearTimeout(sleepTimer); rest();
      setMood(m => m === 'asleep' ? 'awake' : m);
    };
    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        scheduleBlink();
      }, 2600 + Math.random() * 3800);
    };
    window.addEventListener('pointermove', move, { passive: true });
    rest(); scheduleBlink();
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame); clearTimeout(sleepTimer); clearTimeout(blinkTimer); };
  }, [animated]);

  const greet = () => {
    if (!animated) return;
    setMood('squash');
    window.setTimeout(() => setMood(hovering.current ? 'happy' : 'awake'), 420);
  };

  return <div className="puck-stage" data-mood={mood} data-blink={blink || undefined} data-motion={animated ? 'on' : 'off'}>
    <button ref={puck} type="button" className="puck" aria-label="Iris. Press to say hello."
      onPointerEnter={e => { if (e.pointerType !== 'touch') { hovering.current = true; if (animated) setMood('happy'); } }}
      onPointerLeave={() => { hovering.current = false; if (animated) setMood('awake'); }}
      onPointerDown={() => { if (animated) setMood('squash'); }}
      onPointerUp={() => { if (animated) setMood(hovering.current ? 'happy' : 'awake'); }}
      onPointerCancel={() => { if (animated) setMood('awake'); }}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') greet(); }}>
      <span className="puck-eyes" aria-hidden="true"><i/><i/></span>
      <span className="puck-zz" aria-hidden="true"><b>z</b><b>z</b><b>z</b></span>
    </button>
    <span className="puck-shadow" aria-hidden="true"/>
  </div>;
}
