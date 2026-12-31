(function(){
'use strict';
var C=window.CONTENT;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var stage=$('#stage'),slide=$('#slide'),bNext=$('#bNext'),bBack=$('#bBack'),cue=$('#cue'),cc=$('#cc'),cctx=$('#cctx'),hint=$('#hint'),drawer=$('#drawer'),scrim=$('#scrim'),gate=$('#gate'),bPlay=$('#bPlay'),seek=$('#seek'),vtime=$('#vtime'),voBox=$('.vo'),heardEl=$('#heard');
var N=C.slides.length,qs=location.search;
var resDrawer=$('#resDrawer');
var P=window.P={C:C,defs:{},i:-1,state:{},quiz:{},ccOn:true,muted:/[?&]mute/.test(qs),maxUnlocked:0,busy:false,rate:+((qs.match(/[?&]rate=([\d.]+)/)||[])[1]||1),onBusy:null,last:null,unlocked:false,token:0};
var au=new Audio();au.preload='auto';P.au=au;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}P.esc=esc;
function pad(n){return (n<10?'0':'')+n;}P.pad=pad;
function st(i){var id=C.slides[i].id;return P.state[id]||(P.state[id]={heard:{},vis:{},done:false,data:{}});}P.st=st;
/* ---------- responsive fit: fill the frame, no dead space ---------- */
function fit(){var vw=window.innerWidth,vh=window.innerHeight;var s=Math.min(vw/1280,vh/720);var W=vw/s,Hh=vh/s;
 stage.style.width=W+'px';stage.style.height=Hh+'px';stage.style.transform='scale('+s+')';
 var area=Hh-98-122,cs=Math.min(1,area/556);stage.style.setProperty('--cvscale',String(cs));stage.style.setProperty('--padx',((W-1280*cs)/2)+'px');stage.style.setProperty('--pady',Math.max(0,(area-556*cs)/2)+'px');P.scale=s;}
window.addEventListener('resize',fit);fit();
/* ---------- narration engine: ONE audio element, caption-synced sentence segments, seekable ---------- */
var E=null;
function dur(k){return C.durations[k]||2;}
function fmt(t){t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+pad(t%60);}
function showCC(t){cctx.textContent=t||'';cc.classList.toggle('on',!!t&&P.ccOn);}
function setBusy(b){P.busy=b;stage.classList.toggle('vo-on',b);if(P.onBusy)P.onBusy(b);updHint();}
function pos(){if(!E)return 0;if(E.done)return E.total;return E.off[E.idx]+Math.min(clipTime(E),dur(E.list[E.idx].k));}
function ui(){var tot=E?E.total:0,p=pos(),mx=E?E.max:0;
 var pc=tot?p/tot*100:0;seek.value=tot?Math.round(p/tot*1000):0;seek.style.setProperty('--p',pc+'%');heardEl.style.setProperty('--h',(tot?mx/tot*100:0)+'%');
 vtime.textContent=fmt(p)+' / '+fmt(tot);seek.setAttribute('aria-valuetext',fmt(p)+' of '+fmt(tot));
 var paused=!E||E.paused||E.done;voBox.classList.toggle('paused',paused);voBox.classList.toggle('blocked',!!(E&&E.blocked));
 bPlay.setAttribute('aria-label',E&&E.done?'Replay narration':(paused?'Play narration':'Pause narration'));}
setInterval(ui,200);
function showGate(){gate.hidden=false;if(E)E.blocked=true;ui();}
function hideGate(){gate.hidden=true;if(E)E.blocked=false;}

/* Preload and versioning */
var blobs={},loading={},preloadQueue=[],activeLoads=0,downloadProgress={};
P.audioLog=[];
function logAudio(type,k,detail){P.audioLog.push({type:type,k:k,detail:detail||'',at:Math.round(performance.now())});if(P.audioLog.length>200)P.audioLog.shift();}
function assetURL(k){return 'assets/audio/'+k+'.mp3?v='+encodeURIComponent(C.version||'1');}
P.assetURL=assetURL;
function loadClip(k,priority){
 if(blobs[k])return Promise.resolve(blobs[k]);
 if(loading[k]){
   if(priority){var ix=preloadQueue.findIndex(function(q){return q.k===k;});if(ix>=0){var item=preloadQueue.splice(ix,1)[0];item.priority=true;preloadQueue.unshift(item);pumpLoads();}}
   return loading[k];
 }
 var resolveFn;
 var promise=new Promise(function(resolve){resolveFn=resolve;});
 loading[k]=promise;
 var job={k:k,resolve:resolveFn,priority:!!priority};
 if(priority)preloadQueue.unshift(job);else preloadQueue.push(job);
 pumpLoads();
 return promise;
}
function pumpLoads(){
 while(preloadQueue.length&&(activeLoads<3||(preloadQueue[0].priority&&activeLoads<4))){
   if(!preloadQueue[0].priority&&window.P&&P.last&&E&&au.dataset&&au.dataset.waiting==='1'&&activeLoads>0)break;
   var job=preloadQueue.shift();activeLoads++;
   (function(job){
     var k=job.k,ctrl=window.AbortController?new AbortController():null;
     var timeout=setTimeout(function(){if(ctrl)ctrl.abort();},15000);
     var request;
     try{
       if(location.protocol==='file:'||!window.fetch)throw new Error('direct media');
       request=fetch(assetURL(k),{signal:ctrl?ctrl.signal:undefined,priority:job.priority?'high':'auto'}).then(function(r){
         if(!r.ok)throw new Error('HTTP '+r.status);
         if(r.body&&r.body.getReader){
           var reader=r.body.getReader(),chunks=[];
           function read(){return reader.read().then(function(part){
             if(part.done)return new Blob(chunks,{type:'audio/mpeg'});
             chunks.push(part.value);downloadProgress[k]=performance.now();return read();
           });}
           return read();
         }
         return r.blob();
       }).then(function(b){
         if(!b.size)throw new Error('Empty audio');
         blobs[k]=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));
         return blobs[k];
       });
     }catch(e){request=Promise.reject(e);}
     request.then(function(v){job.resolve(v);},function(e){logAudio('preload-error',k,e&&e.message);job.resolve(null);}).then(function(){
       clearTimeout(timeout);delete loading[k];activeLoads--;pumpLoads();
     });
   })(job);
 }
}
function collectKeys(obj,out){
 if(!obj||typeof obj!=='object')return out;
 if(typeof obj.k==='string'&&C.clips[obj.k]&&out.indexOf(obj.k)<0)out.push(obj.k);
 Object.keys(obj).forEach(function(x){collectKeys(obj[x],out);});
 return out;
}
P.preload=function(index){
 var order=[index,index+1,index+2];
 var list=[];
 order.forEach(function(j){
   if(!C.slides[j])return;
   collectKeys(C.slides[j],list);
   var extra=C.slides[j].id==='s01'?'s01_start':'next';
   if(C.lesson==='1.1'&&j===N-1)list.push('l11_end1','l11_end2');
   if(C.lesson==='1.2'&&!P.titleDone)list.unshift('l12_title1','l12_title2');if(list.indexOf(extra)<0)list.push(extra);
 });
 preloadQueue.sort(function(a,b){var ia=list.indexOf(a.k),ib=list.indexOf(b.k);return (ia<0?999:ia)-(ib<0?999:ib);});
 list.forEach(function(k){if(C.clips[k])loadClip(k,false);});
};
P.preloaded=function(){return Object.keys(blobs);};

