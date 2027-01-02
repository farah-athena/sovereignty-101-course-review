(function(){
'use strict';
var P=window.P,C=P.C;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var esc=P.esc;
var IC={
 book:'<path d="M12 6.5C9.5 4.5 6 4 3 4.5v14c3-.5 6.5 0 9 2 2.5-2 6-2.5 9-2v-14c-3-.5-6.5 0-9 2z"/><path d="M12 6.5v14M6 9h3M6 12h3M15 9h3M15 12h3"/>',
 compass:'<circle cx="12" cy="12" r="9.3"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/><path d="M12 1.5v1M12 21.5v1M1.5 12h1M21.5 12h1"/>',
 tap:'<path d="M9 11V5.5a1.8 1.8 0 0 1 3.6 0V11"/><path d="M12.6 10.5a1.6 1.6 0 0 1 3.2 0V12"/><path d="M15.8 11.5a1.6 1.6 0 0 1 3.2 0v4.2A5.3 5.3 0 0 1 13.7 21h-.9a5 5 0 0 1-4-2l-3-4a1.7 1.7 0 0 1 2.6-2.1L9 13.6"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/>',
 crown:'<path d="M3 17l2-9 5 4 2-6 2 6 5-4 2 9z"/><path d="M4 20h16"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
 ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>'
};
function icon(n,c){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+(IC[n]||'')+'</svg>';}
function tickSVG(){return '<span class="tick" aria-hidden="true"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><path d="M11 18.5l4.7 4.7 9.3-9.8"/></svg></span>';}
function reveal(root,k){$$('[data-k]',root).forEach(function(x){if(x.getAttribute('data-k')===k){x.classList.add('on');x.setAttribute('aria-hidden','false');}});}
function hide(root,list){$$('[data-k]',root).forEach(function(x){if(!list||list.indexOf(x.getAttribute('data-k'))!==-1){x.classList.remove('on');x.setAttribute('aria-hidden','true');}});}
function T(tag,cls,g){return '<'+tag+' class="'+cls+' ci" data-k="'+g.k+'" aria-hidden="true">'+esc(g.o)+'</'+tag+'>';}
function keys(list){return list.map(function(g){return g.k;});}
function restore(el,list){list.forEach(function(g){reveal(el,g.k);});}
function imgSrc(f){return 'assets/img/'+f+'?v='+encodeURIComponent(C.version||'1');}
function vidHTML(vid,poster){
 return '<video class="amb-video" muted loop playsinline preload="metadata" poster="'+imgSrc(poster)+'" aria-hidden="true" tabindex="-1"><source src="assets/video/'+vid+'?v='+encodeURIComponent(C.version||'1')+'" type="video/mp4"></video>'+
  '<button type="button" class="gv-motion amb-motion" aria-label="Pause background video"><svg class="gv-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg class="gv-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>';
}
function wireVideo(el,isShown){
 var video=$('.amb-video',el),btn=$('.amb-motion',el);
 if(!video||!btn)return function(){};
 video.muted=true;video.defaultMuted=true;
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)'),userPaused=false;
 function ui(){
  var st=video.paused;btn.classList.toggle('stopped',st);
  btn.setAttribute('aria-label',st?'Play background video':'Pause background video');
  video.classList.toggle('ready',!video.paused||video.currentTime>0);
 }
 function sync(){
  if(!el.isConnected||el.inert){video.pause();return;}
  if((!isShown||isShown())&&!userPaused&&!reduced.matches&&!document.hidden){
   var pr=video.play();if(pr&&pr.catch)pr.catch(function(){ui();});
  }else video.pause();
  ui();
 }
 btn.addEventListener('click',function(){
  if(video.paused){userPaused=false;var pr=video.play();if(pr&&pr.catch)pr.catch(function(){});}
  else{userPaused=true;video.pause();}
 });
 video.addEventListener('play',ui);video.addEventListener('pause',ui);
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 var t=setInterval(function(){if(!el.isConnected||el.inert){video.pause();if(!el.isConnected){clearInterval(t);reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);}}},250);
 return sync;
}

/* ---------- 1. S01 Welcome ---------- */
function renderWelcome(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv welcome">'+
  '<div class="ambient" aria-hidden="true"></div>'+
  '<div class="wl">'+
   '<p class="m2-eyebrow ci" data-k="'+a[0].k+'" aria-hidden="true">Module 6 · Sovereignty 101</p>'+
   '<h1 class="wt"><span class="titlemask ci" data-k="'+a[0].k+'" aria-hidden="true"><span class="big">Authority, Contracts <em>&amp; Due Process</em></span><span class="goldline" aria-hidden="true"></span></span></h1>'+
   T('p','wgreet',a[1])+
   '<ul class="wpts">'+a.slice(2,5).map(function(g,j){return '<li class="ci" data-k="'+g.k+'" aria-hidden="true"><span class="pn" aria-hidden="true">'+(j+1)+'</span><span>'+esc(g.o)+'</span></li>';}).join('')+'</ul>'+
   T('p','wnote',a[5])+
   '<div class="startrow ci" data-k="s01_start" aria-hidden="true"><button type="button" class="startbtn" aria-disabled="true" aria-label="Start"><span>Start</span><span class="startarrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><span class="startsheen" aria-hidden="true"></span></button><span class="starttext">'+esc(C.clips.s01_start)+'</span></div>'+
  '</div>'+
  '<figure class="wr"><div class="frame goldframe" aria-hidden="true"></div><div class="frame thinframe" aria-hidden="true"></div><div class="photo"><img src="'+imgSrc('m6_s01_desk.webp')+'" alt="A sunlit wooden desk by a window with a handwritten letter, a fountain pen, a brass seal stamp, reading glasses, a potted plant and stacked folders in warm morning light">'+vidHTML('m6_s01_ambient.mp4','m6_s01_desk.webp')+'<span class="sheen" aria-hidden="true"></span></div></figure>'+
 '</div>';
 var wr=$('.wr',el),btn=$('.startbtn',el),syncV=wireVideo(el,function(){return wr.classList.contains('on');});
 function setButton(enabled){btn.setAttribute('aria-disabled',enabled?'false':'true');btn.classList.toggle('unlocked',enabled);}
 if(s.done){restore(el,a);wr.classList.add('on');P.last=null;}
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
  if(s.done){restore(el,a);wr.classList.add('on');reveal(el,'s01_start');setButton(true);syncV();return;}
  P.resetNext=function(){hide(el,keys(a).concat(['s01_start']));wr.classList.remove('on');setButton(false);};
  P.run(a,function(i,g){reveal(el,g.k);if(i===0){wr.classList.add('on');syncV();}},closing);
 };
}

/* ---------- 2. S02 Notice & Module Map ---------- */
function renderNotice(el,s,d){
 var a=d.intro;
 var mapItems=[{num:'6.1',seg:a[1]},{num:'6.2',seg:a[2]},{num:'6.3',seg:a[3]},{num:'6.4',seg:a[4]},{num:'6.5',seg:a[5]}];
 el.innerHTML='<div class="cv notice-cv m2-s02 m4-five m6-five">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'</div>'+
  '<div class="notice-grid m2-s02-grid">'+
   '<div class="nav-col m2-map-col">'+
    '<figure class="s02-photo m2-s02-photo ci" data-k="'+a[0].k+'" aria-hidden="true"><img src="'+imgSrc('m6_s02_letters.webp')+'" alt="Three documents laid out on a bright wooden desk: a sealed document, a handwritten letter and a signed page, with a pen and a small plant in soft daylight"></figure>'+
    '<div class="m2-map-list">'+mapItems.map(function(m){
     var label=m.seg.o.replace(/^6\.\d\s*·\s*/,'');
     return '<div class="m2-map-row ci" data-k="'+m.seg.k+'" aria-hidden="true"><span class="m2-map-num">'+m.num+'</span><span class="m2-map-lbl">'+esc(label)+'</span></div>';
    }).join('')+'</div>'+
    '<div class="m2-deeper-pill ci" data-k="'+a[6].k+'" aria-hidden="true"><span class="m2-deeper-ic">'+icon('shield')+'</span><span>'+esc(a[6].o)+'</span></div>'+
   '</div>'+
   '<div class="ed-card ci" data-k="'+a[7].k+'" aria-hidden="true">'+
    '<div class="ed-top"><span class="ed-ic">'+icon('shield')+'</span><h2>Educational Notice</h2></div>'+
    '<p class="ed-body">For educational purposes only.<br>Not legal advice.</p>'+
    '<button type="button" class="ack-btn" role="checkbox" aria-checked="false" aria-disabled="true">'+
     '<span class="ack-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5 9.5-9.5"/></svg></span>'+
     '<span>I understand — education only.</span>'+
    '</button>'+
    '<div class="ack-fb ci" data-k="'+d.ack[0].k+'" aria-hidden="true">'+tickSVG()+'<span>'+esc(d.ack[0].o)+'</span></div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var ackBtn=$('.ack-btn',el);
 function setAckUI(){
  var ok=!!s.data.acked;
  ackBtn.setAttribute('aria-checked',ok?'true':'false');
  ackBtn.classList.toggle('checked',ok);
  ackBtn.setAttribute('aria-disabled',(!s.data.introDone||P.busy||ok)?'true':'false');
 }
 P.onBusy=setAckUI;
 ackBtn.addEventListener('click',function(){
  if(ackBtn.getAttribute('aria-disabled')==='true')return;
  s.data.acked=true;setAckUI();
  P.resetNext=function(){hide(el,keys(d.ack));};
  P.run(d.ack,function(i,g){reveal(el,g.k);},function(){setAckUI();if(!s.done)P.complete(d);});
 });
 return function(){
  if(s.done||s.data.introDone){restore(el,a);if(s.data.acked)restore(el,d.ack);setAckUI();if(s.data.acked&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));setAckUI();};
  setAckUI();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;setAckUI();ackBtn.focus({preventScroll:true});});
 };
}

