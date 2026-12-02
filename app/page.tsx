'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Footer, Nav, size, useRelease } from './components';
import { usePlatform } from './use-platform';
import { ProductTour } from './product-tour';
import { IrisPuck } from './iris-puck';
import { Modules } from './home-modules';
import './home.css';

export default function Home() {
  const platform = usePlatform();
  const windows = platform === 'windows';
  const release = useRelease(windows ? 'windows' : 'macos');
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAnimated(!query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const device = windows ? 'PC' : 'Mac';
  const r = release.value;
  const file = r ? (windows ? `Iris-Windows-${r.version}-Setup.exe` : `Iris-${r.version}.dmg`) : undefined;

  return <><Nav/><main className="home">
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">Meet Iris.<br/>It lives on your {device}.</h1>
      <p className="hero-lede">An AI assistant for your {device}. Ask a question, work through a file, or get help on your screen. Iris is a shortcut away.</p>
      <div className="hero-actions">
        <a className="button dark hero-download" href={r ? r.url : `/download${platform ? `?platform=${platform}` : ''}`} download={file}>
          <ArrowDown size={18} aria-hidden="true"/> Download for {windows ? 'Windows' : 'Mac'}
        </a>
        <a className="text-link" href="#features">See it work <ArrowRight size={16} aria-hidden="true"/></a>
      </div>
      <p className="hero-meta" aria-live="polite">
        {r ? <><span className="nowrap">Iris {r.version}</span> · <span className="nowrap">{windows ? 'Windows 11 · x64 and ARM64' : `macOS ${r.minimum}+ · Apple Silicon`}</span> · <span className="nowrap">{size(r.size)}</span></>
          : release.error ? <>Release details didn’t load. <a href="/download">Open downloads</a>.</> : <>Checking the latest version…</>}
        {!windows && <> · <a className="nowrap" href="/windows">Windows test edition</a></>}
      </p>
      <IrisPuck animated={animated}/>
    </section>

    <ProductTour animated={animated}/>

    <section className="bench" aria-labelledby="bench-title">
      <div className="bench-head">
        <h2 id="bench-title">Built into your day.</h2>
        <p>Everything here moves. Click, drag, and press the keys.</p>
      </div>
      <Modules/>
    </section>

    <section className="setup" id="setup" aria-labelledby="setup-title">
      <div className="setup-copy">
        <h2 id="setup-title">Set up Iris your way.</h2>
        <p>Choose OpenAI, Gemini, Claude, OpenRouter, Groq, Ollama Cloud, or a local model through LM Studio. Pick a voice, then give Iris access only to the sources and folders you want it to use.</p>
        <a className="text-link" href="/privacy">Read about privacy <ArrowRight size={16} aria-hidden="true"/></a>
      </div>
      <div className="install">
        <h3>Install Iris</h3>
        <p>Signed Mac updates arrive inside the app, under Settings → Updates.</p>
        <ul className="install-list">
          <li><a href="/download?platform=macos"><span><strong>Mac</strong>macOS 15+ on Apple Silicon</span><ArrowDown size={18} aria-hidden="true"/></a></li>
          <li><a href="/iphone"><span><strong>iPhone</strong>Preview companion, sideloaded</span><ArrowRight size={18} aria-hidden="true"/></a></li>
          <li><a href="/windows"><span><strong>Windows</strong>Unsigned test edition</span><ArrowRight size={18} aria-hidden="true"/></a></li>
        </ul>
        <p className="install-note">The Mac build is not Apple-notarized, so macOS may ask you to confirm it in Privacy &amp; Security.</p>
      </div>
    </section>

    <nav className="more" aria-label="More about Iris">
      <a href="/releases">Release notes <ArrowRight size={16} aria-hidden="true"/></a>
      <a href="https://github.com/MustafaS22/Project-Iris">Source on GitHub <ArrowUpRight size={16} aria-hidden="true"/></a>
      <a href="#hero-title">Back to top <ArrowRight size={16} className="up" aria-hidden="true"/></a>
    </nav>
  </main><Footer/></>;
}