var generation=0;
function now(){return performance.now();}
function releaseAudio(){
 var old=au;
 try{old.pause();}catch(e){}
 old.onended=null;old.onerror=null;
}
function clipTime(R){
 if(!R)return 0;
 if(R.inGap)return dur(R.list[R.idx].k);
 if(R.fallback||R.pendingOffset!=null)return R.time||0;
 return (au&&isFinite(au.currentTime))?au.currentTime:(R.time||0);
}
P.clipProgress=function(k){return E&&E.list[E.idx]&&E.list[E.idx].k===k?clipTime(E)/dur(k):0;};

P.stop=function(){
 if(E){E.dead=true;clearTimeout(E.t);}
 E=null;generation++;releaseAudio();hideGate();showCC('');if(P.busy)setBusy(false);ui();
};
P.run=function(list,onSeg,after){
 P.stop();if(!list||!list.length){if(after)after();return;}
 var reset=P.resetNext||null;P.resetNext=null;var off=[0];
 list.forEach(function(s,i){off.push(off[i]+dur(s.k));});
 E={list:list,onSeg:onSeg,after:after,off:off,total:off[list.length],idx:0,max:0,fired:{},paused:false,done:false,afterDone:false,onReset:reset,time:0};
 P.last=E;setBusy(true);startSeg(E,0,0);
};
function valid(R,g){return R&&R===E&&!R.dead&&g===generation;}

function startSeg(R,i,o){
 if(R.dead||R!==E)return;
 clearTimeout(R.t);R.inGap=false;R.idx=i;
 if(i>=R.list.length){
   R.done=true;R.max=R.total;releaseAudio();setBusy(false);ui();
   var endGen=generation;
   setTimeout(function(){if(!R.dead&&R===E&&!P.busy&&endGen===generation)showCC('');},500);
   if(!R.afterDone){R.afterDone=true;if(R.after)R.after();}
   return;
 }
 R.attempts=0;R.fallback=false;R.firedPending=true;R.time=o||0;
 showCC(R.fired[i]&&R.list[i].k!=='next'?R.list[i].t:'');
 loadSegment(R,i,o||0,false);
}

function loadSegment(R,i,o,retry){
 if(R.dead||R!==E)return;
 releaseAudio();
 var s=R.list[i],g=++generation;
 // Each attempt gets its own element so delayed events from an earlier clip cannot affect it.
 var m=new Audio();m.preload='auto';m.muted=P.muted;m.dataset.clip=s.k;
 au=m;P.au=m;
 R.time=o;R.pendingOffset=o>0.01?o:null;
 R.lastTime=o;R.lastProgress=now();R.clock=now();R.waiting=false;
 function current(){return valid(R,g)&&!R.inGap&&!R.done&&!R.fallback;}
 function applyOffset(){
   if(!current()||R.pendingOffset==null)return;
   try{m.currentTime=R.pendingOffset;R.pendingOffset=null;}catch(e){}
 }
 m.addEventListener('loadedmetadata',applyOffset);
 m.addEventListener('ended',function(){if(current()&&m.ended)segEnd(R,i);});
 m.addEventListener('error',function(){if(!current())return;logAudio('error',s.k,m.error?String(m.error.code):'');recover(R,'error');});
 ['stalled','waiting','suspend'].forEach(function(name){
   m.addEventListener(name,function(){
     if(!current())return;
     // suspend is normal when the browser has buffered enough; only waiting/stalled indicate possible trouble.
     if(name!=='suspend'){R.waiting=true;logAudio(name,s.k);}
     monitor();
   });
 });
 m.addEventListener('playing',function(){if(current()){R.waiting=false;hideGate();}});
 m.addEventListener('timeupdate',function(){if(current())monitor();});
 function attach(url){
   if(!valid(R,g)||R.fallback)return;
   m.dataset.waiting='';
   m.src=url;
   try{m.defaultPlaybackRate=P.rate;m.playbackRate=P.rate;}catch(e){}
   if(m.readyState>=1)applyOffset();
   if(!R.paused)doPlay(R);
 }
 if(retry){
   attach(assetURL(s.k)+'&retry='+Date.now()+'-'+g);
 }else if(blobs[s.k]){
   attach(blobs[s.k]);
 }else if(location.protocol==='file:'||!window.fetch){
   attach(assetURL(s.k));
 }else{
   // Share one prioritized download between playback and preloading.
   m.dataset.waiting='1';
   loadClip(s.k,true).then(function(blob){
     if(!valid(R,g)||R.fallback)return;
     if(blob)attach(blob);else recover(R,'fetch-error');
   });
 }
 ui();
}