/* ---------- 3. S03 Dana & Omar + 5 Outcomes ---------- */
function renderGoals(el,s,d){
 var a=d.intro,reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 var people=[
  {cls:'dana',name:'Dana',phrase:a[1].o,k:a[1].k,img:'s03_dana.webp',alt:'Dana, a thoughtful woman in a navy blouse, looking down at a phone at a sunlit wooden desk'},
  {cls:'omar',name:'Omar',phrase:a[2].o,k:a[2].k,img:'s03_omar.webp',alt:'Omar, a focused man in a navy button-down shirt reviewing study notes at a sunlit desk'}
 ];
 el.innerHTML='<div class="cv gv-cv m2-s03">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="gv-head">'+T('h1','sh',a[0])+'</div>'+
  '<div class="gv-people">'+people.map(function(p,j){
   return '<figure class="gv-person gv-'+p.cls+' ci" data-k="'+p.k+'" aria-hidden="true">'+
    '<div class="gv-photo"><img src="'+imgSrc(p.img)+'" alt="'+esc(p.alt)+'">'+
    (j===0?'<video class="gv-video" muted loop playsinline preload="metadata" poster="'+imgSrc('s03_dana.webp')+'" aria-hidden="true" tabindex="-1"><source src="assets/video/s03_dana.mp4?v='+encodeURIComponent(C.version||'1')+'" type="video/mp4"></video><button type="button" class="gv-motion" aria-label="Pause background video"><svg class="gv-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg class="gv-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>':'')+
    '</div><figcaption><b class="gv-name">'+p.name+'</b><span class="gv-phrase">'+esc(p.phrase)+'</span></figcaption></figure>';
  }).join('')+'</div>'+
  '<div class="gv-right m2-s03-right">'+
   '<div class="m2-to-bar ci" data-k="'+a[3].k+'" aria-hidden="true"><span class="m2-to-tag">Module Goal</span><span class="m2-to-txt">'+esc(a[3].o)+'</span></div>'+
   '<p class="si left gv-ins ci" data-k="s03_4" aria-hidden="true">'+icon('tap','tap')+'Select each outcome tile, in order</p>'+
   '<div class="gv-tiles m2-s03-tiles">'+d.goals.map(function(g,j){
    var o=g.segs[0];
    return '<div class="gv-wrap ci" data-k="s03_4" aria-hidden="true">'+
     '<button type="button" class="gv-tile m2-tile" data-j="'+j+'" aria-disabled="true" aria-expanded="false" aria-describedby="gv-out-'+j+'" aria-label="'+esc(g.title)+'">'+
      '<span class="gv-flip">'+
       '<span class="gv-face gv-front" aria-hidden="true"><span class="gv-ic">'+icon(g.icon)+'</span><span class="gv-title">'+esc(g.title)+'</span><span class="gv-status"></span></span>'+
       '<span class="gv-face gv-back" aria-hidden="true"><span class="gv-backhead"><span class="gv-ic">'+icon(g.icon)+'</span><span class="gv-title">'+esc(g.title)+'</span><span class="gv-status"></span></span><span class="gv-outcome ci" id="gv-out-'+j+'" data-k="'+o.k+'" aria-hidden="true">'+esc(o.o)+'</span></span>'+
      '</span></button></div>';
   }).join('')+'</div>'+
  '</div>'+
 '</div>';
 var btns=$$('.gv-tile',el),wraps=$$('.gv-wrap',el),video=$('.gv-video',el),motion=$('.gv-motion',el),userPaused=false;
 video.muted=true;video.defaultMuted=true;
 function motionUI(){var st=video.paused;motion.classList.toggle('stopped',st);motion.setAttribute('aria-label',st?'Play background video':'Pause background video');video.classList.toggle('ready',!video.paused||video.currentTime>0);}
 function updateMotion(){if(!el.isConnected||el.inert){video.pause();return;}var shown=$('.gv-dana',el).classList.contains('on');if(shown&&!userPaused&&!reduced.matches&&!document.hidden){var pr=video.play();if(pr&&pr.catch)pr.catch(function(){motionUI();});}else video.pause();motionUI();}
 motion.addEventListener('click',function(){if(video.paused){userPaused=false;var pr=video.play();if(pr&&pr.catch)pr.catch(function(){});}else{userPaused=true;video.pause();}});
 video.addEventListener('play',motionUI);video.addEventListener('pause',motionUI);
 reduced.addEventListener('change',updateMotion);document.addEventListener('visibilitychange',updateMotion);
 var cl=setInterval(function(){if(!el.isConnected||el.inert){video.pause();if(!el.isConnected){clearInterval(cl);reduced.removeEventListener('change',updateMotion);document.removeEventListener('visibilitychange',updateMotion);}}},200);
 function mark(){
  wraps.forEach(function(w,j){
   var shown=w.classList.contains('on');w.inert=!shown;
   var expanded=s.data.active===j;w.classList.toggle('expanded',expanded);
   var b=btns[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j];
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);b.classList.toggle('flipped',expanded);
   b.setAttribute('aria-expanded',expanded?'true':'false');b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   b.tabIndex=shown?0:-1;b.setAttribute('aria-label',d.goals[j].title+(vis?', completed':(avail?'':', locked')));
   var st=vis?'visited':(avail?'available':'locked');
   $$('.gv-status',b).forEach(function(x){if(x.dataset.state!==st){x.dataset.state=st;x.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}});
  });
 }
 P.onBusy=function(){mark();updateMotion();};
 btns.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];d.goals.forEach(function(g){hide(el,keys(g.segs));});
   s.data.active=j;s.vis[j]=1;mark();
   var segs=d.goals[j].segs;P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.goals.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done||s.data.introDone){restore(el,a);if(s.data.active!=null){if(s.heard[s.data.active])restore(el,d.goals[s.data.active].segs);else s.data.active=null;}mark();updateMotion();if(d.goals.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));mark();updateMotion();};mark();
  P.run(a,function(i,g){reveal(el,g.k);mark();updateMotion();},function(){s.data.introDone=true;mark();updateMotion();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

/* ---------- 4. S04 Myth -> Reality Lens ---------- */
function renderLens(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-s04">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+T('p','m2-sub',a[1])+'</div>'+
  '<div class="m2-lens-grid">'+
   '<figure class="m2-lens-visual ci" data-k="'+a[1].k+'" aria-hidden="true"><div class="m2-lens-frame">'+
    d.steps.map(function(st,j){return '<img class="m2-lens-img'+(j===0?' active':'')+'" data-j="'+j+'" src="'+imgSrc(st.img)+'" alt="'+esc(st.alt)+'">';}).join('')+
    '<span class="m2-lens-badge" id="s04-badge">'+esc(d.steps[0].title)+'</span>'+
   '</div></figure>'+
   '<div class="m2-lens-panel">'+
    '<p class="si left ci" data-k="'+a[2].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[2].o)+'</p>'+
    '<div class="m2-lens-steps">'+d.steps.map(function(st,j){
     return '<div class="m2-step-card ci" data-k="'+a[2].k+'" data-j="'+j+'" aria-hidden="true">'+
      '<button type="button" class="m2-step-btn" data-j="'+j+'" aria-disabled="true" aria-expanded="false">'+
       '<span class="m2-step-ic">'+icon(j===0?'crown':'sun')+'</span>'+
       '<span class="m2-step-meta"><span class="m2-step-tag">'+esc(st.badge)+'</span><strong class="m2-step-title">'+esc(st.title)+'</strong></span>'+
       '<span class="m2-step-status"></span>'+
      '</button>'+
      '<ul class="m2-step-pts">'+st.segs.map(function(seg){return '<li class="ci" data-k="'+seg.k+'" aria-hidden="true"><span class="m2-dot" aria-hidden="true"></span><span>'+esc(seg.o)+'</span></li>';}).join('')+'</ul>'+
     '</div>';
    }).join('')+'</div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var btns=$$('.m2-step-btn',el),cards=$$('.m2-step-card',el),imgs=$$('.m2-lens-img',el),badge=$('#s04-badge',el);
 function mark(){
  var idx=(s.data.active===1)?1:0;
  imgs.forEach(function(im,j){im.classList.toggle('active',j===idx);});
  badge.textContent=d.steps[idx].title;badge.classList.toggle('reality',idx===1);
  cards.forEach(function(c,j){
   var b=btns[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j],act=s.data.active===j;
   c.classList.toggle('active',act);c.classList.toggle('visited',vis);
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);
   b.setAttribute('aria-expanded',act||vis?'true':'false');b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m2-step-status',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
  });
 }
 P.onBusy=mark;
 btns.forEach(function(b,j){
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click();}});
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.data.active=j;s.vis[j]=1;mark();
   var segs=d.steps[j].segs;hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.steps.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done||s.data.introDone){restore(el,a);d.steps.forEach(function(st,j){if(s.heard[j])restore(el,st.segs);});mark();if(d.steps.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

/* ---------- 5. 3D Flip Concept Cards (S05, S09, S17) ---------- */
function renderFlip3(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-flip3">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<figure class="m2-f3-banner ci" data-k="'+a[0].k+'" aria-hidden="true"><img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'"></figure>'+
  '<div class="m2-f3-row">'+d.cards.map(function(c,j){
   return '<div class="m2-f3-wrap ci" data-k="'+a[1].k+'" aria-hidden="true">'+
    '<button type="button" class="m2-f3-card" data-j="'+j+'" aria-disabled="true" aria-expanded="false" aria-label="'+esc(c.title)+'">'+
     '<span class="m2-f3-inner">'+
      '<span class="m2-f3-face m2-f3-front" aria-hidden="true"><span class="m2-f3-num">0'+(j+1)+'</span><span class="m2-f3-ic">'+icon(c.icon)+'</span><strong class="m2-f3-ttl">'+esc(c.title)+'</strong><span class="m2-f3-sub">'+esc(c.sub)+'</span><span class="m2-f3-st"></span></span>'+
      '<span class="m2-f3-face m2-f3-back" aria-hidden="true"><span class="m2-f3-bhead"><strong>'+esc(c.title)+'</strong><span class="m2-f3-st"></span></span><ul class="m2-f3-pts">'+c.segs.map(function(seg){return '<li class="ci" data-k="'+seg.k+'" aria-hidden="true"><span class="m2-dot"></span><span>'+esc(seg.o)+'</span></li>';}).join('')+'</ul></span>'+
     '</span></button></div>';
  }).join('')+'</div>'+
 '</div>';
 var btns=$$('.m2-f3-card',el);
 function mark(){
  btns.forEach(function(b,j){
   var avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j],fl=!!s.vis[j];
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);b.classList.toggle('flipped',fl);
   b.setAttribute('aria-expanded',fl?'true':'false');b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   var st=vis?'visited':(avail?'available':'locked');
   $$('.m2-f3-st',b).forEach(function(x){if(x.dataset.state!==st){x.dataset.state=st;x.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}});
  });
 }
 P.onBusy=mark;
 btns.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.vis[j]=1;mark();
   var segs=d.cards[j].segs;hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.cards.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done||s.data.introDone){restore(el,a);d.cards.forEach(function(c,j){if(s.heard[j]){s.vis[j]=1;restore(el,c.segs);}});mark();if(d.cards.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

/* ---------- 6. Cinematic Branching Scenario (S06, S14, S18) ---------- */
function renderBranch(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-branch">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'</div>'+
  '<div class="m2-br-grid">'+
   '<figure class="m2-br-stage ci" data-k="'+a[1].k+'" aria-hidden="true">'+
    '<img class="m2-br-bg" src="'+imgSrc(d.bgImg)+'" alt="'+esc(d.altBg)+'">'+
    '<div class="m2-br-char"><img class="m2-br-avatar" src="'+imgSrc(d.imgThink)+'" alt="'+esc(d.altThink)+'"><span class="m2-br-name">'+esc(d.who)+'</span></div>'+
    '<blockquote class="m2-br-quote">'+esc(a[1].o)+'</blockquote>'+
   '</figure>'+
   '<div class="m2-br-panel">'+
    '<p class="si left ci" data-k="'+a[2].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[2].o)+'</p>'+
    '<div class="m2-br-opts ci" data-k="'+a[2].k+'" aria-hidden="true">'+d.opts.map(function(o,j){
     return '<button type="button" class="m2-br-opt" data-j="'+j+'" aria-disabled="true"><span class="qlet">'+String.fromCharCode(65+j)+'</span><span class="m2-br-txt">'+esc(o.t)+'</span><span class="m2-br-mk"></span></button>';
    }).join('')+'</div>'+
    '<div class="m2-br-fb" hidden aria-live="polite"></div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var btns=$$('.m2-br-opt',el),fb=$('.m2-br-fb',el),av=$('.m2-br-avatar',el);
 function mark(){
  var solved=!!s.data.solved;
  av.src=imgSrc(solved?d.imgHappy:d.imgThink);
  av.alt=solved?d.altHappy:d.altThink;
  btns.forEach(function(b,j){
   var ok=d.opts[j].ok,picked=s.data.pick===j;
   b.classList.toggle('correct',solved&&ok);
   b.classList.toggle('wrong',picked&&!ok);
   b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||solved)?'true':'false');
   $('.m2-br-mk',b).innerHTML=(solved&&ok)?tickSVG():'';
  });
 }
 P.onBusy=mark;
 btns.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var o=d.opts[j];s.data.pick=j;
   if(o.ok)s.data.solved=true;
   mark();
   fb.hidden=false;fb.className='m2-br-fb '+(o.ok?'ok':'no');
   fb.innerHTML='<p class="ci" data-k="'+o.fb.k+'" aria-hidden="true">'+esc(o.fb.o)+'</p>';
   P.resetNext=function(){hide(el,[o.fb.k]);};
   P.run([o.fb],function(i,g){reveal(el,g.k);},function(){
    mark();
    if(o.ok&&!s.done)P.complete(d);
   });
  });
 });
 return function(){
  if(s.done){restore(el,a);s.data.introDone=true;s.data.solved=true;var okOpt=d.opts.filter(function(x){return x.ok;})[0];fb.hidden=false;fb.className='m2-br-fb ok';fb.innerHTML='<p class="ci on" data-k="'+okOpt.fb.k+'" aria-hidden="false">'+esc(okOpt.fb.o)+'</p>';mark();return;}
  if(s.data.introDone){restore(el,a);mark();return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

/* ---------- 7. Drag-and-Drop / Keyboard Sort (S07, S19) ---------- */
function renderSort(el,s,d){
 var a=d.intro;
 if(s.data.idx==null){s.data.idx=0;s.data.placed={};}
 el.innerHTML='<div class="cv m2-sort">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-sort-stage ci" data-k="'+a[1].k+'" aria-hidden="true">'+
   '<div class="m2-sort-top"><span class="m2-sort-prog" id="sprog"></span><button type="button" class="m2-scard" draggable="true" aria-disabled="true"></button></div>'+
   '<div class="m2-zones cols-'+d.zones.length+'">'+d.zones.map(function(z){
    return '<button type="button" class="m2-zone" data-z="'+z.id+'" aria-disabled="true"><strong>'+esc(z.title)+'</strong><div class="zitems"></div></button>';
   }).join('')+'</div>'+
   '<div class="m2-sort-fb" aria-live="polite"></div>'+
  '</div>'+
 '</div>';
 var card=$('.m2-scard',el),zones=$$('.m2-zone',el),fb=$('.m2-sort-fb',el),prog=$('#sprog',el),sel=false;
 function draw(){
  var cur=d.items[s.data.idx];
  prog.textContent=cur?('Item '+(s.data.idx+1)+' of '+d.items.length):('All '+d.items.length+' sorted ✓');
  zones.forEach(function(z){
   var zid=z.getAttribute('data-z');
   var list=d.items.filter(function(it){return s.data.placed[it.id]===zid;});
   $('.zitems',z).innerHTML=list.map(function(it){return '<span class="zpill"><span class="ztk" aria-hidden="true">✓</span>'+esc(it.text)+'</span>';}).join('');
   z.setAttribute('aria-disabled',(!s.data.introDone||P.busy||!cur)?'true':'false');
  });
  if(cur){card.hidden=false;card.textContent=cur.text;card.classList.toggle('selected',sel);card.setAttribute('aria-disabled',(!s.data.introDone||P.busy)?'true':'false');}
  else card.hidden=true;
 }
 P.onBusy=draw;
 card.addEventListener('click',function(){if(card.getAttribute('aria-disabled')==='true')return;sel=!sel;draw();if(sel&&zones[0])zones[0].focus({preventScroll:true});});
 card.addEventListener('dragstart',function(e){if(card.getAttribute('aria-disabled')==='true'){e.preventDefault();return;}e.dataTransfer.setData('text/plain',d.items[s.data.idx].id);});
 function attempt(zid){
  var cur=d.items[s.data.idx];if(!cur||!s.data.introDone||P.busy)return;
  sel=false;
  if(cur.zone===zid){
   s.data.placed[cur.id]=zid;s.data.idx++;
   fb.className='m2-sort-fb ok on';fb.textContent=cur.ok.o;draw();
   var segs=[cur.ok];if(s.data.idx>=d.items.length)segs.push(d.done);
   P.run(segs,function(i,g){if(g.k===d.done.k)fb.textContent=d.done.o;},function(){draw();if(s.data.idx>=d.items.length&&!s.done)P.complete(d);else card.focus({preventScroll:true});});
  }else{
   fb.className='m2-sort-fb err on';fb.textContent=cur.no.o;
   P.run([cur.no],function(){},function(){draw();});
  }
 }
 zones.forEach(function(z){
  z.addEventListener('click',function(){if(z.getAttribute('aria-disabled')==='true')return;attempt(z.getAttribute('data-z'));});
  z.addEventListener('dragover',function(e){if(z.getAttribute('aria-disabled')==='true')return;e.preventDefault();z.classList.add('over');});
  z.addEventListener('dragleave',function(){z.classList.remove('over');});
  z.addEventListener('drop',function(e){e.preventDefault();z.classList.remove('over');attempt(z.getAttribute('data-z'));});
 });
 return function(){
  if(s.done){restore(el,a);d.items.forEach(function(it){s.data.placed[it.id]=it.zone;});s.data.idx=d.items.length;s.data.introDone=true;fb.className='m2-sort-fb ok on';fb.textContent=d.done.o;draw();return;}
  if(s.data.introDone){restore(el,a);draw();return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;draw();card.focus({preventScroll:true});});
 };
}

/* ---------- 8. Ambient Photo/Video Story Reveal (S08, S12, S16, S20) ---------- */
function renderAmbientStory(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-s04 m2-ambstory">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+T('p','m2-sub',a[1])+'</div>'+
  '<div class="m2-lens-grid">'+
   '<figure class="m2-lens-visual ci" data-k="'+a[0].k+'" aria-hidden="true"><div class="m2-lens-frame">'+
    '<img class="m2-lens-img active" src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'">'+
    (d.video?vidHTML(d.video,d.img):'')+
   '</div></figure>'+
   '<div class="m2-lens-panel">'+
    '<p class="si left ci" data-k="'+a[2].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[2].o)+'</p>'+
    '<div class="m2-lens-steps">'+d.insights.map(function(ins,j){
     return '<div class="m2-step-card ci" data-k="'+a[2].k+'" data-j="'+j+'" aria-hidden="true">'+
      '<button type="button" class="m2-step-btn" data-j="'+j+'" aria-disabled="true" aria-expanded="false">'+
       '<span class="m2-step-ic">'+icon(ins.icon)+'</span>'+
       '<span class="m2-step-meta"><span class="m2-step-tag">'+esc(ins.badge)+'</span><strong class="m2-step-title">'+esc(ins.title)+'</strong></span>'+
       '<span class="m2-step-status"></span>'+
      '</button>'+
      '<ul class="m2-step-pts"><li class="ci" data-k="'+ins.seg.k+'" aria-hidden="true"><span class="m2-dot" aria-hidden="true"></span><span>'+esc(ins.seg.o)+'</span></li></ul>'+
     '</div>';
    }).join('')+'</div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var btns=$$('.m2-step-btn',el),cards=$$('.m2-step-card',el),visFig=$('.m2-lens-visual',el);
 var syncV=wireVideo(el,function(){return visFig.classList.contains('on');});
 function mark(){
  cards.forEach(function(c,j){
   var b=btns[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j],act=s.data.active===j;
   c.classList.toggle('active',act);c.classList.toggle('visited',vis);
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);
   b.setAttribute('aria-expanded',act||vis?'true':'false');b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m2-step-status',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
  });
 }
 P.onBusy=function(){mark();syncV();};
 btns.forEach(function(b,j){
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click();}});
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.data.active=j;s.vis[j]=1;mark();
   var segs=[d.insights[j].seg];hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.insights.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done||s.data.introDone){restore(el,a);d.insights.forEach(function(ins,j){if(s.heard[j])reveal(el,ins.seg.k);});mark();syncV();if(d.insights.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);if(i===0)syncV();},function(){s.data.introDone=true;mark();syncV();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

/* ---------- 9. Animated Founding Timeline (S10) ---------- */
function renderTimeline(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-tl">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-tl-track ci" data-k="'+a[1].k+'" aria-hidden="true">'+
   '<div class="m2-tl-line" aria-hidden="true"><i class="m2-tl-fill"></i></div>'+
   '<div class="m2-tl-nodes'+(d.nodes.length===7?' n7':(d.nodes.length===5?' n5':''))+'">'+d.nodes.map(function(nd,j){
    return '<button type="button" class="m2-tl-node" data-j="'+j+'" aria-disabled="true" aria-label="'+nd.year+' '+esc(nd.title)+'">'+
     '<span class="m2-tl-med"><img src="'+imgSrc(nd.img)+'" alt="'+esc(nd.alt)+'"></span>'+
     '<span class="m2-tl-yr">'+esc(nd.year)+'</span>'+
     '<span class="m2-tl-nm">'+esc(nd.title)+'</span>'+
     '<span class="m2-tl-st"></span>'+
    '</button>';
   }).join('')+'</div>'+
  '</div>'+
  '<div class="m2-tl-panel ci" data-k="'+a[1].k+'" aria-hidden="true">'+
   '<div class="m2-tl-empty">'+esc(d.empty||'Select Step 1 to begin the timeline.')+'</div>'+
   d.nodes.map(function(nd,j){
    return '<div class="m2-tl-detail" data-j="'+j+'" hidden>'+
     '<figure class="m2-tl-photo"><img src="'+imgSrc(nd.img)+'" alt="'+esc(nd.alt)+'"></figure>'+
     '<div class="m2-tl-txt"><span class="m2-step-tag">Milestone '+(j+1)+' of '+d.nodes.length+' · '+esc(nd.year)+'</span>'+T('h2','m2-tl-h',nd.segs[0])+T('p','m2-tl-p',nd.segs[1])+'</div>'+
    '</div>';
   }).join('')+
  (d.download?'<div class="m6-dl-bar"><a class="m6-dl-btn" href="'+d.download.href+'" target="_blank" rel="noopener noreferrer" download>'+icon('book')+'<span>'+esc(d.download.label)+'</span></a></div>':'')+'</div>'+
 '</div>';
 var nodes=$$('.m2-tl-node',el),dets=$$('.m2-tl-detail',el),empty=$('.m2-tl-empty',el),fill=$('.m2-tl-fill',el);
 function mark(){
  var doneCount=d.nodes.filter(function(_,x){return s.heard[x];}).length;
  fill.style.width=(doneCount<=1?0:Math.round(((doneCount-1)/(d.nodes.length-1))*100))+'%';
  nodes.forEach(function(b,j){
   var avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j];
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('active',s.data.cur===j);b.classList.toggle('visited',vis);
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m2-tl-st',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
  });
  if(s.data.cur!=null){empty.hidden=true;dets.forEach(function(x,ix){x.hidden=(ix!==s.data.cur);});}
 }
 P.onBusy=mark;
 nodes.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.vis[j]=1;s.data.cur=j;mark();
   var segs=d.nodes[j].segs;hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.nodes.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&nodes[j+1])nodes[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done){restore(el,a);d.nodes.forEach(function(nd,j){s.heard[j]=1;restore(el,nd.segs);});s.data.introDone=true;if(s.data.cur==null)s.data.cur=d.nodes.length-1;mark();return;}
  if(s.data.introDone){restore(el,a);mark();return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(nodes[0])nodes[0].focus({preventScroll:true});});
 };
}

