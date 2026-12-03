'use client';

import { useState, type ReactNode } from 'react';

/** Two install routes as tabs, so only one set of steps shows at a time. */
export function InstallTabs({ tabs }: { tabs: { id: string, label: string, hint: string, panel: ReactNode }[] }) {
  const [current, setCurrent] = useState(0);
  return <div className="install-tabs">
    <div className="phone-install-routes" role="tablist" aria-label="Installation methods">
      {tabs.map((t, i) => <button key={t.id} type="button" role="tab" id={`${t.id}-tab`} aria-controls={t.id} aria-selected={i === current}
        onClick={() => setCurrent(i)}
        onKeyDown={e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); const next = (i + d + tabs.length) % tabs.length; setCurrent(next); document.getElementById(`${tabs[next].id}-tab`)?.focus(); } }}
        tabIndex={i === current ? 0 : -1}><strong>{t.label}</strong><span>{t.hint}</span></button>)}
    </div>
    {tabs.map((t, i) => <section key={t.id} id={t.id} role="tabpanel" aria-labelledby={`${t.id}-tab`} hidden={i !== current} className="phone-install-method">{t.panel}</section>)}
  </div>;
}