function doPlay(R){
 if(!R||R!==E||R.dead||R.done||R.inGap||R.fallback||R.paused)return;
 var m=au,g=generation,pr;
 if(m.dataset.waiting==='1')return;
 R.lastProgress=now();R.clock=now();
 try{pr=m.play();}catch(e){pr=Promise.reject(e);}
 if(pr&&pr.then)pr.then(function(){
   if(!valid(R,g)||R.paused||R.fallback||R.inGap){try{m.pause();}catch(e){}return;}
   hideGate();try{m.playbackRate=P.rate;}catch(e){}
 }).catch(function(e){
   if(!valid(R,g)||R.paused||R.fallback||R.inGap||R.done)return;
   if(e&&e.name==='NotAllowedError'){R.paused=true;showGate();}
   else if(e&&e.name==='AbortError'){logAudio('abort',R.list[R.idx].k);}
   else{logAudio('play-error',R.list[R.idx].k,e&&e.name);recover(R,'play-error');}
 });
}

function recover(R,reason){
 if(!R||R!==E||R.dead||R.paused||R.inGap||R.done||R.fallback)return;
 var k=R.list[R.idx].k,t=clipTime(R);
 if(R.attempts<1){
   R.attempts=1;logAudio('retry',k,reason);
   R.time=t;
   loadSegment(R,R.idx,t,true);
 }else{
   logAudio('fallback',k,reason);
   R.time=t;R.pendingOffset=null;R.fallback=true;R.clock=now();
   generation++;releaseAudio();
   monitor();
 }
}

function revealNow(R,i){
 if(!R||R!==E||R.dead||R.idx!==i)return;
 R.firedPending=false;
 if(!R.fired[i]||!cctx.textContent)showCC(R.list[i].k==='next'?'':R.list[i].t);
 for(var j=0;j<=i;j++){if(!R.fired[j]){R.fired[j]=1;if(R.onSeg)R.onSeg(j,R.list[j]);}}
}

var monitoring=false;
function monitor(){
 var R=E;if(monitoring||!R||R.dead||R.done)return;
 monitoring=true;
 try{
   var n=now();
   if(R.paused){R.lastProgress=n;R.clock=n;return;}
   if(R.inGap){
     if(n-R.gapAt>1000/P.rate)startSeg(R,R.idx+1,0);
     return;
   }
   var i=R.idx,s=R.list[i],t;
   if(R.fallback){
     R.time=(R.time||0)+Math.max(0,n-R.clock)*P.rate/1000;R.clock=n;t=R.time;
   }else{
     t=clipTime(R);
     if(Math.abs(t-R.lastTime)>0.001){R.lastTime=t;R.lastProgress=n;R.time=t;}
   }
   var cueAt=(C.cues&&C.cues[s.k]!=null)?C.cues[s.k]:0;
   if(R.firedPending&&t>0&&t>=cueAt-0.04)revealNow(R,i);
   R.max=Math.max(R.max,R.off[i]+Math.min(t,dur(s.k)));
   if(R.fallback){
     if(t>=dur(s.k))segEnd(R,i);
     return;
   }
   if(au.ended){segEnd(R,i);return;}
   // Some browsers stop at the end without delivering the ended event.
   if(t>=dur(s.k)-0.08&&(au.paused||t>=dur(s.k))&&n-R.lastProgress>=700){segEnd(R,i);return;}
   if(n-R.lastProgress>=3000){
     var dp=downloadProgress[s.k]||0;
     if(au.dataset.waiting==='1'&&dp>R.lastProgress&&n-dp<3000)return;
     recover(R,'timeout');
   }
 }finally{monitoring=false;}
}
setInterval(monitor,50);
function syncLoop(){monitor();requestAnimationFrame(syncLoop);}
requestAnimationFrame(syncLoop);