/* ---------- 10. Thinker & Principle Match (S11) ---------- */
function renderMatch(el,s,d){
 var a=d.intro;
 if(!s.data.matched)s.data.matched={};
 el.innerHTML='<div class="cv m2-match">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-match-grid ci" data-k="'+a[1].k+'" aria-hidden="true">'+
   '<div class="m2-mcol"><h3>Statements</h3>'+d.pairs.map(function(p){
    return '<button type="button" class="m2-mitem" data-id="'+p.id+'" aria-disabled="true"><span>'+esc(p.text)+'</span><span class="m2-mmk"></span></button>';
   }).join('')+'</div>'+
   '<div class="m2-mcol"><h3>Thinker / Principle</h3>'+d.targets.map(function(tg){
    return '<button type="button" class="m2-mtarget" data-tid="'+tg.id+'" aria-disabled="true"><strong>'+esc(tg.title)+'</strong><span class="m2-mcount"></span></button>';
   }).join('')+'</div>'+
  '</div>'+
  '<div class="m2-sort-fb" aria-live="polite"></div>'+(d.downloads?'<div class="m6-dl-bar">'+d.downloads.map(function(dl){return '<a class="m6-dl-btn" href="'+dl.href+'" target="_blank" rel="noopener noreferrer" download>'+icon('book')+'<span>'+esc(dl.label)+'</span></a>';}).join('')+'</div>':'')+
 '</div>';
 var items=$$('.m2-mitem',el),targets=$$('.m2-mtarget',el),fb=$('.m2-sort-fb',el),selId=null;
 function draw(){
  items.forEach(function(b){
   var id=b.getAttribute('data-id'),done=!!s.data.matched[id];
   b.classList.toggle('done',done);b.classList.toggle('selected',selId===id&&!done);
   b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||done)?'true':'false');
   $('.m2-mmk',b).innerHTML=done?tickSVG():'';
  });
  targets.forEach(function(b){
   var tid=b.getAttribute('data-tid');
   var cnt=d.pairs.filter(function(p){return s.data.matched[p.id]&&p.target===tid;}).length;
   $('.m2-mcount',b).textContent=cnt?(cnt+' matched'):'';
   b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||!selId)?'true':'false');
  });
 }
 P.onBusy=draw;
 items.forEach(function(b){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var id=b.getAttribute('data-id');selId=(selId===id?null:id);draw();
   if(selId&&targets[0])targets[0].focus({preventScroll:true});
  });
 });
 targets.forEach(function(b){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true'||!selId)return;
   var p=d.pairs.filter(function(x){return x.id===selId;})[0];
   var tid=b.getAttribute('data-tid');
   if(p.target===tid){
    s.data.matched[p.id]=true;selId=null;
    fb.className='m2-sort-fb ok on';fb.textContent=p.ok.o;draw();
    var all=d.pairs.every(function(x){return s.data.matched[x.id];});
    var segs=[p.ok];if(all)segs.push(d.done);
    P.run(segs,function(i,g){if(g.k===d.done.k)fb.textContent=d.done.o;},function(){draw();if(all&&!s.done)P.complete(d);});
   }else{
    fb.className='m2-sort-fb err on';fb.textContent=p.no.o;draw();
    P.run([p.no],function(){},function(){draw();});
   }
  });
 });
 return function(){
  if(s.done){restore(el,a);d.pairs.forEach(function(p){s.data.matched[p.id]=true;});s.data.introDone=true;fb.className='m2-sort-fb ok on';fb.textContent=d.done.o;draw();return;}
  if(s.data.introDone){restore(el,a);draw();return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;draw();if(items[0])items[0].focus({preventScroll:true});});
 };
}

