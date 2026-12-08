/* Optional compass music Easter eggs. Load before encounter scripts. */
(()=>{
'use strict';
if(window.VoyageMusic)return;
const key='7c-guitar-enabled',timeKey='7c-guitar-time',trackKey='7c-music-track';
const tracks={guitar:'Media/Music/aranjuez.mp3',violin:'Media/Music/violin.mp3'};
const NativeAudio=window.Audio,music=new NativeAudio();
music.loop=true;music.preload='none';music.volume=0.23;
const active=new Set();let attempted=false,restored=false,currentTrack=null,generation=0;
function get(k){try{return localStorage.getItem(k)}catch{return null}}
function selected(){return get(trackKey)==='violin'?'violin':'guitar';}
function remember(){if(get(key)==='1'&&currentTrack===selected()&&Number.isFinite(music.currentTime))try{localStorage.setItem(timeKey,String(music.currentTime))}catch{}}
function allowed(){return get(key)==='1'&&get('7c-map-sound')!=='off'&&!document.hidden;}
function watch(a){if(a===music)return a;a.addEventListener('play',()=>active.add(a));for(const e of ['pause','ended','error','emptied'])a.addEventListener(e,()=>active.delete(a));return a;}
window.Audio=new Proxy(NativeAudio,{construct(target,args){return watch(Reflect.construct(target,args));},apply(target,self,args){return watch(Reflect.construct(target,args));}});
function sync(){
 if(get(key)!=='1'){if(currentTrack!==null){generation++;music.pause();music.removeAttribute('src');music.load();currentTrack=null;}attempted=false;restored=false;return;}
 const track=selected();if(currentTrack!==track){generation++;music.pause();currentTrack=track;music.src=tracks[track];attempted=false;restored=false;}
 if(!allowed()){if(!music.paused)remember();music.pause();attempted=false;return;}
 if(!restored){restored=true;const t=Number(get(timeKey)||0),run=generation;if(t>0){const seek=()=>{if(run===generation&&get(key)==='1'&&currentTrack===selected()&&Number.isFinite(music.duration)&&music.duration>0)music.currentTime=t%music.duration;};if(music.readyState)seek();else music.addEventListener('loadedmetadata',seek,{once:true});}}
 if(music.paused&&!attempted){attempted=true;music.play().catch(()=>{});}
}
function toggle(track='guitar'){if(!Object.hasOwn(tracks,track))throw new Error('Unknown music track');const on=get(key)!=='1'||selected()!==track;if(on){localStorage.setItem(trackKey,track);localStorage.setItem(key,'1');localStorage.removeItem(timeKey);}else{localStorage.removeItem(key);localStorage.removeItem(timeKey);localStorage.removeItem(trackKey);}attempted=false;sync();return on;}
function duck(){const dialogue=[...active,...document.querySelectorAll('audio,video')].some(a=>a!==music&&!a.paused&&!a.ended&&!a.muted&&a.volume>0);const target=dialogue?0.045:0.23;music.volume=Math.max(0,Math.min(1,music.volume+(target-music.volume)*0.28));}
setInterval(()=>{sync();duck();},100);setInterval(remember,1000);
for(const e of ['pointerdown','keydown'])document.addEventListener(e,()=>{attempted=false;sync();},{passive:true});
window.addEventListener('storage',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('pageshow',()=>{attempted=false;sync()});window.addEventListener('pagehide',()=>{remember();music.pause();attempted=false;});
window.VoyageMusic={toggle,sync};sync();
})();