function segEnd(R,i){
 if(R.dead||R!==E||R.idx!==i||R.inGap||R.done)return;
 R.inGap=true;R.gapAt=now();releaseAudio();
 // revealNow ignores nothing during a gap, but a released element should already be silent.
 R.max=Math.max(R.max,R.off[i+1]);
 revealNow(R,i);
 ui();
 var g=generation;
 R.t=setTimeout(function(){
   if(R.dead||R!==E||g!==generation||!R.inGap)return;
   if(R.paused){R.pendingNext=true;return;}
   startSeg(R,i+1,0);
 },160/P.rate);
}
P.toggle=function(){
 var R=E;if(!R){P.replay();return;}if(R.done){P.replay();return;}
 monitor();
 if(R.paused){
   R.paused=false;hideGate();R.lastProgress=now();R.clock=now();
   if(R.pendingNext){R.pendingNext=false;startSeg(R,R.idx+1,0);}
   else if(R.inGap){R.gapAt=now();}
   else doPlay(R);
 }else{
   R.paused=true;
   if(!R.fallback&&!R.inGap&&R.pendingOffset==null)R.time=au.currentTime||0;
   try{au.pause();}catch(e){}
 }
 ui();
};
P.replay=function(){
 var R=P.last;if(!R)return;
 P.stop();R.dead=false;E=R;R.done=false;R.fired={};
 if(R.list[0].k==='s01_start')R.afterDone=false;
 clearTimeout(R.t);
 if(R.onReset)R.onReset();
 R.paused=false;R.pendingNext=false;R.blocked=false;R.inGap=false;R.fallback=false;
 setBusy(true);startSeg(R,0,0);
};
function seekTo(t){
 var R=E;if(!R)return;
 t=Math.max(0,Math.min(t,R.max));
 var i=0;while(i<R.list.length-1&&R.off[i+1]<=t)i++;
 var o=Math.max(0,t-R.off[i]);
 clearTimeout(R.t);
 R.done=false;R.pendingNext=false;setBusy(true);
 var k=R.list[i].k,cueAt=(C.cues&&C.cues[k]!=null)?C.cues[k]:0;
 R.fired={};
 for(var j=0;j<i;j++)R.fired[j]=1;
 var visible=o>0&&o>=cueAt-0.04;
 if(visible)R.fired[i]=1;
 if(P.syncSeek)P.syncSeek(R.list,i,visible);
 if(k==='next')cue.classList.toggle('on',visible);
 startSeg(R,i,o);
 R.firedPending=!visible;
 if(visible)showCC(k==='next'?'':R.list[i].t);else showCC('');
 ui();
}
seek.addEventListener('input',function(){if(!E){seek.value=0;return;}var t=seek.value/1000*E.total;if(t>E.max+0.05){t=E.max;}seekTo(t);});
bPlay.onclick=function(){P.toggle();};
gate.onclick=function(){if(E){E.paused=false;hideGate();E.lastProgress=now();doPlay(E);}};
/* unlock audio on the first gesture and resume a blocked clip on any gesture */
function gesture(){
 if(!P.unlocked)P.unlocked=true;
 if(E&&E.blocked){E.paused=false;hideGate();E.lastProgress=now();doPlay(E);}
}
document.addEventListener('pointerdown',gesture,true);document.addEventListener('keydown',gesture,true);
/* ---------- navigation ---------- *//* ---------- navigation ---------- */
function built(j){return !!C.slides[j]&&!!P.defs[C.slides[j].id];}
function canOpen(j){return j<=P.maxUnlocked&&built(j);}
function updHint(){hint.textContent='';}
P.setHint=function(t){P.hint=t;updHint();};
var LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>';P.LOCK=LOCK;
function navUI(){var s=st(P.i),ok=s.done&&!P.ended;
 bNext.hidden=!!(P.launch||P.ended||C.slides[P.i].id==='s01'||C.slides[P.i].id==='s18');
 bNext.setAttribute('aria-disabled',ok?'false':'true');bNext.setAttribute('aria-label',ok?'Next':'Next, locked until this screen is complete');bNext.classList.toggle('ready',ok);
 bBack.setAttribute('aria-disabled',P.i===0&&!P.ended?'true':'false');
 $('#snum').textContent=C.slides[P.i].num||pad(P.i+1);$('#stot').textContent=pad(C.total||N);
 
 var jd='',done=0;C.slides.forEach(function(x,j){var sj=st(j),can=canOpen(j);if(sj.done)done=j;
  jd+='<li class="'+(sj.done?'done ':'')+(j===P.i?'cur':'')+'"><button data-go="'+j+'"'+(can?'':' disabled')+(j===P.i?' aria-current="step"':'')+' aria-label="Screen '+(x.num?+x.num:j+1)+' of '+(C.total||N)+': '+esc(x.menu)+(j===P.i?', current':(sj.done?', completed':(can?'':', locked')))+'">'+(sj.done&&j!==P.i?'\u2713':(x.num?+x.num:j+1))+'</button>'+(can?'':'<span class="lkb">'+LOCK+'</span>')+'<span class="tip" aria-hidden="true">'+esc(x.menu)+'</span></li>';});
 $('#jdots').innerHTML=jd;var far=0;for(var j=0;j<N;j++)if(st(j).done)far=j+ (j<N-1?1:0);$('#jfill').style.width=(Math.min(far,N-1)/(N-1)*100)+'%';
 buildMenu();updHint();}
P.navUI=navUI;
function buildMenu(){var h='',d=0;C.slides.forEach(function(x,j){var sj=st(j),can=canOpen(j);if(sj.done)d++;
  h+='<li class="'+(sj.done?'done ':'')+(j===P.i?'cur':'')+'"><button data-go="'+j+'"'+(can?'':' disabled')+(j===P.i?' aria-current="step"':'')+' aria-label="'+(x.num?+x.num:j+1)+'. '+esc(x.menu)+(j===P.i?', current':(sj.done?', completed':(can?'':', locked')))+'"><span class="n">'+(sj.done?'\u2713':(x.num?+x.num:j+1))+'</span><span class="t">'+esc(x.menu)+'</span>'+(can?'':'<span class="s">'+LOCK+'</span>')+'</button></li>';});
 $('#mlist').innerHTML=h;$('#dcount').textContent=d+' of '+N+' screens complete';}
