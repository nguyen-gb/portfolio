import { useLayoutEffect, useRef, useState } from "react";

export function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Keep the layer mounted and its focus lock active until the fade finishes.
// Reopening cancels the pending unmount and reverses the CSS transition.
export function useLayer<T extends HTMLElement>(open:boolean) {
  const ref=useRef<T>(null);
  const [retained,retain]=useState(false);
  const present=open||retained;

  useLayoutEffect(()=>{
    if(open){
      retain(true);
      return;
    }
    const node=ref.current;
    if(!node || !retained) return;
    const transitions=node.getAnimations().filter(a=>"transitionProperty" in a && a.transitionProperty==="opacity");
    if(!transitions.length || reducedMotion()){
      retain(false);
      return;
    }
    let cancelled=false;
    Promise.allSettled(transitions.map(a=>a.finished)).then(()=>{
      if(!cancelled) retain(false);
    });
    return ()=>{cancelled=true;};
  },[open,retained]);
  return {ref,present};
}

// Keep the outgoing text in place while it fades. Only the most recent
// request is committed when the visitor changes direction mid-transition.
export function useFadedValue<T>(value:T, duration=120) {
  const [shown,setShown]=useState(value);
  useLayoutEffect(()=>{
    if(shown===value) return;
    if(reducedMotion()){
      setShown(value);
      return;
    }
    const timer=window.setTimeout(()=>setShown(value),duration);
    return ()=>window.clearTimeout(timer);
  },[value,shown,duration]);
  return {shown,changing:shown!==value};
}
