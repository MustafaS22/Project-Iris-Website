'use client';
import {useEffect,useState} from 'react';
import {ArrowDown,ArrowRight} from 'lucide-react';
import {Nav,Footer,Face,type Release,size} from '../components';
const keys=[['Ctrl','Alt','Space','Top-edge Iris'],['Ctrl','Alt','F','Floating Iris'],['Ctrl','Alt','T','Type to floating Iris']];
export default function Windows(){
 const[r,setR]=useState<Release|null>(null),[failed,setFailed]=useState(false);
 useEffect(()=>{fetch('/api/windows-release').then(x=>{if(!x.ok)throw Error();return x.json() as Promise<Release>;}).then(setR).catch(()=>setFailed(true));},[]);
 return <><Nav/><main className="section platform-page">
  <Face/>
  <h1>A little company.<br/>Now on&nbsp;Windows.</h1>
  <p className="page-lead">Iris for Windows brings the familiar chat, top-edge panel, floating avatar, knowledge library and study tools to your PC. Made by AriZe.</p>
  <section className="panel platform-callout" aria-labelledby="edition-title">
   <h2 id="edition-title"><span className="nowrap">Windows {r?r.version:''} ·</span> <span className="nowrap">Test edition</span></h2>
   <p>This installer is unsigned, so Windows SmartScreen will warn you. It is built on GitHub Actions and was checked on Windows 11 ARM64 in a virtual machine. The x64 build and a clean install, upgrade and uninstall have not been checked on real hardware yet. It is a subset of Iris for Mac, not a copy. Only install it if you are comfortable testing early software.</p>
   {r?<a className="button dark" href={r.url} download={'Iris-Windows-'+r.version+'-Setup.exe'}><ArrowDown size={18} aria-hidden="true"/>Download Windows {r.version} · {size(r.size)}</a>:<p role="status">{failed?<>The Windows download didn’t load. <a href="/releases?platform=windows">See all Windows releases</a>.</>:'Getting the current Windows release…'}</p>}
  </section>
  <h2>Settle in</h2>
  <ol className="platform-steps"><li>Use a Windows 11 PC (x64 or ARM64). Download and run the setup file.</li><li>The installer is unsigned. Review its origin and your organization’s rules; do not bypass warnings or security controls you do not understand.</li><li>Choose a per-user installation folder. Iris needs no administrator access for its normal installation.</li><li>In Settings, enter an OpenAI or Gemini API key, or configure a running local LM Studio server. Provider charges and quotas apply.</li><li>Grant only the folders and screen context you want Iris to use. Set up an installed Windows speech language for dictation.</li></ol>
  <h2>Made for Windows keyboards</h2>
  <table className="keys"><tbody>{keys.map(([a,b,c,label])=><tr key={label}><th><span className="kbd"><kbd>{a}</kbd><kbd>{b}</kbd><kbd>{c}</kbd></span></th><td>{label}</td></tr>)}</tbody></table>
  <p>Shortcuts are fixed for now. There is no macOS-style menu-bar icon on Windows.</p>
  <h2>What differs from the Mac</h2>
  <p>OpenAI-compatible providers, Gemini and local models such as LM Studio are supported. Not in Windows yet: screen capture for the model to see, drafting into other apps, general computer control (Iris can open apps you pick), MCP servers and account connectors, specialist agents, document and website creation, a system tray icon, and in-app updates. Generated commands are never run as arbitrary shell code.</p>
  <p>macOS is Iris’s primary platform. Iris for Windows 2.0 is in progress, and Windows features arrive as they are built and checked.</p>
  <p><a className="text-link" href="/download?platform=windows">All downloads <ArrowRight size={16} aria-hidden="true"/></a></p>
 </main><Footer/></>;
}