document.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b||b.disabled)return;var j=+b.getAttribute('data-go');if(!canOpen(j))return;closeMenu(true);go(j);});
function openMenu(){buildMenu();drawer.classList.add('open');scrim.classList.add('on');drawer.setAttribute('aria-hidden','false');drawer.inert=false;$('#bMenu').setAttribute('aria-expanded','true');setTimeout(function(){if(drawer.classList.contains('open'))($('#mlist li.cur button')||$('#bClose')).focus({preventScroll:true});},350);}
function closeMenu(nf){if(!drawer.classList.contains('open'))return;drawer.classList.remove('open');scrim.classList.remove('on');drawer.setAttribute('aria-hidden','true');drawer.inert=true;$('#bMenu').setAttribute('aria-expanded','false');if(!nf)$('#bMenu').focus();}
drawer.inert=true;P.openMenu=openMenu;
function openRes(){closeMenu(true);if(!resDrawer)return;resDrawer.classList.add('open');scrim.classList.add('on');resDrawer.setAttribute('aria-hidden','false');resDrawer.inert=false;$('#bRes').setAttribute('aria-expanded','true');setTimeout(function(){if(resDrawer.classList.contains('open'))$('#bResClose').focus({preventScroll:true});},350);}
function closeRes(nf){if(!resDrawer||!resDrawer.classList.contains('open'))return;resDrawer.classList.remove('open');if(!drawer.classList.contains('open'))scrim.classList.remove('on');resDrawer.setAttribute('aria-hidden','true');resDrawer.inert=true;$('#bRes').setAttribute('aria-expanded','false');if(!nf)$('#bRes').focus();}
if(resDrawer)resDrawer.inert=true;P.openResources=openRes;
$('#bMenu').onclick=function(){closeRes(true);drawer.classList.contains('open')?closeMenu():openMenu();};
$('#bClose').onclick=function(){closeMenu();};
if($('#bRes'))$('#bRes').onclick=function(){resDrawer.classList.contains('open')?closeRes():openRes();};
if($('#bResClose'))$('#bResClose').onclick=function(){closeRes();};
scrim.onclick=function(){closeMenu(true);closeRes(true);};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();closeRes();}});
P.resetQuiz=function(){
 P.quiz={};
 ['s13','s14','s15','s16','s17','s18'].forEach(function(id){
   if(P.state[id])P.state[id]={heard:{},vis:{},done:false,data:{}};
 });
 var qi=C.slides.findIndex(function(x){return x.id==='s13';});
 P.maxUnlocked=Math.min(P.maxUnlocked,qi);
 P.go(qi);
};
$('#bCC').onclick=function(){P.ccOn=!P.ccOn;this.setAttribute('aria-pressed',String(P.ccOn));if(!P.ccOn)cc.classList.remove('on');else if(cctx.textContent)cc.classList.add('on');};
$('#bSound').onclick=function(){P.muted=!P.muted;au.muted=P.muted;this.setAttribute('aria-pressed',String(!P.muted));this.setAttribute('aria-label',P.muted?'Sound off':'Sound on');};
if(P.muted)$('#bSound').setAttribute('aria-pressed','false');
$('#bReplay').onclick=function(){P.replay();};
bNext.onclick=function(){if(bNext.getAttribute('aria-disabled')==='true'){if(P.onLockedNext)P.onLockedNext();else bNext.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:300});return;}if(built(P.i+1))go(P.i+1);else showEnd();};
function showEnd(){
 if(P.ended||!st(P.i).done)return;
 P.stop();P.last=null;P.ended=true;cue.classList.remove('on');cc.classList.remove('up');
 var cur=$('.sl:last-child',slide);if(cur){cur.inert=true;cur.setAttribute('aria-hidden','true');if(cur.querySelectorAll)cur.querySelectorAll('video').forEach(function(v){v.pause();});}
 var end=document.createElement('section');end.className='sl endscreen lesson-end in-f';end.setAttribute('aria-label','Lesson complete');
 end.innerHTML='<div class="cv split-layout"><div class="split-copy"><div class="ci" data-k="l11_end1" aria-hidden="true"><div class="split-check" aria-hidden="true">✓</div><h2 class="split-title">Lesson complete</h2></div><p class="split-sub ci" data-k="l11_end2" aria-hidden="true">Continue to Lesson 1.2<br>How to Use This Masterclass</p></div><div class="split-pair">'+lessonPhoto('dana_happy.webp','Dana smiling with her phone and notebook')+lessonPhoto('omar_happy.webp','Omar smiling with his weekly study planner')+'</div></div>';
 slide.appendChild(end);
 var seq=['l11_end1','l11_end2'].map(function(k){return {k:k,t:C.clips[k]};});
 P.resetNext=function(){$$('.ci',end).forEach(function(x){x.classList.remove('on');x.setAttribute('aria-hidden','true');});};
 P.run(seq,function(i,g){var x=end.querySelector('[data-k="'+g.k+'"]');if(x){x.classList.add('on');x.setAttribute('aria-hidden','false');}});
 SC.complete();SC.save();
 navUI();slide.focus({preventScroll:true});
}
P.closeEnd=function(){var e=$('.endscreen',slide);if(!P.ended)return;P.stop();P.ended=false;if(e)e.remove();};
bBack.onclick=function(){if(P.ended){var cur=P.i;go(cur);return;}if(P.i>0)go(P.i-1);};
/* completion: closing bridge, tick + "Click Next to continue.", then Next unlocks */
P.complete=function(d,last){var s=st(P.i);if(s.done||s.finishing)return;s.finishing=true;var tk=P.token;
 var list=(d.close||[]).slice();if(!last)list.push({k:'next',t:C.clips.next});
 P.resetNext=function(){cue.classList.remove('on');};P.run(list,function(i,g){if(g.k==='next'){cue.classList.add('on');}},function(){if(tk!==P.token)return;s.done=true;s.finishing=false;P.maxUnlocked=Math.max(P.maxUnlocked,Math.min(N-1,last?P.i:P.i+1));navUI();SC.save();if(last)SC.complete();});};
