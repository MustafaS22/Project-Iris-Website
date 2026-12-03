'use client';
import {ArrowDown,ArrowRight} from 'lucide-react';
import {Nav,Footer,Face,Meta,useRelease,size} from '../components';
import {usePlatform} from '../use-platform';

const macSteps=[
 {title:'Open the disk image',detail:'Open the Iris DMG from your Downloads folder, then drag Iris into Applications.'},
 {title:'Allow it the first time',detail:'This build is not Apple-notarized, so macOS may say it can’t check it for malware. Click Done, open System Settings → Privacy & Security, scroll to Security and click Open Anyway, then confirm.'},
 {title:'Choose a model',detail:'Sign in with OpenRouter, add an API key from OpenAI, Gemini, Claude, Groq or Ollama Cloud, or run a local model in LM Studio. Provider charges may apply.'},
];
const windowsSteps=[
 {title:'Open the installer',detail:'Open the Iris Windows setup file on your Windows 11 PC (x64 or ARM64).'},
 {title:'Install Iris',detail:'Follow the setup steps and choose your installation folder.'},
 {title:'Choose a model',detail:'Connect an OpenAI or Gemini API key, or use a local model through LM Studio.'},
];
export default function Download(){
 const platform=usePlatform(),primary=platform??'macos',mac=useRelease('macos'),windows=useRelease('windows');
 const current=primary==='macos'?mac:windows,other=primary==='macos'?windows:mac;
 const name=primary==='macos'?'macOS':'Windows',otherName=primary==='macos'?'Windows':'macOS';
 const filename=(os:string,version:string)=>os==='windows'?`Iris-Windows-${version}-Setup.exe`:`Iris-${version}.dmg`;
 const steps=primary==='macos'?macSteps:windowsSteps;
 return <><Nav/><main className="iris-download section">
  <section className="download-hero" aria-labelledby="download-title">
   <div className="download-copy"><Face/><h1 id="download-title">Download Iris for {primary==='windows'?'Windows':'Mac'}.</h1>
    <p>Free to download. Bring your own model, and Iris is one shortcut away.</p>
    <div className="download-action">
     {current.value?<><a className="button dark" href={current.value.url} download={filename(primary,current.value.version)}><ArrowDown size={18} aria-hidden="true"/>Download for {primary==="macos"?"Mac":"Windows"}</a>
      <p className="download-meta"><Meta items={[`Iris ${current.value.version}`, primary==='macos'?'Apple Silicon':'Windows x64 and ARM64', `${primary==='macos'?'macOS':'Windows'} ${current.value.minimum}+`, size(current.value.size), primary==='macos'&&<a href="#first-open">Not Apple-notarized: how to open</a>]}/></p>
     </>:<p role="status">{current.error?`${name} download details couldn’t load. Refresh to try again.`:'Getting the current release…'}</p>}
     {primary==='windows'&&<p className="download-edition">Windows {current.value?.version} is an unsigned test edition. <a href="/windows">See compatibility &amp; setup</a>.</p>}
    </div>
    <div className="download-other"><span>Need the other version?</span>{other.value?<a href={other.value.url} download={filename(primary==='macos'?'windows':'macos',other.value.version)}>Download for {otherName}<ArrowDown size={14} aria-hidden="true"/></a>:<span role="status">{other.error?`${otherName} download is temporarily unavailable.`:`Loading ${otherName} download…`}</span>}
     {primary==='macos'&&other.value&&<small>Windows {other.value.version} · unsigned test edition</small>}
    </div>
    <a className="text-link download-history" href={`/releases?platform=${primary}`}>Release notes &amp; older versions<ArrowRight size={15} aria-hidden="true"/></a>
   </div>
   <figure className="download-stage"><img src="/images/current/desktop.jpg" alt="Iris’s desktop assistant and workspace"/></figure>
  </section>
  <aside className="phone-download-callout"><div><strong>Your companion, now on iPhone.</strong><p>Get the iPhone preview and follow the sideloading guide.</p></div><a className="text-link" href="/iphone">Iris for iPhone<ArrowRight size={16}/></a></aside>
  <section className="download-setup" aria-labelledby="setup-title"><h2 id="setup-title">Settle in on {platform==='macos'?'your Mac':platform==='windows'?'your PC':name}.</h2><ol>{steps.map(({title,detail},i)=><li key={title} id={i===1&&primary==='macos'?'first-open':undefined}><span className="download-step-mark">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{detail}</p></li>)}</ol>
   {primary==='windows'&&<p className="download-help">Review the Windows test edition’s compatibility and installation notes before installing.</p>}
  </section>
 </main><Footer/></>;
}
