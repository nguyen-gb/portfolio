import { useEffect, useRef, useState } from "react";

// Soft filtered surf and a slowly changing pentatonic chord, synthesized locally.
function ambience() {
  const context=new AudioContext();
  const gain=context.createGain();
  gain.gain.value=0;
  gain.connect(context.destination);
  const water=context.createBuffer(1,context.sampleRate*6,context.sampleRate);
  const data=water.getChannelData(0);
  for(let i=0;i<data.length;i++) data[i]=(Math.random()-.5)*.78;
  const waves=context.createBufferSource();
  waves.buffer=water;
  waves.loop=true;
  const filter=context.createBiquadFilter();
  filter.frequency.value=540;
  waves.connect(filter).connect(gain);
  waves.start();

  [146.83,220,293.66,329.63,440].forEach((frequency,i)=>{
    const tone=context.createOscillator(), volume=context.createGain();
    tone.frequency.value=frequency;
    volume.gain.value=.078/(1+i);
    const lfo=context.createOscillator(), depth=context.createGain();
    lfo.frequency.value=.041+i*.024;
    depth.gain.value=volume.gain.value*.96;
    lfo.connect(depth).connect(volume.gain);
    tone.connect(volume).connect(gain);
    lfo.start(); tone.start();
  });
  return {context,volume:gain.gain};
}

export function Sound({en,covered}:{en:boolean;covered:boolean}) {
  const audio=useRef<ReturnType<typeof ambience>|null>(null);
  const [on,setOn]=useState(false);
  useEffect(()=>{
    if(!audio.current) return;
    const {context,volume}=audio.current;
    const audible=on&&!covered;
    let pause:number|undefined;
    const visibility=()=>{
      window.clearTimeout(pause);
      if(document.hidden){
        void context.suspend();
        return;
      }
      const now=context.currentTime;
      const current=volume.value;
      volume.cancelScheduledValues(now);
      volume.setValueAtTime(current,now);
      volume.linearRampToValueAtTime(audible ? .12 : 0,now+(audible ? .65 : .26));
      if(audible) void context.resume();
      else pause=window.setTimeout(()=>void context.suspend(),300);
    };
    visibility();
    document.addEventListener("visibilitychange",visibility);
    return ()=>{
      window.clearTimeout(pause);
      document.removeEventListener("visibilitychange",visibility);
    };
  },[on,covered]);
  useEffect(()=>()=>{ void audio.current?.context.close(); },[]);
  function toggle(){
    audio.current??=ambience();
    setOn(value=>!value);
  }
  const label=en ? (on?"Mute the lake":"Listen to the lake") : (on?"Tắt âm thanh":"Lắng nghe mặt hồ");
  return (
    <button className="sound" aria-pressed={on} onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 48 38" width="44" height="36" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round">
        <path d="M3 25 Q9 22 15 25 T27 25 T39 25 L45 25"/>
        <path d="M10 30 Q15 28 20 30 T30 30 L36 29" opacity=".65"/>
        <path d="M10 14V18 M15 11V20 M20 7V21 M25 10V19 M30 6V20 M35 12V18 M40 14V17" strokeWidth="2"/>
      </svg>
    </button>
  );
}