/* ---------- 11. Declaration Photographic Hotspots (S13) ---------- */
function renderHotspots(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-hs">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-hs-grid">'+
   '<div class="m2-hs-canvas ci" data-k="'+a[0].k+'" aria-hidden="true">'+
    '<img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'">'+
    d.spots.map(function(sp,j){
     return '<button type="button" class="m2-pin" data-j="'+j+'" style="left:'+sp.x+'%;top:'+sp.y+'%" aria-disabled="true" aria-label="Hotspot '+sp.num+': '+esc(sp.title)+'"><span class="m2-pin-n">'+sp.num+'</span><span class="m2-pin-st"></span></button>';
    }).join('')+
   '</div>'+
   '<div class="m2-hs-panel ci" data-k="'+a[1].k+'" aria-hidden="true">'+
    '<div class="m2-hs-empty">Select Hotspot 1 on the parchment to begin.</div>'+
    d.spots.map(function(sp,j){
     return '<div class="m2-hs-card" data-j="'+j+'" hidden><span class="m2-step-tag">Hotspot '+sp.num+' of '+d.spots.length+'</span>'+T('h2','m2-tl-h',sp.segs[0])+T('p','m2-tl-p',sp.segs[1])+'</div>';
    }).join('')+
   '</div>'+
  '</div>'+
 '</div>';
 var pins=$$('.m2-pin',el),cards=$$('.m2-hs-card',el),empty=$('.m2-hs-empty',el);
 function mark(){
  pins.forEach(function(b,j){
   var avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j];
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('active',s.data.cur===j);b.classList.toggle('visited',vis);
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   $('.m2-pin-st',b).innerHTML=vis?'✓':(avail?'':'🔒');
  });
  if(s.data.cur!=null){empty.hidden=true;cards.forEach(function(x,ix){x.hidden=(ix!==s.data.cur);});}
 }
 P.onBusy=mark;
 pins.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.vis[j]=1;s.data.cur=j;mark();
   var segs=d.spots[j].segs;hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.spots.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&pins[j+1])pins[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done){restore(el,a);d.spots.forEach(function(sp,j){s.heard[j]=1;restore(el,sp.segs);});s.data.introDone=true;if(s.data.cur==null)s.data.cur=2;mark();return;}
  if(s.data.introDone){restore(el,a);mark();return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(pins[0])pins[0].focus({preventScroll:true});});
 };
}