function go(i){if(i<0||i>=N||!canOpen(i))return;P.closeEnd();P.preload(i);P.stop();P.resetNext=null;var leftover=$$('.sl',slide);leftover.forEach(function(o,ix){if(ix<leftover.length-1)o.remove();});P.last=null;P.onBusy=null;P.onLockedNext=null;P.token++;var tk=P.token;cue.classList.remove('on');cc.classList.remove('up');
 var dir=i>=P.i?1:-1;P.i=i;P.hint='';var old=slide.firstElementChild;
 if(old){old.classList.add(dir>0?'out-l':'out-r');old.setAttribute('aria-hidden','true');old.inert=true;(function(o){setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o);},440);})(old);}
 var d=C.slides[i];var el=document.createElement('section');el.className='sl s-'+d.type+' '+(old?(dir>0?'in-r':'in-l'):'in-f');el.setAttribute('aria-label',d.menu);slide.appendChild(el);
 var s=st(i);s.finishing=false;var begin=P.defs[d.id].render(el,s,d);navUI();
 if(P.launchPending){P.launchPending=false;SC.loc(i);showLaunch(begin,el,P.savedEnd);P.savedEnd=false;return;}
 SC.loc(i);slide.focus({preventScroll:true});
 /* the voiceover starts after the slide transition has finished */
 setTimeout(function(){if(tk===P.token&&begin)begin();},old?650:250);}

/* ---------- separate lesson launch and end states ---------- */
function arrowButton(label,cls){
 return '<button type="button" class="startbtn unlocked '+cls+'" aria-label="'+label+'"><span>'+label+'</span><span class="startarrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><span class="startsheen" aria-hidden="true"></span></button>';
}
function lessonPhoto(file,alt){
 return '<figure class="split-photo"><img src="assets/img/'+file+'?v='+encodeURIComponent(C.version)+'" alt="'+esc(alt)+'"></figure>';
}
var launchOverlay=null;
function finishLaunch(begin,el,resumeEnd){
 var ov=launchOverlay;if(!ov)return;
 P.stop();P.last=null;P.resetNext=null;P.launch=false;P.launchWaiting=false;launchOverlay=null;
 ov.remove();
 el.inert=false;el.removeAttribute('aria-hidden');
 el.classList.remove('in-f');void el.offsetWidth;el.classList.add('in-f');
 navUI();
 if(resumeEnd)showEnd();
 else if(begin)begin();
 slide.focus({preventScroll:true});
}
function showLaunch(begin,el,resumeEnd){
 var title=C.lesson==='1.2'&&!P.titleDone;
 P.launch=true;P.launchWaiting=true;
 el.inert=true;el.setAttribute('aria-hidden','true');
 var ov=document.createElement('section');ov.className='sl launchscreen in-f';
 ov.setAttribute('aria-label',title?'Lesson 1.2':'Resume lesson');
 var label=title?'Start':'Resume';
 var photo=C.lesson==='1.2'?lessonPhoto('s07_1.webp','Sunlit doorway opening into a welcoming bright study room'):lessonPhoto('welcome_desk.webp','An open notebook with handwritten notes and a fountain pen on a sunlit wooden desk');
 ov.innerHTML='<div class="cv split-layout"><div class="split-copy">'+
   (title?'<div class="split-kicker ci" data-k="l12_title1" aria-hidden="true">'+esc(C.clips.l12_title1.replace(/\.$/,''))+'</div><h1 class="split-title ci" data-k="l12_title2" aria-hidden="true">'+esc(C.clips.l12_title2.replace(/\.$/,''))+'</h1>':'')+
   '<div class="split-launch">'+arrowButton(label,'lesson-start')+'</div></div>'+photo+'</div>';
 slide.appendChild(ov);launchOverlay=ov;navUI();
 var btn=$('.lesson-start',ov);
 btn.focus({preventScroll:true});
 btn.addEventListener('click',function(){
   if(!P.launchWaiting)return;
   P.launchWaiting=false;P.unlocked=true;
   $('.split-launch',ov).remove();
   if(!title){finishLaunch(begin,el,resumeEnd);return;}
   var seq=['l12_title1','l12_title2'].map(function(k){return {k:k,t:C.clips[k]};});
   P.resetNext=function(){$$('.ci',ov).forEach(function(x){x.classList.remove('on');x.setAttribute('aria-hidden','true');});};
   P.run(seq,function(i,g){var x=ov.querySelector('[data-k="'+g.k+'"]');if(x){x.classList.add('on');x.setAttribute('aria-hidden','false');}},function(){
     var tk=P.token;
     P.titleDone=true;SC.save();
     setTimeout(function(){if(tk===P.token&&launchOverlay===ov)finishLaunch(begin,el,resumeEnd);},650/P.rate);
   });
 });
}
document.addEventListener('click',function(e){
 if(!P.launch)return;
 var b=e.target.closest('[data-go],#bNext,#bBack,#bReplay,#bPlay,#seek');
 if(b&&(P.launchWaiting||b.matches('[data-go],#bNext,#bBack'))){
   e.preventDefault();e.stopImmediatePropagation();
 }
},true);
document.addEventListener('keydown',function(e){
 if(!P.launch)return;
 var b=e.target.closest&&e.target.closest('[data-go],#bNext,#bBack,#bReplay,#bPlay,#seek');
 if(b&&(P.launchWaiting||b.matches('[data-go],#bNext,#bBack'))){e.preventDefault();e.stopImmediatePropagation();}
},true);

