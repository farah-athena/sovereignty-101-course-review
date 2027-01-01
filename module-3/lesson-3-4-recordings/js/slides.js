
(function(){
'use strict';
var P=window.P,C=P.C;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var esc=P.esc;
function icon(n){var m={film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',play:'<path d="M8 5.5v13l10-6.5z"/>',ear:'<path d="M6 9a6 6 0 1 1 12 0c0 3-2.5 3.8-3.5 5.5S13.5 19 11.5 19 8 17.5 8 16"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0"/>',ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'};
 return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(m[n]||'')+'</svg>';}
function tickSVG(){return '<span class="tick" aria-hidden="true"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><path d="M11 18.5l4.7 4.7 9.3-9.8"/></svg></span>';}
function reveal(root,k){$$('[data-k]',root).forEach(function(x){if(x.getAttribute('data-k')===k){x.classList.add('on');x.setAttribute('aria-hidden','false');}});}
function hide(root,list){$$('[data-k]',root).forEach(function(x){if(!list||list.indexOf(x.getAttribute('data-k'))!==-1){x.classList.remove('on');x.setAttribute('aria-hidden','true');}});}
function T(tag,cls,g){return '<'+tag+' class="'+cls+' ci" data-k="'+g.k+'" aria-hidden="true">'+esc(g.o)+'</'+tag+'>';}
function keys(list){return list.map(function(g){return g.k;});}
function restore(el,list){list.forEach(function(g){reveal(el,g.k);});}
function imgSrc(f){return 'assets/img/'+f+'?v='+encodeURIComponent(C.version||'1');}
var VIDS=C.slides.filter(function(x){return x.type==='rec_video';});
function posterOf(v){return v.kind==='yt'?('poster_'+v.id+'.webp'):('poster_'+v.id_local+'.webp');}

/* pause the lesson narration while an original video plays, so voices never overlap */
var pausedByVideo=false;
function pauseNarration(){try{if(P.busy&&P.pauseNarration&&P.pauseNarration())pausedByVideo=true;}catch(e){}}
function resumeNarration(){try{if(pausedByVideo&&P.resumeNarration){pausedByVideo=false;P.resumeNarration();}}catch(e){}}

/* ---------- YouTube IFrame API (loaded only when a YouTube screen opens) ---------- */
var ytReady=false,ytQueue=[];
function loadYT(cb){
 if(window.YT&&window.YT.Player){cb();return;}
 ytQueue.push(cb);
 if(loadYT.started)return;loadYT.started=true;
 var prev=window.onYouTubeIframeAPIReady;
 window.onYouTubeIframeAPIReady=function(){if(prev)try{prev();}catch(e){}ytReady=true;ytQueue.splice(0).forEach(function(f){f();});};
 var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.async=true;
 s.onerror=function(){ytQueue.splice(0).forEach(function(f){f();});};
 document.head.appendChild(s);
}

/* ---------- 1. Intro ---------- */
function renderIntro(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv welcome rec-intro">'+
  '<div class="ambient" aria-hidden="true"></div>'+
  '<div class="wl">'+
   '<p class="m2-eyebrow ci" data-k="'+a[0].k+'" aria-hidden="true">'+esc(d.module)+' · Sovereignty 101</p>'+
   '<h1 class="wt"><span class="titlemask ci" data-k="'+a[0].k+'" aria-hidden="true"><span class="big rec-big">'+esc(d.lessonTitle)+'</span><span class="goldline" aria-hidden="true"></span></span></h1>'+
   T('p','wgreet',a[1])+
   '<ul class="wpts">'+a.slice(2).map(function(g,j){return '<li class="ci" data-k="'+g.k+'" aria-hidden="true"><span class="pn" aria-hidden="true">'+(j+1)+'</span><span>'+esc(g.o)+'</span></li>';}).join('')+'</ul>'+
   '<div class="startrow ci" data-k="s01_start" aria-hidden="true"><button type="button" class="startbtn" aria-disabled="true" aria-label="Start"><span>Start</span><span class="startarrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><span class="startsheen" aria-hidden="true"></span></button><span class="starttext">'+esc(C.clips.s01_start)+'</span></div>'+
  '</div>'+
  '<figure class="wr"><div class="frame goldframe" aria-hidden="true"></div><div class="frame thinframe" aria-hidden="true"></div><div class="photo"><img src="'+imgSrc(C.module==='Module 1'?'paul_study.webp':'m3_s01_hall.webp')+'" alt="'+(C.module==='Module 1'?'A bright study desk with an open notebook, a laptop, and a warm lamp':'A bright sunlit light oak study desk with a tablet, headphones, and tidy navy and ivory archive binders')+'"></div>'+
   '<div class="rec-count ci" data-k="'+a[2].k+'" aria-hidden="true"><b>'+d.count+'</b><span>original video'+(d.count===1?'':'s')+'</span></div></figure>'+
 '</div>';
 var wr=$('.wr',el),btn=$('.startbtn',el);
 function setButton(enabled){btn.setAttribute('aria-disabled',enabled?'false':'true');btn.classList.toggle('unlocked',enabled);}
 btn.addEventListener('click',function(){
  if(!s.done||s.finishing||btn.getAttribute('aria-disabled')==='true')return;
  P.go(1);
 });
 function closing(){
  var tk=P.token;s.finishing=true;setButton(false);
  P.resetNext=function(){hide(el,['s01_start']);setButton(false);s.finishing=true;};
  P.run([{k:'s01_start',t:C.clips.s01_start}],function(){reveal(el,'s01_start');},function(){
   if(tk!==P.token)return;
   s.done=true;s.finishing=false;P.maxUnlocked=Math.max(P.maxUnlocked,1);P.navUI();P.SC.save();
   setButton(true);btn.focus({preventScroll:true});
  });
 }
 return function(){
  if(s.done){restore(el,a);wr.classList.add('on');reveal(el,'s01_start');setButton(true);return;}
  P.resetNext=function(){hide(el,keys(a).concat(['s01_start']));wr.classList.remove('on');setButton(false);};
  P.run(a,function(i,g){reveal(el,g.k);if(i===0)wr.classList.add('on');},closing);
 };
}

/* ---------- 2. One original video per screen ---------- */
function renderVideo(el,s,d){
 pausedByVideo=false;
 var a=d.intro;
 var media;
 if(d.kind==='yt'){
  media='<iframe class="rec-frame" id="yt-'+d.id+'" title="'+esc(d.title)+' (YouTube video, Creditor Academy)" src="https://www.youtube.com/embed/'+d.ytid+'?enablejsapi=1&rel=0&playsinline=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
 }else{
  media='<video class="rec-video" controls playsinline preload="metadata" poster="'+imgSrc(d.posterFile)+'" aria-label="'+esc(d.title)+', original Creditor Academy video"><source src="'+esc(d.url)+'" type="video/mp4">Your browser cannot play this video. <a href="'+esc(d.url)+'" target="_blank" rel="noopener noreferrer">Open the original video</a>.</video>';
 }
 var watch=d.kind==='yt'?('https://www.youtube.com/watch?v='+d.ytid):d.url;
 el.innerHTML='<div class="cv rec-cv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="rec-grid">'+
   '<div class="rec-stage ci" data-k="'+a[0].k+'" aria-hidden="true">'+media+'</div>'+
   '<div class="rec-info">'+
    '<p class="rec-kicker ci" data-k="'+a[0].k+'" aria-hidden="true"><span class="rec-num">Video '+(d.idx+1)+' of '+d.count+'</span><span class="rec-kind">'+(d.kind==='yt'?'YouTube · Creditor Academy':'Creditor Academy video')+'</span></p>'+
    '<h1 class="rec-title ci" data-k="'+a[0].k+'" aria-hidden="true">'+esc(d.title)+'</h1>'+
    '<p class="rec-origin ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('film')+'<span>'+esc(d.origin)+'</span></p>'+
    '<p class="rec-dur ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('clock')+'<span>Duration '+esc(d.dur)+' · full length, unchanged</span></p>'+
    '<div class="rec-listen ci" data-k="'+a[2].k+'" aria-hidden="true"><span class="rec-listen-h">'+icon('ear')+'What to listen for</span><p>'+esc(d.listen)+'</p></div>'+
    '<div class="rec-state" id="recstate-'+d.id+'" aria-live="polite"></div>'+
    '<a class="rec-ext ci" data-k="'+a[3].k+'" aria-hidden="true" href="'+esc(watch)+'" target="_blank" rel="noopener noreferrer">Open the original video in a new tab '+icon('ext')+'</a>'+
   '</div>'+
  '</div>'+
 '</div>';
 var state=$('#recstate-'+d.id,el);
 function draw(){
  var opened=!!s.data.opened;
  state.className='rec-state'+(opened?' opened':'');
  state.innerHTML=opened?(tickSVG()+'<span>Opened</span>'):('<span class="rec-play-ic" aria-hidden="true">'+icon('play')+'</span><span>'+esc(a[3].o)+'</span>');
 }
 function markOpened(){
  if(!el.isConnected||el.inert)return;
  pauseNarration();
  if(s.data.opened)return;
  s.data.opened=true;draw();P.SC.save();
  if(!s.done&&!s.finishing&&!P.busy&&s.data.introDone)P.complete(d);
  else if(!s.done)s.data.pendingComplete=true;
 }
 draw();
 if(d.kind==='yt'){
  var ifr=$('.rec-frame',el);
  loadYT(function(){
   if(!window.YT||!window.YT.Player||!ifr.isConnected)return;
   try{new YT.Player(ifr,{events:{onStateChange:function(e){if(e.data===1)markOpened();else if(e.data===2||e.data===0)resumeNarration();}}});}catch(e){}
  });
 }else{
  var v=$('.rec-video',el);
  v.addEventListener('play',markOpened);v.addEventListener('pause',resumeNarration);v.addEventListener('ended',resumeNarration);
 }
 return function(){
  if(s.done){restore(el,a);draw();return;}
  if(s.data.introDone){restore(el,a);draw();if(s.data.opened&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a,function(i,g){reveal(el,g.k);},function(){
   s.data.introDone=true;
   if(s.data.opened||s.data.pendingComplete){if(!s.done)P.complete(d);}
  });
 };
}

/* ---------- 3. Checklist ---------- */
function renderCheck(el,s,d){
 var a=d.intro;
 function openedCount(){return VIDS.filter(function(v){return P.state[v.id]&&P.state[v.id].data&&P.state[v.id].data.opened;}).length;}
 el.innerHTML='<div class="cv rec-check">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'</div>'+
  '<div class="rec-check-wrap">'+
   '<figure class="rec-check-photo ci" data-k="'+a[1].k+'" aria-hidden="true"><img src="'+imgSrc('dana_happy.webp')+'" alt="Dana smiling with her notes"><img src="'+imgSrc('omar_happy.webp')+'" alt="Omar smiling with his study planner"><figcaption><b id="reccount"></b><span>videos opened</span></figcaption></figure>'+
   '<div class="rec-check-main">'+
    T('p','si',a[1])+
    '<ol class="rec-list ci" data-k="'+a[1].k+'" aria-hidden="true">'+VIDS.map(function(v,j){
      var op=!!(P.state[v.id]&&P.state[v.id].data&&P.state[v.id].data.opened);
      return '<li class="'+(op?'opened':'')+'"><span class="rec-li-n">'+(op?'✓':(j+1))+'</span><span class="rec-li-t"><b>'+esc(v.short)+'</b><small>'+esc(v.origin.split(' · ')[0])+' · '+esc(v.dur)+'</small></span><span class="sr">'+(op?'opened':'not opened yet')+'</span></li>';
    }).join('')+'</ol>'+
    T('p','si',a[2])+
   '</div>'+
  '</div>'+
 '</div>';
 $('#reccount',el).textContent=openedCount()+' of '+VIDS.length;
 return function(){
  if(s.done){restore(el,a);return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a,function(i,g){reveal(el,g.k);},function(){if(!s.done){P.complete(d,true);if(P.SC&&P.SC.pass)P.SC.pass(true);}});
 };
}

var REG={rec_intro:renderIntro,rec_video:renderVideo,rec_check:renderCheck};
C.slides.forEach(function(sl){if(REG[sl.type])P.register(sl.id,{render:REG[sl.type]});});
P.start();
})();