/* ---------- 12. 2-Step Micro-Check (S15) ---------- */
function renderMicro2(el,s,d){
 var a=d.intro;
 if(s.data.step==null)s.data.step=0;
 el.innerHTML='<div class="cv m2-micro">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-micro-grid">'+
   '<figure class="m2-lens-visual ci" data-k="'+a[0].k+'" aria-hidden="true"><div class="m2-lens-frame"><img class="m2-lens-img active" src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'"></div></figure>'+
   '<div class="m2-micro-panel ci" data-k="'+a[1].k+'" aria-hidden="true">'+
    '<div class="m2-micro-pills">'+d.rounds.map(function(_,j){return '<span class="m2-mpill" data-j="'+j+'">Step '+(j+1)+'</span>';}).join('')+'</div>'+
    '<h2 class="m2-micro-q" id="mq"></h2>'+
    '<div class="m2-micro-opts" id="mopts"></div>'+
    '<div class="m2-br-fb" id="mfb" hidden aria-live="polite"></div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var pills=$$('.m2-mpill',el),qEl=$('#mq',el),optsEl=$('#mopts',el),fb=$('#mfb',el);
 function draw(){
  var rIdx=Math.min(s.data.step,d.rounds.length-1),rd=d.rounds[rIdx],allDone=s.data.step>=d.rounds.length;
  pills.forEach(function(p,j){p.classList.toggle('done',j<s.data.step);p.classList.toggle('cur',j===rIdx&&!allDone);p.innerHTML=(j<s.data.step?'✓ ':'')+'Step '+(j+1);});
  qEl.textContent=rd.q.o;
  optsEl.innerHTML=rd.opts.map(function(o,j){
   return '<button type="button" class="m2-br-opt'+(allDone&&o.ok?' correct':'')+'" data-j="'+j+'" aria-disabled="'+((!s.data.introDone||P.busy||allDone)?'true':'false')+'"><span class="qlet">'+String.fromCharCode(65+j)+'</span><span class="m2-br-txt">'+esc(o.t)+'</span><span class="m2-br-mk">'+(allDone&&o.ok?tickSVG():'')+'</span></button>';
  }).join('');
  $$('.m2-br-opt',optsEl).forEach(function(b,j){
   b.addEventListener('click',function(){
    if(b.getAttribute('aria-disabled')==='true')return;
    var o=rd.opts[j];
    if(o.ok){
     s.data.step++;
     fb.hidden=false;fb.className='m2-br-fb ok';fb.textContent=rd.ok.o;draw();
     var nextRd=d.rounds[s.data.step];
     var segs=[rd.ok];if(nextRd)segs.push(nextRd.q);
     P.run(segs,function(){},function(){draw();if(s.data.step>=d.rounds.length&&!s.done)P.complete(d);});
    }else{
     b.classList.add('wrong');fb.hidden=false;fb.className='m2-br-fb no';fb.textContent=rd.no.o;
     P.run([rd.no],function(){},function(){draw();});
    }
   });
  });
 }
 P.onBusy=draw;
 return function(){
  if(s.done){restore(el,a);s.data.introDone=true;s.data.step=d.rounds.length;fb.hidden=false;fb.className='m2-br-fb ok';fb.textContent=d.rounds[1].ok.o;draw();return;}
  if(s.data.introDone){restore(el,a);draw();return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a.concat([d.rounds[0].q]),function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;draw();});
 };
}

/* ---------- 13. Three Branches Photographic Triptych Hotspots (S21) ---------- */
function renderTriptych(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-trip">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-trip-row ci" data-k="'+a[1].k+'" aria-hidden="true">'+d.branches.map(function(br,j){
   return '<div class="m2-trip-card" data-j="'+j+'">'+
    '<div class="m2-trip-photo"><img src="'+imgSrc(br.img)+'" alt="'+esc(br.alt)+'">'+
     '<button type="button" class="m2-pin m2-trip-pin" data-j="'+j+'" aria-disabled="true" aria-label="Branch '+br.num+': '+esc(br.name)+' — '+esc(br.landmark)+'"><span class="m2-pin-n">'+br.num+'</span><span class="m2-pin-st"></span></button>'+
     '<span class="m2-trip-lbl">'+esc(br.landmark)+'</span>'+
    '</div>'+
    '<div class="m2-trip-body">'+T('h2','m2-trip-h',br.segs[0])+T('p','m2-trip-p',br.segs[1])+'</div>'+
   '</div>';
  }).join('')+'</div>'+
 '</div>';
 var cards=$$('.m2-trip-card',el),pins=$$('.m2-trip-pin',el);
 function mark(){
  cards.forEach(function(c,j){
   var b=pins[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j],act=s.data.cur===j;
   c.classList.toggle('active',act);c.classList.toggle('dim',s.data.cur!=null&&!act);c.classList.toggle('visited',vis);
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   $('.m2-pin-st',b).innerHTML=vis?'✓':(avail?'':'🔒');
  });
 }
 P.onBusy=mark;
 pins.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.vis[j]=1;s.data.cur=j;mark();
   var segs=d.branches[j].segs;hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.branches.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&pins[j+1])pins[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done){restore(el,a);d.branches.forEach(function(br,j){s.heard[j]=1;restore(el,br.segs);});s.data.introDone=true;mark();return;}
  if(s.data.introDone){restore(el,a);mark();return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(pins[0])pins[0].focus({preventScroll:true});});
 };
}

/* ---------- 14. Gamified Checks & Balances Challenge (S22) ---------- */
function renderChallenge(el,s,d){
 var a=d.intro;
 if(s.data.shields==null)s.data.shields=0;
 el.innerHTML='<div class="cv m2-chal">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('shield')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-micro-grid">'+
   '<div class="m2-chal-left ci" data-k="'+a[0].k+'" aria-hidden="true">'+
    '<figure class="m2-chal-photo"><img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'"></figure>'+
    '<div class="m2-shields" aria-live="polite">'+[0,1,2].map(function(k){return '<div class="m2-sh" data-k="'+k+'">'+icon('shield')+'<span>Seal '+(k+1)+'</span></div>';}).join('')+'</div>'+
   '</div>'+
   '<div class="m2-micro-panel ci" data-k="'+a[1].k+'" aria-hidden="true">'+
    '<span class="m2-step-tag" id="crnd">Round 1 of 3</span>'+
    '<h2 class="m2-micro-q" id="cq"></h2>'+
    '<div class="m2-micro-opts" id="copts"></div>'+
    '<div class="m2-br-fb" id="cfb" hidden aria-live="polite"></div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var shs=$$('.m2-sh',el),rndEl=$('#crnd',el),qEl=$('#cq',el),optsEl=$('#copts',el),fb=$('#cfb',el);
 function draw(){
  var idx=Math.min(s.data.shields,d.rounds.length-1),rd=d.rounds[idx],all=s.data.shields>=d.rounds.length;
  shs.forEach(function(x,k){x.classList.toggle('earned',k<s.data.shields);});
  rndEl.textContent=all?(d.badgeDone||'All 3 Authority & Due Process Seals Earned ✓'):('Round '+(idx+1)+' of 3');
  qEl.textContent=rd.q.o;
  optsEl.innerHTML=rd.opts.map(function(o,j){
   return '<button type="button" class="m2-br-opt'+(all&&o.ok?' correct':'')+'" data-j="'+j+'" aria-disabled="'+((!s.data.introDone||P.busy||all)?'true':'false')+'"><span class="qlet">'+String.fromCharCode(65+j)+'</span><span class="m2-br-txt">'+esc(o.t)+'</span><span class="m2-br-mk">'+(all&&o.ok?tickSVG():'')+'</span></button>';
  }).join('');
  $$('.m2-br-opt',optsEl).forEach(function(b,j){
   b.addEventListener('click',function(){
    if(b.getAttribute('aria-disabled')==='true')return;
    var o=rd.opts[j];
    if(o.ok){
     s.data.shields++;
     fb.hidden=false;fb.className='m2-br-fb ok';fb.textContent=rd.ok.o;draw();
     var segs=[rd.ok];
     if(s.data.shields<d.rounds.length)segs.push(d.rounds[s.data.shields].q);
     else segs.push(d.done);
     P.run(segs,function(i,g){if(g.k===d.done.k)fb.textContent=d.done.o;},function(){draw();if(s.data.shields>=d.rounds.length&&!s.done)P.complete(d);});
    }else{
     b.classList.add('wrong');fb.hidden=false;fb.className='m2-br-fb no';fb.textContent=rd.no.o;
     P.run([rd.no],function(){},function(){draw();});
    }
   });
  });
 }
 P.onBusy=draw;
 return function(){
  if(s.done){restore(el,a);s.data.introDone=true;s.data.shields=3;fb.hidden=false;fb.className='m2-br-fb ok';fb.textContent=d.done.o;draw();return;}
  if(s.data.introDone){restore(el,a);draw();return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a.concat([d.rounds[0].q]),function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;draw();});
 };
}