P.go=go;
/* ---------- shared helpers for slides ---------- */
P.register=function(id,def){P.defs[id]=def;};
var WHO={guide:'Grace, your Creditor Academy guide',kayla:'Kayla'};
var POSE={wave:'waving hello',point:'pointing to the content',explain:'explaining with open hands',worried:'reading a letter with a worried look',think:'thinking, hand on chin',calm:'holding the letter, calmer and curious'};
P.avatar=function(who,pose,cls){return '<div class="avatar '+who+' '+(cls||'')+'"><img src="assets/img/'+who+'_'+pose+'.webp" alt="'+WHO[who]+', '+POSE[pose]+'"></div>';};
P.pose=function(wrap,who,pose){var img=wrap&&wrap.querySelector('img');if(!img||img.src.indexOf(who+'_'+pose+'.webp')>-1)return;img.style.opacity=0;setTimeout(function(){img.src='assets/img/'+who+'_'+pose+'.webp';img.alt=WHO[who]+', '+POSE[pose];img.style.opacity=1;},230);};
P.spans=function(segs,on){return segs.map(function(g){return '<span class="w'+(on?' on':'')+'" data-k="'+g.k+'">'+esc(g.t)+'</span>';}).join(' ');};
P.light=function(root,k){var w=root.querySelector('.w[data-k="'+k+'"]');if(w)w.classList.add('on');};
/* intro: open bridge + heading/instruction lines; .ci[data-i] elements appear in step with the voice */
P.intro=function(el,d,extra,after,onSeg){var list=(d.open||[]).concat(d.intro||[]).concat(extra||[]);var o=(d.open||[]).length;
 P.run(list,function(i,g){var idx=i-o;$$('.ci',el).forEach(function(x){if(+x.getAttribute('data-i')<=idx)x.classList.add('on');});if(onSeg)onSeg(i,g);},function(){$$('.ci',el).forEach(function(x){x.classList.add('on');});if(after)after();});};
/* sequential items: the next one unlocks only after the current one is opened and its voiceover has ended */
P.items=function(o){var s=o.s,n=o.btns.length,ready=false;
 function avail(j){return ready&&(j===0||!!s.heard[j-1]);}
 function refresh(){o.btns.forEach(function(b,j){var lk=!avail(j);b.classList.toggle('locked',lk);b.classList.toggle('seen',!!s.heard[j]);b.classList.toggle('opened',!!s.vis[j]);
  b.setAttribute('aria-disabled',(lk||P.busy)?'true':'false');var base=b.getAttribute('data-label')||'';b.setAttribute('aria-label',base+(lk?', locked':(s.heard[j]?', completed':'')));});}
 o.btns.forEach(function(b,j){b.addEventListener('click',function(){if(b.getAttribute('aria-disabled')==='true')return;act(j);});});
 function act(j){var first=!s.heard[j];s.vis[j]=1;o.open(j,first);refresh();
  P.run(o.keys(j),function(i,g){if(o.onSeg)o.onSeg(j,i,g);},function(){s.heard[j]=1;if(o.heard)o.heard(j);refresh();
   var all=true;for(var x=0;x<n;x++)if(!s.heard[x])all=false;
   if(all&&!s.done)P.complete(o.d);else if(first&&o.btns[j+1])o.btns[j+1].focus({preventScroll:true});});}
 P.onBusy=refresh;refresh();return {start:function(){ready=true;refresh();if(!s.done&&o.btns[0])o.btns[0].focus({preventScroll:true});},refresh:refresh};};
var ICON={coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.4c-.5-.9-1.6-1.4-3-1.4-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.4M12 6v2M12 16v2"/>',
 scale:'<path d="M12 4v16M7 20h10M5 7.5h14M5 7.5l-3 6a3 3 0 0 0 6 0zM19 7.5l-3 6a3 3 0 0 0 6 0z"/>',
 doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v4M12 18h.01"/>',
 house:'<path d="M3 11l9-7 9 7M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 tap:'<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3.6 14a1.6 1.6 0 0 1 2.6-1.8L9 15"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
 arrow:'<path d="M5 12h13M13 6l6 6-6 6"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>'};
P.ICON=ICON;P.icon=function(n,c){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+(ICON[n]||'')+'</svg>';};
P.tick=function(){return '<span class="tick" aria-hidden="true">\u2713</span>';};
P.lockI=function(){return '<span class="lki" aria-hidden="true">'+LOCK+'</span>';};

P.recoverInterrupted=function(index){
 var d=C.slides[index],s=P.state[d.id];if(!s||s.done)return;
 var a=s.data,id=d.id;
 if(id==='s02'&&a.acked)a.acked=false;
 if(id==='s06'&&a.idx>=d.items.length){
   a.idx=d.items.length-1;delete a.placed[d.items[a.idx].id];
 }
 if(id==='s08'||id==='s11'){
   if(!a.solved){a.pick=null;}
   else{a.solved=false;a.pick=null;}
 }
 if(id==='s10'){
   if(d.steps.every(function(_,j){return s.heard[j];})){delete s.heard[d.steps.length-1];a.pdfDone=false;}
 }
 if(id==='s12'&&a.matched&&d.pairs.every(function(p){return a.matched[p.id];})){
   delete a.matched[d.pairs[d.pairs.length-1].id];
 }
 var groups={s04:d.cards,s07:d.stops,s09:d.spots};
 if(groups[id]&&groups[id].every(function(_,j){return s.heard[j];}))delete s.heard[groups[id].length-1];
};

