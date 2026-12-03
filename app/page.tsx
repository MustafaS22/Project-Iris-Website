'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Footer, Meta, Nav, SendToMac, size, useIsPhone, useRelease } from './components';
import { usePlatform } from './use-platform';
import { ProductTour } from './product-tour';
import { IrisPuck } from './iris-puck';
import { Modules } from './home-modules';
import './home.css';

export default function Home() {
  const platform = usePlatform();
  const windows = platform === 'windows';
  const release = useRelease(windows ? 'windows' : 'macos');
  const phone = useIsPhone();
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAnimated(!query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  // Mac visitors (and the first paint, before detection) see Mac; everyone else sees computer.
  const mac = platform === 'macos' || platform === undefined;
  const device = mac ? 'Mac' : 'computer';
  const label = mac ? 'Download for Mac' : windows ? 'Download for Windows' : 'Download Iris';
  const r = release.value;
  const file = r ? (windows ? `Iris-Windows-${r.version}-Setup.exe` : `Iris-${r.version}.dmg`) : undefined;

  return <><Nav/><main className="home">
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">Meet Iris.<br/>It lives on your {device}.</h1>
      <p className="hero-lede">An AI assistant one shortcut away. Get a lecture slide explained, quiz yourself before an exam, or tidy an email without leaving the app you’re in.</p>
      <div className="hero-actions">
        {phone ? <SendToMac/> : <a className="button dark hero-download" href={r && (mac || windows) ? r.url : `/download${platform ? `?platform=${platform}` : ''}`} download={mac || windows ? file : undefined}>
          <ArrowDown size={18} aria-hidden="true"/> {label}
        </a>}
        {phone ? <a className="text-link" href="/iphone">Try the iPhone preview <ArrowRight size={16} aria-hidden="true"/></a> : <a className="text-link" href="#features">See it work <ArrowRight size={16} aria-hidden="true"/></a>}
      </div>
      <p className="hero-meta" aria-live="polite">
        {r ? <Meta items={[`Iris ${r.version}`, windows ? 'Windows 11' : `macOS ${r.minimum}+`, windows ? 'x64 and ARM64' : 'Apple Silicon', size(r.size), !windows && <a href="/download#first-open">Not Apple-notarized</a>]}/>
          : release.error ? <>Release details didn’t load. <a href="/download">Open downloads</a>.</> : <>Checking the latest version…</>}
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
        <h3>Also on</h3>
        <ul className="install-list">
          <li><a href="/iphone"><span><strong>iPhone</strong>Preview companion, sideloaded</span><ArrowRight size={18} aria-hidden="true"/></a></li>
          <li><a href="/windows"><span><strong>Windows</strong>Unsigned test edition</span><ArrowRight size={18} aria-hidden="true"/></a></li>
        </ul>
        <p className="install-note">Signed Mac updates arrive inside the app, under Settings → Updates.</p>
      </div>
    </section>

    <section className="faq-section" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions, answered.</h2>
      <div className="faq">
        <details><summary>Is Iris free?</summary><p>Iris is free to download. Answers come from the AI provider you choose, and providers set their own prices and free allowances. A local model in LM Studio runs on your Mac with no provider bill.</p></details>
        <details><summary>Do I need an API key?</summary><p>For most providers, yes. Create a key in your provider’s dashboard and paste it into Iris during setup. OpenRouter lets you sign in instead, and LM Studio needs no key at all.</p></details>
        <details><summary>What can Iris see on my screen?</summary><p>Only what you allow. Screen guidance uses macOS permissions you grant and the app you select. You can review or remove access in System Settings and inside Iris at any time.</p></details>
        <details><summary>What leaves my Mac?</summary><p>Conversations and imported knowledge are stored on your Mac. When you ask a question, the relevant conversation and the context you approve go to your chosen provider. <a href="/privacy">Read the privacy page</a>.</p></details>
        <details><summary>Why does macOS warn me when I first open it?</summary><p>This build is signed for updates but not Apple-notarized. If macOS blocks it, open System Settings → Privacy &amp; Security and click Open Anyway.</p></details>
        <details><summary>Which Macs does it run on?</summary><p>Macs with Apple Silicon running macOS {r?.minimum ?? '15'} or later.</p></details>
      </div>
    </section>

    <section className="cta-band" aria-labelledby="cta-title">
      <span className="cta-eyes" aria-hidden="true"><i/><i/></span>
      <h2 id="cta-title">Iris is a shortcut away.</h2>
      {phone ? <SendToMac className="button hero-download"/> : <a className="button hero-download" href={r && (mac || windows) ? r.url : '/download'} download={mac || windows ? file : undefined}><ArrowDown size={18} aria-hidden="true"/> {label}</a>}
      <p>{r ? <Meta items={[`Iris ${r.version}`, windows ? 'Windows 11' : `macOS ${r.minimum}+`, !windows && 'Apple Silicon', !windows && <a href="/download#first-open">Not Apple-notarized</a>, <a href="/releases">Release notes</a>]}/> : <a href="/releases">Release notes</a>}</p>
    </section>
  </main><Footer/></>;
}