/* ---------- 15. Complete Foundation Chain Synthesis (S23) ---------- */
function renderSynthesis(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-syn">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m2-syn-row ci" data-k="'+a[1].k+'" aria-hidden="true">'+d.links.map(function(lk,j){
   return '<button type="button" class="m2-syn-card" data-j="'+j+'" aria-disabled="true">'+
    '<span class="m2-syn-num">0'+lk.num+'</span>'+
    '<span class="m2-syn-ic">'+icon(lk.icon)+'</span>'+
    '<strong class="m2-syn-ttl">'+esc(lk.title)+'</strong>'+
    '<span class="m2-syn-txt ci" data-k="'+lk.seg.k+'" aria-hidden="true">'+esc(lk.seg.o)+'</span>'+
    '<span class="m2-syn-st"></span>'+
   '</button>';
  }).join('')+'</div>'+
  '<div class="m2-syn-duo ci" data-k="'+a[0].k+'" aria-hidden="true">'+
   '<img src="'+imgSrc('dana_happy.webp')+'" alt="Dana smiling with her notes"><span>Dana &amp; Omar: Ready for the Final Knowledge Check!</span><img src="'+imgSrc('omar_happy.webp')+'" alt="Omar smiling with his study planner">'+
  '</div>'+
 '</div>';
 var btns=$$('.m2-syn-card',el);
 function mark(){
  btns.forEach(function(b,j){
   var avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j];
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m2-syn-st',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
  });
 }
 P.onBusy=mark;
 btns.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.vis[j]=1;mark();
   var segs=[d.links[j].seg];hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.links.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done){restore(el,a);d.links.forEach(function(lk,j){s.heard[j]=1;reveal(el,lk.seg.k);});s.data.introDone=true;mark();return;}
  if(s.data.introDone){restore(el,a);mark();return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

/* ---------- 16. Optional Go Deeper: Class Recordings Library (S24 - NOT GATING) ---------- */
function recordingsHref(){
 var p=location.pathname||'';
 if(p.indexOf('module-2-mobile')!==-1)return '../../module-2/lesson-2-6-recordings/';
 if(p.indexOf('/module-2/')!==-1||/\/module-2\/?$/.test(p))return 'lesson-2-6-recordings/';
 return '';
}
function renderLibrary(el,s,d){
 var a=d.intro;
 var href=recordingsHref();
 var link=href?('<a class="m2-rec-link rec-pointer-link" href="'+href+'">Open 2.6 Watch: Paul\'s Class Recordings and Videos '+icon('ext')+'</a>'):'<p class="rec-pointer-note">Open the lesson <strong>2.6 Watch: Paul\'s Class Recordings and Videos</strong>.</p>';
 el.innerHTML='<div class="cv m2-lib rec-pointer">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+T('p','m2-sub',a[1])+'</div>'+
  '<div class="m2-lib-wrap ci" data-k="'+a[2].k+'" aria-hidden="true">'+
   '<div class="m2-lib-top"><figure class="m2-lib-photo"><img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'"></figure><div class="m2-lib-note"><span class="m2-opt-badge">Separate lesson · Watch in full</span><p>'+esc(a[2].o)+'</p>'+link+'</div></div>'+
  '</div>'+
 '</div>';
 return function(){
  if(s.done){restore(el,a);return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a,function(i,g){reveal(el,g.k);},function(){if(!s.done)P.complete(d);});
 };
}

/* ---------- 17. Final Knowledge Check MCQs (S25-S31) ---------- */
function renderQuiz(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv quiz-cv with-photo">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="qmeta ci" data-k="'+a[0].k+'" aria-hidden="true"><span class="qpill">Question '+d.qnum+' of '+d.qtot+'</span><span class="qobj">'+esc(d.obj)+'</span><span class="qpass">80% to pass (5 of 6)</span></div>'+
  '<div class="qgrid">'+
   '<figure class="qphoto ci" data-k="'+a[1].k+'" aria-hidden="true"><img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'"></figure>'+
   '<div class="qmain">'+T('h1','qstem',a[1])+
    '<div class="qopts" role="radiogroup" aria-label="Answer choices">'+d.opts.map(function(o,j){
     return '<button type="button" class="qopt" role="radio" aria-checked="false" data-j="'+j+'" aria-disabled="true"><span class="qlet">'+String.fromCharCode(65+j)+'</span><span class="qtxt">'+esc(o.t)+'</span><span class="qmark"></span></button>';
    }).join('')+'</div>'+
    '<div class="qfoot"><button type="button" class="qsub" aria-disabled="true">Submit Answer</button><div class="qfb" hidden aria-live="polite"></div></div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var optsBox=$('.qopts',el),opts=$$('.qopt',el),sub=$('.qsub',el),fb=$('.qfb',el);
 function showOpts(){optsBox.classList.add('on');}
 function mark(){
  var submitted=s.data.submitted;
  opts.forEach(function(b,j){
   var picked=s.data.pick===j;
   b.setAttribute('aria-checked',picked?'true':'false');b.classList.toggle('picked',picked);
   b.classList.toggle('correct',submitted&&d.opts[j].ok);b.classList.toggle('wrong',submitted&&picked&&!d.opts[j].ok);
   b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||submitted)?'true':'false');
   $('.qmark',b).innerHTML=(submitted&&d.opts[j].ok)?tickSVG():'';
  });
  sub.hidden=!!submitted;
  sub.setAttribute('aria-disabled',(!s.data.introDone||P.busy||submitted||s.data.pick==null)?'true':'false');
 }
 P.onBusy=mark;
 opts.forEach(function(b,j){b.addEventListener('click',function(){if(b.getAttribute('aria-disabled')==='true')return;s.data.pick=j;mark();});});
 sub.addEventListener('click',function(){
  if(sub.getAttribute('aria-disabled')==='true')return;
  var ok=!!d.opts[s.data.pick].ok;s.data.submitted=true;s.data.ok=ok;P.quiz[d.id]=ok;mark();
  var seg=ok?(d.fb_ok||d.fbOk):(d.fb_no||d.fbNo);fb.hidden=false;fb.className='qfb '+(ok?'ok':'no');
  fb.innerHTML='<p class="ci" data-k="'+seg.k+'" aria-hidden="true">'+esc(seg.o)+'</p>';
  P.resetNext=function(){hide(el,[seg.k]);};
  P.run([seg],function(i,g){reveal(el,g.k);},function(){P.complete(d);});
 });
 return function(){
  if(s.done){restore(el,a);showOpts();s.data.introDone=true;s.data.submitted=true;var ok=!!s.data.ok,seg=ok?(d.fb_ok||d.fbOk):(d.fb_no||d.fbNo);fb.hidden=false;fb.className='qfb '+(ok?'ok':'no');fb.innerHTML='<p class="ci on" data-k="'+seg.k+'" aria-hidden="false">'+esc(seg.o)+'</p>';mark();return;}
  if(s.data.introDone){restore(el,a);showOpts();mark();return;}
  P.resetNext=function(){hide(el,keys(a));optsBox.classList.remove('on');};
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;showOpts();mark();if(opts[0])opts[0].focus({preventScroll:true});});
 };
}

/* ---------- 18. Results, Summary & Next Steps (S32) ---------- */
function m3RecHref(){var p=location.pathname||'';if(p.indexOf('module-3-mobile')!==-1)return '../../module-3/lesson-3-4-recordings/';if(p.indexOf('/module-3/')!==-1||/\/module-3\/?$/.test(p))return 'lesson-3-4-recordings/';return '../module-3/lesson-3-4-recordings/';}
function m6RecHref(){var p=location.pathname||'';if(p.indexOf('module-6-mobile')!==-1)return '../../module-6/lesson-6-5-recordings/';if(p.indexOf('/module-6/')!==-1||/\/module-6\/?$/.test(p))return 'lesson-6-5-recordings/';return 'lesson-6-5-recordings/';}
function renderResults(el,s,d){
 var qids=['s22','s23','s24','s25','s26','s27'];
 var right=qids.filter(function(k){return P.quiz[k]===true;}).length;
 var pct=Math.round((right/6)*100),passed=right>=5;
 var seq=passed?d.pass:d.fail,circ=2*Math.PI*54,dash=Math.round(circ*(1-pct/100));
 el.innerHTML='<div class="cv res-cv '+(passed?'passed':'failed')+'">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="res-grid">'+
   '<div class="res-card">'+
    '<div class="ring-wrap" aria-label="Score '+pct+' percent, '+right+' of 6 correct">'+
     '<svg viewBox="0 0 128 128" aria-hidden="true"><circle class="rbg" cx="64" cy="64" r="54"/><circle class="rfg" cx="64" cy="64" r="54" stroke-dasharray="'+Math.round(circ)+'" stroke-dashoffset="'+dash+'"/></svg>'+
     '<div class="ring-txt"><b>'+pct+'%</b><span>'+right+' of 6</span></div>'+
    '</div>'+
    '<div class="res-badge">'+(passed?'Passed · 80% required (5/6)':'Not yet passed · 80% required (5/6)')+'</div>'+
    '<div class="res-actions"><a class="retry-qbtn rec-cta" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px;margin-right:8px" href="'+m6RecHref()+'">Lesson 6.5: Watch Paul\'s Recordings &rarr;</a><button type="button" class="retry-qbtn">Retry Knowledge Check</button></div>'+
   '</div>'+
   '<div class="res-main">'+T('h1','sh left',seq[0])+T('p','res-p',seq[1])+(seq[2]?T('p','res-p subtle',seq[2]):'')+
    (passed?(
     '<div class="duo-mini ci" data-k="'+seq[1].k+'" aria-hidden="true">'+
      '<figure><img src="'+imgSrc('dana_happy.webp')+'" alt="Dana smiling with her notes"><figcaption>Dana matched written authority documents and spotted missing procedural due process.</figcaption></figure>'+
      '<figure><img src="'+imgSrc('omar_happy.webp')+'" alt="Omar smiling with his study planner"><figcaption>Omar applied the signing templates, verified authority, and checked capacity.</figcaption></figure>'+
     '</div>'+
     '<div class="conf-box ci" data-k="'+seq[2].k+'" aria-hidden="true"><span class="conf-lbl">How confident do you feel about Module 6?</span><div class="conf-row">'+
      ['Very confident','Fairly confident','Want to review'].map(function(c,j){return '<button type="button" class="cpill" data-j="'+j+'" aria-pressed="false">'+esc(c)+'</button>';}).join('')+
     '</div><p class="conf-fb ci" data-k="'+d.conf.k+'" aria-hidden="true">'+esc(d.conf.o)+'</p></div>'
    ):'')+
   '</div>'+
  '</div>'+
 '</div>';
 $('button.retry-qbtn',el).addEventListener('click',function(){P.resetQuiz();});
 var cpills=$$('.cpill',el);
 cpills.forEach(function(b,j){b.addEventListener('click',function(){if(P.busy)return;s.data.conf=j;cpills.forEach(function(x,ix){x.classList.toggle('picked',ix===j);x.setAttribute('aria-pressed',ix===j?'true':'false');});P.run([d.conf],function(i,g){reveal(el,g.k);});});});
 P.SC.score(pct);P.SC.pass(passed);
 return function(){
  if(s.done){restore(el,seq);if(s.data.conf!=null)reveal(el,d.conf.k);return;}
  P.resetNext=function(){hide(el,keys(seq));};
  P.run(seq,function(i,g){reveal(el,g.k);},function(){s.done=true;P.maxUnlocked=Math.max(P.maxUnlocked,P.i);P.navUI();P.SC.save();});
 };
}

