// Only a scene's own media, transitions and cue deadlines belong to its transport.
window.VoyageNarration = (() => {
  function clock() {
    let held=false;
    const jobs=new Set();
    function arm(j) {
      j.start=performance.now();
      j.id=setTimeout(()=>{jobs.delete(j);j.fn()},j.left);
    }
    return {
      later(fn,left){const j={fn,left};jobs.add(j);if(!held)arm(j)},
      pause(){if(held)return;held=true;for(const j of jobs){clearTimeout(j.id);j.left=Math.max(0,j.left-performance.now()+j.start)}},
      resume(){if(!held)return;held=false;for(const j of jobs)arm(j)},
      clear(){for(const j of jobs)clearTimeout(j.id);jobs.clear();held=false}
    };
  }
  function scene(selector, effects=()=>[]) {
    let animations=[], clips=[];
    const timers=clock();
    return {
      timers,
      pause(){
        timers.pause();
        const node=selector && document.querySelector(selector);
        animations=node?.getAnimations?.({subtree:true}).filter(a=>a.playState==='running')||[];
        animations.forEach(a=>a.pause());
        clips=Array.from(effects()).filter(a=>a&&!a.paused&&!a.ended);
        clips.forEach(a=>a.pause());
      },
      resume(){
        animations.forEach(a=>{if(a.playState==='paused')a.play()});
        clips.forEach(a=>{if(!a.ended&&a.src&&Array.from(effects()).includes(a))a.play().catch(()=>{})});
        animations=[];clips=[];timers.resume();
      },
      clear(){
        timers.clear();clips=[];
        animations.forEach(a=>{if(a.playState==='paused')a.cancel()});
        animations=[];
      }
    };
  }
  function control(id,anchor,replace=true){
    const target=document.getElementById(anchor);
    const b=document.createElement('button');
    b.id=id;b.type='button';b.hidden=true;b.textContent='Pause';b.className='voice-toggle';
    target.before(b);
    function display(label){
      b.hidden=!label;
      if(label)b.textContent=label;
      if(replace)target.classList.toggle('voice-replaced',!!label);
    }
    return {b,display};
  }
  function bind(media,id,anchor,options={}){
    const {b,display}=control(id,anchor,options.replace);
    const group=options.scene||scene();
    let held=false,active=false,serial=0;
    function reset(){
      serial++;active=held=false;display('');group.clear();
    }
    function start(){
      if(media.paused||media.ended)return;
      if(held)group.resume();
      held=false;active=true;display('Pause');
    }
    function toggle(){
      if(!active||media.ended)return;
      if(!media.paused){
        held=true;group.pause();media.pause();display('Resume');
        options.onPause?.();
      }else{
        const run=serial;
        media.play().catch(()=>{
          if(run!==serial)return;
          display('Resume');options.failed?.();
        });
      }
    }
    b.onclick=toggle;
    media.addEventListener('playing',start);
    media.addEventListener('pause',()=>{
      if(active&&!media.ended&&media.paused&&!held){held=true;group.pause();display('Resume')}
    });
    for(const type of (options.manualReset?['ended','error']:['ended','error','emptied'])) media.addEventListener(type,reset);
    if(!media.paused&&media.readyState>=3)start();
    return {reset,toggle,group,b};
  }
  return {bind,control,scene,clock};
})();
// Existing transports keep their own autoplay, captions, fallback and navigation.
VoyageNarration.follow = (media,selector) => {
  const group=VoyageNarration.scene(selector);
  let held=false;
  media.addEventListener('pause',()=>{
    if(!held&&media.paused&&!media.ended&&media.currentTime>0){group.pause();held=true}
  });
  media.addEventListener('playing',()=>{if(held){group.resume();held=false}});
  for(const evt of ['emptied','ended','error'])media.addEventListener(evt,()=>{group.clear();held=false});
  return ()=>{group.clear();held=false};
};