/* ---------- SCORM 1.2 (no-op without an LMS API) ---------- */
var SC=(function(){
 var api=null;
 function find(w){var n=0;try{while(w&&!w.API&&w.parent&&w.parent!==w&&n<10){w=w.parent;n++;}return w&&w.API?w.API:null;}catch(e){return null;}}
 function findSafe(w){
   var n=0;
   while(w&&n<20){
     try{if(w.API)return w.API;}catch(e){}
     try{if(!w.parent||w.parent===w)break;w=w.parent;}catch(e){break;}
     n++;
   }
   return null;
 }
 api=find(window)||findSafe(window)||(function(){try{return window.opener?(find(window.opener)||findSafe(window.opener)):null;}catch(e){return null;}})();
 var on=false,ready=false,previous='',started=Date.now();
 function sv(k,v){if(on)try{api.LMSSetValue(k,String(v));}catch(e){}}
 function gv(k){if(on)try{return api.LMSGetValue(k);}catch(e){}return '';}
 function cm(){if(on)try{api.LMSCommit('');}catch(e){}}
 if(api)try{on=String(api.LMSInitialize(''))==='true';}catch(e){}
 function stateString(){
   var d={m:P.maxUnlocked,s:{},q:P.quiz,e:P.ended?1:0,t:P.titleDone?1:0};
   if(P.result)d.r=[P.result.pct,P.result.passed?1:0];
   C.slides.forEach(function(x){var s=P.state[x.id];if(s)d.s[x.id]={h:s.heard,v:s.vis,d:s.done?1:0,x:s.data};});
   var str=JSON.stringify(d);
   if(str.length>4096){
     // Preserve all navigation and quiz results; reduce only completed-screen detail.
     C.slides.forEach(function(x,j){var s=d.s[x.id];if(s&&s.d&&j!==P.i){s.h={};s.v={};if(x.type!=='quiz')s.x={introDone:true};}});
     str=JSON.stringify(d);
   }
   return str;
 }
 var o={
  loc:function(i){sv('cmi.core.lesson_location',i);o.save();},
  save:function(force){
   if(!on||!ready)return;
   var str=stateString();
   if(str.length>4096)return;
   if(force!==false||str!==previous){sv('cmi.suspend_data',str);cm();previous=str;}
  },
  score:function(p){sv('cmi.core.score.min',0);sv('cmi.core.score.max',100);sv('cmi.core.score.raw',p);cm();},
  complete:function(){if(C.lesson==='1.1'){sv('cmi.core.lesson_status','completed');cm();}else o.pass(!!(P.result&&P.result.passed));},
  pass:function(ok){sv('cmi.core.lesson_status',ok?'passed':'incomplete');if(C.lesson==='1.2')sv('cmi.core.lesson_status',ok?'passed':'failed');cm();},
  restore:function(){
   if(!on){ready=true;return 0;}
   var status=gv('cmi.core.lesson_status');
   if(!status||status==='not attempted')sv('cmi.core.lesson_status','incomplete');
   var d=null;
   try{d=JSON.parse(gv('cmi.suspend_data')||'null');}catch(e){}
   if(d){
     P.maxUnlocked=Math.max(0,Math.min(N-1,+(d.m||0)));
     for(var k in (d.s||{})){
       if(!C.slides.some(function(x){return x.id===k;}))continue;
       var s=d.s[k];P.state[k]={heard:s.h||{},vis:s.v||{},done:!!s.d,data:s.x||{}};
     }
     P.quiz=d.q||{};P.titleDone=!!d.t;P.savedEnd=!!d.e;
     if(d.r)P.result={pct:d.r[0],passed:!!d.r[1]};
   }
   var raw=gv('cmi.core.lesson_location'),l=parseInt(raw,10);
   var index=isNaN(l)?0:Math.max(0,Math.min(l,P.maxUnlocked,N-1));
   P.resuming=!!d||(!isNaN(l)&&l>0);
   if(P.resuming)P.recoverInterrupted(index);
   ready=true;
   return index;
  }
 };
 setInterval(function(){if(on&&ready)o.save(false);},1000);
 document.addEventListener('click',function(){setTimeout(function(){o.save(false);},0);});
 function finish(){
   if(!on)return;
   o.save();
   var secs=Math.max(0,(Date.now()-started)/1000);
   var hh=Math.floor(secs/3600),mm=Math.floor((secs%3600)/60),ss=(secs%60).toFixed(2);
   sv('cmi.core.session_time',String(hh).padStart(4,'0')+':'+String(mm).padStart(2,'0')+':'+ss.padStart(5,'0'));
   sv('cmi.core.exit','suspend');
   try{api.LMSFinish('');}catch(e){}
   on=false;
 }
 window.addEventListener('beforeunload',finish);
 window.addEventListener('pagehide',finish);
 return o;
})();
P.SC=SC;
P.start=function(){
 var s0=SC.restore();
 while(s0>0&&!built(s0))s0--;
 P.launchPending=C.lesson==='1.2'?!P.titleDone||P.resuming:P.resuming;
 go(s0);
 P.launchPending=false;
};
})();