/* ---------- Register all 32 slides by archetype ---------- */

/* ---------- S04 3.1 Naming a New Union ---------- */
function renderNaming(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-s04 m3-naming">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="m3-name-grid">'+
   '<figure class="m3-name-visual ci" data-k="'+a[0].k+'" aria-hidden="true"><div class="m3-name-frame">'+
    '<img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'">'+
    (d.video?vidHTML(d.video,d.img):'')+
   '</div></figure>'+
   '<div class="m3-name-copy">'+
    '<p class="m2-eyebrow ci" data-k="'+a[0].k+'" aria-hidden="true">Lesson 3.1 · 1777–1781</p>'+
    T('h1','sh left',a[0])+
    '<ul class="m3-name-pts">'+a.slice(1).map(function(g,j){return '<li class="ci" data-k="'+g.k+'" aria-hidden="true"><span class="pn" aria-hidden="true">'+(j+1)+'</span><span>'+esc(g.o)+'</span></li>';}).join('')+'</ul>'+
   '</div>'+
  '</div>'+
 '</div>';
 var vis=$('.m3-name-visual',el);
 var syncV=wireVideo(el,function(){return vis.classList.contains('on');});
 return function(){
  if(s.done){restore(el,a);vis.classList.add('on');syncV();return;}
  P.resetNext=function(){hide(el,keys(a));vis.classList.remove('on');};
  P.run(a,function(i,g){reveal(el,g.k);if(i===0){vis.classList.add('on');syncV();}},function(){if(!s.done)P.complete(d);});
 };
}

/* ---------- M4 S04 4.1 Law vs. Agency Rules (Interactive Split) ---------- */
function renderSplit(el,s,d){
 var a=d.intro,P2=d.panels,sub=a.length>2?a[1]:null,ins=a.length>2?a[2]:a[1];
 el.innerHTML='<div class="cv m4-split">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+(sub?T('p','m2-sub',sub):'')+'</div>'+
  '<div class="m4-split-grid">'+
   '<figure class="m4-split-visual ci" data-k="'+(sub?sub.k:a[0].k)+'" aria-hidden="true"><div class="m4-split-frame" data-side="none">'+
    P2.map(function(pn,j){
     return '<div class="m4-half m4-half-'+pn.side+'" data-j="'+j+'">'+
      '<img src="'+imgSrc(pn.img)+'" alt="'+esc(pn.alt)+'">'+
      (j===0&&d.video?'<video class="amb-video" muted loop playsinline preload="metadata" poster="'+imgSrc(pn.img)+'" aria-hidden="true" tabindex="-1"><source src="assets/video/'+d.video+'?v='+encodeURIComponent(C.version||'1')+'" type="video/mp4"></video>':'')+
      '<span class="m4-half-shade" aria-hidden="true"></span>'+
      '<span class="m4-half-label">'+esc(pn.title)+'</span>'+
      '<span class="m4-half-tick" aria-hidden="true">'+tickSVG()+'</span>'+
     '</div>';
    }).join('')+
    '<span class="m4-split-vs" aria-hidden="true">vs</span>'+
    (d.video?'<button type="button" class="gv-motion amb-motion" aria-label="Pause background video"><svg class="gv-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg class="gv-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>':'')+
   '</div></figure>'+
   '<div class="m4-split-panel">'+
    '<p class="si left ci" data-k="'+ins.k+'" aria-hidden="true">'+icon('tap','tap')+esc(ins.o)+'</p>'+
    '<div class="m4-panels">'+P2.map(function(pn,j){
     return '<div class="m4-pcard m4-pcard-'+pn.side+' ci" data-k="'+ins.k+'" data-j="'+j+'" aria-hidden="true">'+
      '<button type="button" class="m4-pbtn" data-j="'+j+'" aria-disabled="true" aria-expanded="false">'+
       '<span class="m4-pic">'+icon(j===0?'pen':'layers')+'</span>'+
       '<span class="m4-pmeta"><span class="m4-ptag">'+esc(pn.badge)+'</span><strong class="m4-ptitle">'+esc(pn.title)+'</strong></span>'+
       '<span class="m4-pstatus"></span>'+
      '</button>'+
      '<ul class="m4-ppts">'+pn.segs.map(function(g){return '<li class="ci" data-k="'+g.k+'" aria-hidden="true"><span class="m2-dot" aria-hidden="true"></span><span>'+esc(g.o)+'</span></li>';}).join('')+'</ul>'+
     '</div>';
    }).join('')+'</div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var btns=$$('.m4-pbtn',el),cards=$$('.m4-pcard',el),halves=$$('.m4-half',el),frame=$('.m4-split-frame',el),visFig=$('.m4-split-visual',el);
 var syncV=wireVideo(el,function(){return visFig.classList.contains('on');});
 function mark(){
  cards.forEach(function(c,j){
   var b=btns[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j],act=s.data.active===j;
   c.classList.toggle('active',act);c.classList.toggle('visited',vis);c.classList.toggle('open',act||vis);
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);
   b.setAttribute('aria-expanded',act||vis?'true':'false');b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   b.setAttribute('aria-label',P2[j].title+(vis?', completed':(avail?'':', locked')));
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m4-pstatus',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
   halves[j].classList.toggle('lit',act||vis);
   halves[j].classList.toggle('seen',vis);
   halves[j].classList.toggle('focus',act);
  });
  frame.setAttribute('data-side',s.data.active==null?'none':P2[s.data.active].side);
  frame.classList.toggle('both',P2.every(function(_,x){return s.heard[x];}));
 }
 P.onBusy=function(){mark();syncV();};
 btns.forEach(function(b,j){
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click();}});
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.data.active=j;s.vis[j]=1;mark();
   var segs=P2[j].segs;
   if(!s.heard[j])hide(el,keys(segs));
   P.resetNext=function(){if(!s.heard[j])hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(P2.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done||s.data.introDone){restore(el,a);P2.forEach(function(pn,j){if(s.heard[j])restore(el,pn.segs);});mark();syncV();if(P2.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);if(i===1)syncV();},function(){s.data.introDone=true;mark();syncV();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

/* ---------- M6 S04 6.1 Three Forms of Written Authority (Triptych Reveal) ---------- */
function renderForms(el,s,d){
 var a=d.intro,P2=d.panels,icons=['pen','book','layers'];
 el.innerHTML='<div class="cv m5-forms">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+T('p','m2-sub',a[1])+'</div>'+
  '<p class="si m5-ins ci" data-k="'+a[2].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[2].o)+'</p>'+
  '<div class="m5-tri">'+P2.map(function(pn,j){
   return '<div class="m5-card ci" data-k="'+a[1].k+'" data-j="'+j+'" aria-hidden="true">'+
    '<div role="button" tabindex="0" class="m5-cbtn" data-j="'+j+'" aria-disabled="true" aria-expanded="false">'+
     '<span class="m5-photo"><img src="'+imgSrc(pn.img)+'" alt="'+esc(pn.alt)+'">'+
      (j===0&&d.video?'<video class="amb-video" muted loop playsinline preload="metadata" poster="'+imgSrc(pn.img)+'" aria-hidden="true" tabindex="-1"><source src="assets/video/'+d.video+'?v='+encodeURIComponent(C.version||'1')+'" type="video/mp4"></video>':'')+
      '<span class="m5-shade" aria-hidden="true"></span>'+
      '<span class="m5-num" aria-hidden="true">'+(j+1)+'</span>'+
      '<span class="m5-tick" aria-hidden="true">'+tickSVG()+'</span>'+
      (j===0&&d.video?'<button type="button" class="gv-motion amb-motion" aria-label="Pause background video"><svg class="gv-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg class="gv-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>':'')+
     '</span>'+
     '</span>'+
     '<span class="m5-body">'+
      '<span class="m5-head"><span class="m5-pic" aria-hidden="true">'+icon(icons[j])+'</span><span class="m5-meta"><span class="m5-tag">'+esc(pn.badge)+'</span><strong class="m5-title">'+esc(pn.title)+'</strong></span><span class="m5-status"></span></span>'+
      '<span class="m5-pts">'+pn.segs.map(function(g){return '<span class="m5-pt ci" data-k="'+g.k+'" aria-hidden="true"><span class="m2-dot" aria-hidden="true"></span><span>'+esc(g.o)+'</span></span>';}).join('')+'</span>'+
     '</span>'+
    '</div>'+
   '</div>';
  }).join('')+'</div>'+
 '</div>';
 var btns=$$('.m5-cbtn',el),cards=$$('.m5-card',el);
 var syncV=wireVideo(el,function(){return cards[0].classList.contains('on');});
 function mark(){
  cards.forEach(function(c,j){
   var b=btns[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j],act=s.data.active===j;
   c.classList.toggle('active',act);c.classList.toggle('visited',vis);c.classList.toggle('open',act||vis);
   c.classList.toggle('avail',avail&&!vis);c.classList.toggle('locked',!avail);
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);
   b.setAttribute('aria-expanded',act||vis?'true':'false');b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   b.setAttribute('aria-label',P2[j].title+(vis?', completed':(avail?'':', locked')));
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m5-status',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
  });
 }
 P.onBusy=function(){mark();syncV();};
 btns.forEach(function(b,j){
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click();}});
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];s.data.active=j;s.vis[j]=1;mark();
   var segs=P2[j].segs;
   if(!s.heard[j])hide(el,keys(segs));
   P.resetNext=function(){if(!s.heard[j])hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(P2.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });
 return function(){
  if(s.done||s.data.introDone){restore(el,a);P2.forEach(function(pn,j){if(s.heard[j])restore(el,pn.segs);});mark();syncV();if(P2.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);syncV();},function(){s.data.introDone=true;mark();syncV();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}


/* ---------- M6 S11 Guided Three-Template Walkthrough ---------- */
function renderTemplates(el,s,d){
 var a=d.intro,TPLS=d.templates;
 if(!s.data.secHeard)s.data.secHeard={};
 if(s.data.curT==null)s.data.curT=0;
 el.innerHTML='<div class="cv m6-tpl">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m6-tpl-tabs ci" data-k="'+a[1].k+'" aria-hidden="true">'+TPLS.map(function(tp,ti){
   return '<button type="button" class="m6-tpl-tab" data-ti="'+ti+'" aria-disabled="true"><span class="m6-tnum">'+(ti+1)+'</span><span class="m6-tmeta"><small>'+esc(tp.badge)+'</small><strong>'+esc(tp.title)+'</strong></span><span class="m6-tst"></span></button>';
  }).join('')+'</div>'+
  '<div class="m6-tpl-grid ci" data-k="'+a[1].k+'" aria-hidden="true">'+
   '<figure class="m6-tpl-photo"><img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'">'+(d.video?vidHTML(d.video,d.img):'')+'</figure>'+
   '<div class="m6-tpl-right">'+
    TPLS.map(function(tp,ti){
     return '<div class="m6-tpl-pane" data-ti="'+ti+'" hidden>'+
      '<div class="m6-sec-list">'+tp.sections.map(function(sec,si){
       var key=ti+'_'+si;
       return '<div class="m6-sec-wrap"><button type="button" class="m6-sec-btn" data-ti="'+ti+'" data-si="'+si+'" aria-disabled="true" aria-expanded="false">'+
        '<span class="m6-sec-tag">'+esc(sec.tag)+'</span><strong class="m6-sec-ttl">'+esc(sec.title)+'</strong><span class="m6-sec-st"></span>'+
       '</button><p class="m6-sec-txt ci" data-k="'+sec.segs[0].k+'" aria-hidden="true">'+esc(sec.segs[0].o)+'</p></div>';
      }).join('')+'</div>'+
      '<div class="m6-dl-bar"><a class="m6-dl-btn" href="'+tp.pdf+'" target="_blank" rel="noopener noreferrer" download>'+icon('book')+'<span>'+esc(tp.pdfLabel)+'</span></a></div>'+
     '</div>';
    }).join('')+
   '</div>'+
  '</div>'+
 '</div>';
 var tabs=$$('.m6-tpl-tab',el),panes=$$('.m6-tpl-pane',el),secBtns=$$('.m6-sec-btn',el);
 var syncV=wireVideo(el,function(){return $('.m6-tpl-grid',el).classList.contains('on');});
 function tplDone(ti){return TPLS[ti].sections.every(function(_,si){return !!s.data.secHeard[ti+'_'+si];});}
 function allDone(){return TPLS.every(function(_,ti){return tplDone(ti);});}
 function mark(){
  tabs.forEach(function(b,ti){
   var avail=!!s.data.introDone&&(ti===0||tplDone(ti-1)),vis=tplDone(ti),act=s.data.curT===ti;
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis&&!act);b.classList.toggle('active',act);b.classList.toggle('visited',vis);
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m6-tst',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
  });
  panes.forEach(function(pn,ti){pn.hidden=(ti!==s.data.curT);});
  secBtns.forEach(function(b){
   var ti=+b.getAttribute('data-ti'),si=+b.getAttribute('data-si'),k=ti+'_'+si;
   var tAvail=!!s.data.introDone&&(ti===0||tplDone(ti-1));
   var avail=tAvail&&(si===0||!!s.data.secHeard[ti+'_'+(si-1)]),vis=!!s.data.secHeard[k],act=(s.data.curT===ti&&s.data.curS===si);
   b.classList.toggle('locked',!avail);b.classList.toggle('next',avail&&!vis);b.classList.toggle('visited',vis);b.classList.toggle('active',act);
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   b.setAttribute('aria-expanded',(vis||act)?'true':'false');
   var st=vis?'visited':(avail?'available':'locked'),box=$('.m6-sec-st',b);
   if(box.dataset.state!==st){box.dataset.state=st;box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');}
  });
 }
 P.onBusy=function(){mark();syncV();};
 tabs.forEach(function(b,ti){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   s.data.curT=ti;s.data.curS=null;mark();
  });
 });
 secBtns.forEach(function(b){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var ti=+b.getAttribute('data-ti'),si=+b.getAttribute('data-si'),k=ti+'_'+si;
   var segs=TPLS[ti].sections[si].segs;
   s.data.curT=ti;s.data.curS=si;mark();
   if(!s.data.secHeard[k])hide(el,keys(segs));
   P.resetNext=function(){if(!s.data.secHeard[k])hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.data.secHeard[k]=1;mark();
    if(allDone()&&!s.done)P.complete(d);
    else if(tplDone(ti)&&tabs[ti+1]){tabs[ti+1].focus({preventScroll:true});}
   });
  });
 });
 return function(){
  if(s.done){restore(el,a);TPLS.forEach(function(tp,ti){tp.sections.forEach(function(sec,si){s.data.secHeard[ti+'_'+si]=1;restore(el,sec.segs);});});s.data.introDone=true;mark();syncV();return;}
  if(s.data.introDone){restore(el,a);TPLS.forEach(function(tp,ti){tp.sections.forEach(function(sec,si){if(s.data.secHeard[ti+'_'+si])restore(el,sec.segs);});});mark();syncV();return;}
  P.resetNext=function(){hide(el,keys(a));mark();};mark();
  P.run(a,function(i,g){reveal(el,g.k);syncV();},function(){s.data.introDone=true;mark();syncV();if(secBtns[0])secBtns[0].focus({preventScroll:true});});
 };
}

