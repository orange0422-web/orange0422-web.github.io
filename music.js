(() => {
  'use strict';
  const script=document.currentScript;
  if (!script || !document.documentElement.classList.contains('edition-home')) return;
  const source=new URL('media/music/icarus.m4a',script.src).href;
  const key='juzi-paper-edition:music-hidden-v3';
  const volume=.34;
  let savedTime=0, pending=false, playing=false, leaving=false, generation=0, frame=0;
  try {const t=Number(sessionStorage.getItem(key));if(Number.isFinite(t)&&t>=0)savedTime=t;}catch{}
  const audio=document.createElement('audio');
  audio.id='portfolio-background-music';
  audio.hidden=true;
  audio.setAttribute('aria-hidden','true');
  audio.preload='auto';audio.loop=true;audio.volume=volume;
  audio.src=source;document.body.append(audio);
  const save=()=>{try{sessionStorage.setItem(key,String(audio.readyState?audio.currentTime:savedTime));}catch{}};
  function fade(target,ms,done){
    cancelAnimationFrame(frame);
    if(!ms||document.hidden){audio.volume=target;done?.();return;}
    const begin=performance.now(),from=audio.volume;
    const tick=now=>{
      const t=Math.min(1,(now-begin)/ms);
      audio.volume=from+(target-from)*t;
      if(t<1)frame=requestAnimationFrame(tick);
      else{frame=0;done?.();}
    };
    frame=requestAnimationFrame(tick);
  }
  function pause(){
    generation++;pending=false;playing=false;
    cancelAnimationFrame(frame);
    audio.pause();save();
  }
  function restoreTime(){
    if(savedTime>0&&Number.isFinite(audio.duration)){
      try{audio.currentTime=savedTime%audio.duration;savedTime=0;}catch{}
    }
  }
  async function start(){
    if(document.hidden||leaving||playing||pending)return;
    const n=++generation;
    pending=true;
    audio.volume=volume;
    try{
      await audio.play();
      if(n!==generation)return;
      if(leaving||document.hidden){pause();return;}
      restoreTime();playing=true;
    }catch{
      // Sound autoplay may require a normal trusted click, tap or keypress.
      // Do not display or require a dedicated playback control.
    }finally{if(n===generation){pending=false;save();}}
  }
  audio.addEventListener('loadedmetadata',restoreTime);
  audio.addEventListener('timeupdate',save);
  audio.addEventListener('pause',()=>{playing=false;});
  audio.addEventListener('playing',()=>{if(leaving||document.hidden){pause();return;}playing=true;});
  function unlock(e){
    if(!e.isTrusted||playing||pending||leaving)return;
    const a=e.target instanceof Element?e.target.closest('a[href]'):null;
    if(a&&new URL(a.href,location.href).pathname.includes('/works/'))return;
    start();
  }
  ['pointerdown','pointerup','click','touchend','keydown','wheel'].forEach(type=>
    document.addEventListener(type,unlock,{capture:true,passive:true})
  );
  // No visible transition overlay, only a short audio fade before detail navigation.
  document.addEventListener('click',e=>{
    const a=e.target instanceof Element?e.target.closest('a[href]'):null;
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target&&a.target!=='_self')return;
    const url=new URL(a.href,location.href);
    if(url.origin!==location.origin||!url.pathname.includes('/works/')||audio.paused)return;
    e.preventDefault();leaving=true;generation++;pending=false;
    let departed=false;
    const go=()=>{if(departed)return;departed=true;pause();location.assign(url.href);};
    fade(0,180,go);setTimeout(go,250);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else if(!leaving)start();});
  window.addEventListener('pagehide',pause);
  window.addEventListener('pageshow',e=>{leaving=false;if(e.persisted)start();});
  start();
})();
