import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL('https://iris.relay-mustafas22.workers.dev'), title:{default:'Iris — An AI assistant that lives on your Mac',template:'%s · Iris by AriZe'},description:'Iris is a personal AI assistant for your Mac. Summon it from the notch, bring your own model, and get help with study, writing and what’s on your screen. Made by AriZe.',icons:{icon:'/favicon.svg'},openGraph:{title:'Meet Iris. It lives on your Mac.',description:'A personal AI assistant, one shortcut away.',images:['/images/current/desktop.jpg']} };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