/* ---------- M6 S17 Due Process Checklist Sequencing ---------- */
function renderSequence(el,s,d){
 var a=d.intro;
 if(s.data.placed==null)s.data.placed=[];
 var byId={};d.steps.forEach(function(st){byId[st.id]=st;});
 el.innerHTML='<div class="cv m6-seq">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="m6-seq-grid ci" data-k="'+a[1].k+'" aria-hidden="true">'+
   '<div class="m6-seq-col"><h3>Shuffled Steps (Select Next)</h3><div class="m6-seq-bank">'+d.shuffled.map(function(id){
    var st=byId[id];
    return '<button type="button" class="m6-seq-btn" data-id="'+id+'" aria-disabled="true"><span>'+esc(st.title)+'</span></button>';
   }).join('')+'</div></div>'+
   '<div class="m6-seq-col"><h3>Ordered Checklist (1 → 7)</h3><ol class="m6-seq-slots">'+d.steps.map(function(st,idx){
    return '<li class="m6-seq-slot" data-idx="'+idx+'"><span class="m6-snum">'+(idx+1)+'</span><span class="m6-stxt">Waiting for Step '+(idx+1)+'…</span><span class="m6-stk"></span></li>';
   }).join('')+'</ol></div>'+
  '</div>'+
  '<div class="m6-seq-foot"><div class="m2-sort-fb" aria-live="polite"></div>'+(d.download?'<a class="m6-dl-btn" href="'+d.download.href+'" target="_blank" rel="noopener noreferrer" download>'+icon('book')+'<span>'+esc(d.download.label)+'</span></a>':'')+'</div>'+
 '</div>';
 var btns=$$('.m6-seq-btn',el),slots=$$('.m6-seq-slot',el),fb=$('.m2-sort-fb',el);
 function draw(){
  var nextOrd=s.data.placed.length+1,all=s.data.placed.length>=d.steps.length;
  btns.forEach(function(b){
   var id=b.getAttribute('data-id'),used=s.data.placed.indexOf(id)!==-1;
   b.classList.toggle('used',used);
   b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||used||all)?'true':'false');
  });
  slots.forEach(function(slEl,idx){
   var id=s.data.placed[idx];
   slEl.classList.toggle('filled',!!id);
   if(id){
    var st=byId[id];
    $('.m6-stxt',slEl).innerHTML='<strong>'+esc(st.title)+'</strong><small>'+esc(st.proof)+'</small>';
    $('.m6-stk',slEl).innerHTML=tickSVG();
   }else{
    $('.m6-stxt',slEl).textContent='Waiting for Step '+(idx+1)+'…';
    $('.m6-stk',slEl).innerHTML='';
   }
  });
 }
 P.onBusy=draw;
 btns.forEach(function(b){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var id=b.getAttribute('data-id'),st=byId[id],want=s.data.placed.length+1;
   if(st.order===want){
    s.data.placed.push(id);
    var all=s.data.placed.length>=d.steps.length;
    fb.className='m2-sort-fb ok on';fb.textContent=all?d.done.o:('Step '+want+' placed: '+st.title+'.');
    draw();
    var segs=all?[d.done]:[d.stepOk];
    P.run(segs,function(){},function(){draw();if(all&&!s.done)P.complete(d);});
   }else{
    fb.className='m2-sort-fb err on';fb.textContent=d.stepNo.o;
    P.run([d.stepNo],function(){},function(){draw();});
   }
  });
 });
 return function(){
  if(s.done){restore(el,a);s.data.placed=d.steps.map(function(x){return x.id;});s.data.introDone=true;fb.className='m2-sort-fb ok on';fb.textContent=d.done.o;draw();return;}
  if(s.data.introDone){restore(el,a);draw();return;}
  P.resetNext=function(){hide(el,keys(a));};
  P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;draw();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}

var REG={templates:renderTemplates,sequence:renderSequence,forms:renderForms,split:renderSplit,naming:renderNaming,welcome:renderWelcome,notice:renderNotice,goals:renderGoals,lens:renderLens,flip3:renderFlip3,branch:renderBranch,sort:renderSort,ambient_story:renderAmbientStory,timeline:renderTimeline,match:renderMatch,hotspots:renderHotspots,micro2:renderMicro2,triptych:renderTriptych,challenge:renderChallenge,synthesis:renderSynthesis,library:renderLibrary,quiz:renderQuiz,results:renderResults};
C.slides.forEach(function(sl){
 if(REG[sl.type])P.register(sl.id,{render:REG[sl.type]});
});

P.syncSeek=function(list,i,visible){
 var root=$$('#slide > .sl').filter(function(x){return !x.inert;}).pop();
 if(!root)return;
 list.forEach(function(g,j){
  var on=j<i||(j===i&&visible);
  $$('[data-k]',root).forEach(function(x){if(x.getAttribute('data-k')===g.k){x.classList.toggle('on',on);x.setAttribute('aria-hidden',on?'false':'true');}});
  if(g.k==='s01_1'){var wr=$('.wr',root);if(wr)wr.classList.toggle('on',on);}
 });
};

P.start();
})();
