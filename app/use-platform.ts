'use client';
import {useEffect,useState} from 'react';
import {detectPlatform,requestedPlatform,type DesktopPlatform} from '../lib/platform';
export function usePlatform() {
 // undefined until detected, null when the device is not a Mac or Windows PC.
 const [platform,setPlatform]=useState<DesktopPlatform|null|undefined>(undefined);
 useEffect(()=>{
  const hint=(navigator as Navigator & {userAgentData?:{platform?:string}}).userAgentData?.platform??navigator.platform;
  setPlatform(requestedPlatform(location.search)??detectPlatform(navigator.userAgent,hint,navigator.maxTouchPoints));
 },[]);
 return platform;
}
