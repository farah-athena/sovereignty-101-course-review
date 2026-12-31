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
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'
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

/* ---------- S01 Welcome to Sovereignty Foundations ---------- */
P.register('s01',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv welcome">'+
  '<div class="ambient" aria-hidden="true"></div>'+
  '<div class="wl">'+
   '<p class="m2-eyebrow ci" data-k="'+a[0].k+'" aria-hidden="true">Module 2 · Sovereignty 101</p>'+
   '<h1 class="wt"><span class="titlemask ci" data-k="'+a[0].k+'" aria-hidden="true"><span class="big">Sovereignty <em>Foundations</em></span><span class="goldline" aria-hidden="true"></span></span></h1>'+
   T('p','wgreet',a[1])+
   '<ul class="wpts">'+a.slice(2,5).map(function(g,j){return '<li class="ci" data-k="'+g.k+'" aria-hidden="true"><span class="pn" aria-hidden="true">'+(j+1)+'</span><span>'+esc(g.o)+'</span></li>';}).join('')+'</ul>'+
   T('p','wnote',a[5])+
   '<div class="startrow ci" data-k="s01_start" aria-hidden="true"><button type="button" class="startbtn" aria-disabled="true" aria-label="Start"><span>Start</span><span class="startarrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><span class="startsheen" aria-hidden="true"></span></button><span class="starttext">'+esc(C.clips.s01_start)+'</span></div>'+
  '</div>'+
  '<figure class="wr"><div class="frame goldframe" aria-hidden="true"></div><div class="frame thinframe" aria-hidden="true"></div><div class="photo"><img src="'+imgSrc('m2_s01_hero.webp')+'" alt="A sunlit light oak study desk with an unrolled ivory parchment scroll, a vintage brass compass, a navy leather notebook, and a warm cup of tea">'+vidHTML('m2_s01_ambient.mp4','m2_s01_hero.webp')+'<span class="sheen" aria-hidden="true"></span></div></figure>'+
 '</div>';
 var wr=$('.wr',el),btn=$('.startbtn',el),syncV=wireVideo(el,function(){return wr.classList.contains('on');});
 function setButton(enabled){btn.setAttribute('aria-disabled',enabled?'false':'true');btn.classList.toggle('unlocked',enabled);}
 if(s.done){restore(el,a);wr.classList.add('on');P.last=null;}
 btn.addEventListener('click',function(){
  if(!s.done||s.finishing||btn.getAttribute('aria-disabled')==='true')return;
  P.go(1);
 });
 function closing(){
  var tk=P.token;
  s.finishing=true;setButton(false);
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
}});

/* ---------- S02 Educational Notice & Module Map ---------- */
P.register('s02',{render:function(el,s,d){
 var a=d.intro;
 var mapItems=[
  {num:'2.1',seg:a[1]},
  {num:'2.2',seg:a[2]},
  {num:'2.3',seg:a[3]},
  {num:'2.4',seg:a[4]},
  {num:'2.5',seg:a[5]}
 ];
 el.innerHTML='<div class="cv notice-cv m2-s02">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'</div>'+
  '<div class="notice-grid m2-s02-grid">'+
   '<div class="nav-col m2-map-col">'+
    '<figure class="s02-photo m2-s02-photo ci" data-k="'+a[0].k+'" aria-hidden="true"><img src="'+imgSrc('m2_s02_map.webp')+'" alt="A bright sunlit light oak study desk with an open hardcover history book, brass fountain pen, and navy notebook"></figure>'+
    '<div class="m2-map-list">'+mapItems.map(function(m){
     var label=m.seg.o.replace(/^2.ds*·s*/,'');
     return '<div class="m2-map-row ci" data-k="'+m.seg.k+'" aria-hidden="true"><span class="m2-map-num">'+m.num+'</span><span class="m2-map-lbl">'+esc(label)+'</span></div>';
    }).join('')+'</div>'+
    '<div class="m2-deeper-pill ci" data-k="'+a[5].k+'" aria-hidden="true"><span class="m2-deeper-ic">'+icon('film')+'</span><span><strong>Optional:</strong> Go Deeper Recordings Library (2.6–2.10)</span></div>'+
   '</div>'+
   '<div class="ed-card ci" data-k="'+a[6].k+'" aria-hidden="true">'+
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
  P.run(d.ack,function(i,g){reveal(el,g.k);},function(){
   setAckUI();
   if(!s.done)P.complete(d);
  });
 });
 return function(){
  if(s.done||s.data.introDone){
   restore(el,a);
   if(s.data.acked)restore(el,d.ack);
   setAckUI();
   if(s.data.acked&&!s.done)P.complete(d);
   return;
  }
  P.resetNext=function(){hide(el,keys(a));setAckUI();};
  setAckUI();
  P.run(a,function(i,g){reveal(el,g.k);},function(){
   s.data.introDone=true;setAckUI();ackBtn.focus({preventScroll:true});
  });
 };
}});

/* ---------- S03 Dana & Omar's Questions + Outcomes ---------- */
P.register('s03',{render:function(el,s,d){
 var a=d.intro;
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 var people=[
  {cls:'dana',name:'Dana',phrase:a[1].o,k:a[1].k,img:'s03_dana.webp',alt:'Dana, a warm, curious woman in a cream cardigan at a sunlit wooden desk with an open notebook'},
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

 var btns=$$('.gv-tile',el),wraps=$$('.gv-wrap',el);
 var video=$('.gv-video',el),motion=$('.gv-motion',el);
 video.muted=true;video.defaultMuted=true;
 var userPaused=false;
 function motionUI(){
  var stopped=video.paused;
  motion.classList.toggle('stopped',stopped);
  motion.setAttribute('aria-label',stopped?'Play background video':'Pause background video');
  video.classList.toggle('ready',!video.paused||video.currentTime>0);
 }
 function updateMotion(){
  if(!el.isConnected||el.inert){video.pause();return;}
  var shown=$('.gv-dana',el).classList.contains('on');
  if(shown&&!userPaused&&!reduced.matches&&!document.hidden){
   var pr=video.play();if(pr&&pr.catch)pr.catch(function(){motionUI();});
  }else video.pause();
  motionUI();
 }
 motion.addEventListener('click',function(){
  if(video.paused){userPaused=false;var pr=video.play();if(pr&&pr.catch)pr.catch(function(){});}
  else{userPaused=true;video.pause();}
 });
 video.addEventListener('play',motionUI);video.addEventListener('pause',motionUI);
 reduced.addEventListener('change',updateMotion);document.addEventListener('visibilitychange',updateMotion);
 var cleanup=setInterval(function(){
  if(!el.isConnected||el.inert){
   video.pause();
   if(!el.isConnected){clearInterval(cleanup);reduced.removeEventListener('change',updateMotion);document.removeEventListener('visibilitychange',updateMotion);}
  }
 },200);

 function mark(){
  wraps.forEach(function(w,j){
   var shown=w.classList.contains('on');
   w.inert=!shown;
   var expanded=s.data.active===j;
   w.classList.toggle('expanded',expanded);
   var b=btns[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j];
   b.classList.toggle('locked',!avail);
   b.classList.toggle('next',avail&&!vis);
   b.classList.toggle('visited',vis);
   b.classList.toggle('flipped',expanded);
   b.setAttribute('aria-expanded',expanded?'true':'false');
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   b.tabIndex=shown?0:-1;
   b.setAttribute('aria-label',d.goals[j].title+(vis?', completed':(avail?'':', locked')));
   var state=vis?'visited':(avail?'available':'locked');
   $$('.gv-status',b).forEach(function(x){
    if(x.dataset.state!==state){
     x.dataset.state=state;
     x.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');
    }
   });
  });
 }
 P.onBusy=function(){mark();updateMotion();};

 btns.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];
   d.goals.forEach(function(g){hide(el,keys(g.segs));});
   s.data.active=j;s.vis[j]=1;mark();
   var segs=d.goals[j].segs;
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.goals.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });

 function updatePhrases(){
  people.forEach(function(p){
   var fig=$('.gv-'+p.cls,el),shown=fig.classList.contains('on');
   $('.gv-name',fig).classList.toggle('on',shown);
   var active=P.last&&P.last.list[P.last.idx]&&P.last.list[P.last.idx].k===p.k&&!P.last.done;
   var phrase=shown&&(!active||P.last.inGap||P.clipProgress(p.k)>=0.25);
   $('.gv-phrase',fig).classList.toggle('on',!!phrase);
  });
 }
 var phraseTimer=setInterval(function(){if(!el.isConnected){clearInterval(phraseTimer);return;}updatePhrases();},80);

 return function(){
  if(s.done||s.data.introDone){
   restore(el,a);
   if(s.data.active!=null){
    if(s.heard[s.data.active])restore(el,d.goals[s.data.active].segs);
    else s.data.active=null;
   }
   mark();updateMotion();
   if(d.goals.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
   return;
  }
  P.resetNext=function(){hide(el,keys(a));mark();updateMotion();};
  mark();
  P.run(a,function(i,g){reveal(el,g.k);mark();updateMotion();},function(){
   s.data.introDone=true;mark();updateMotion();if(btns[0])btns[0].focus({preventScroll:true});
  });
 };
}});

/* ---------- S04 2.1 Beyond Kings and Countries (Interactive Myth -> Reality Lens) ---------- */
P.register('s04',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv m2-s04">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+
   T('h1','sh',a[0])+
   T('p','m2-sub',a[1])+
  '</div>'+
  '<div class="m2-lens-grid">'+
   '<figure class="m2-lens-visual ci" data-k="'+a[1].k+'" aria-hidden="true">'+
    '<div class="m2-lens-frame">'+
     d.steps.map(function(st,j){
      return '<img class="m2-lens-img'+(j===0?' active':'')+'" data-j="'+j+'" src="'+imgSrc(st.img)+'" alt="'+esc(st.alt)+'">';
     }).join('')+
     '<span class="m2-lens-badge" id="s04-badge">Common Myth</span>'+
    '</div>'+
   '</figure>'+
   '<div class="m2-lens-panel">'+
    '<p class="si left ci" data-k="'+a[2].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[2].o)+'</p>'+
    '<div class="m2-lens-steps">'+d.steps.map(function(st,j){
     return '<div class="m2-step-card ci" data-k="'+a[2].k+'" data-j="'+j+'" aria-hidden="true">'+
      '<button type="button" class="m2-step-btn" data-j="'+j+'" aria-disabled="true" aria-expanded="false">'+
       '<span class="m2-step-ic">'+icon(j===0?'crown':'sun')+'</span>'+
       '<span class="m2-step-meta"><span class="m2-step-tag">'+esc(st.badge)+'</span><strong class="m2-step-title">'+esc(st.title)+'</strong></span>'+
       '<span class="m2-step-status"></span>'+
      '</button>'+
      '<ul class="m2-step-pts">'+st.segs.map(function(seg){
       return '<li class="ci" data-k="'+seg.k+'" aria-hidden="true"><span class="m2-dot" aria-hidden="true"></span><span>'+esc(seg.o)+'</span></li>';
      }).join('')+'</ul>'+
     '</div>';
    }).join('')+'</div>'+
   '</div>'+
  '</div>'+
 '</div>';

 var btns=$$('.m2-step-btn',el),cards=$$('.m2-step-card',el),imgs=$$('.m2-lens-img',el),badge=$('#s04-badge',el);
 function showVisual(idx){
  var activeIdx=(idx===1)?1:0;
  imgs.forEach(function(im,j){im.classList.toggle('active',j===activeIdx);});
  badge.textContent=d.steps[activeIdx].title;
  badge.classList.toggle('reality',activeIdx===1);
 }
 function mark(){
  var activeIdx=(s.data.active!=null)?s.data.active:0;
  showVisual(activeIdx);
  cards.forEach(function(c,j){
   var b=btns[j],avail=!!s.data.introDone&&(j===0||!!s.heard[j-1]),vis=!!s.heard[j],act=s.data.active===j;
   c.classList.toggle('active',act);
   c.classList.toggle('visited',vis);
   b.classList.toggle('locked',!avail);
   b.classList.toggle('next',avail&&!vis);
   b.classList.toggle('visited',vis);
   b.setAttribute('aria-expanded',act||vis?'true':'false');
   b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
   b.setAttribute('aria-label',d.steps[j].title+(vis?', completed':(avail?'':', locked')));
   var st=vis?'visited':(avail?'available':'locked');
   var box=$('.m2-step-status',b);
   if(box.dataset.state!==st){
    box.dataset.state=st;
    box.innerHTML=vis?tickSVG():(avail?'<span class="gv-open" aria-hidden="true">'+icon('plus')+'</span>':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');
   }
  });
 }
 P.onBusy=mark;

 btns.forEach(function(b,j){
  b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true')return;
   var first=!s.heard[j];
   s.data.active=j;s.vis[j]=1;mark();
   var segs=d.steps[j].segs;
   hide(el,keys(segs));
   P.resetNext=function(){hide(el,keys(segs));};
   P.run(segs,function(i,g){reveal(el,g.k);},function(){
    s.heard[j]=1;mark();
    if(d.steps.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
    else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
   });
  });
 });

 return function(){
  if(s.done||s.data.introDone){
   restore(el,a);
   d.steps.forEach(function(st,j){if(s.heard[j])restore(el,st.segs);});
   mark();
   if(d.steps.every(function(_,x){return s.heard[x];})&&!s.done)P.complete(d);
   return;
  }
  P.resetNext=function(){hide(el,keys(a));mark();};
  mark();
  P.run(a,function(i,g){reveal(el,g.k);},function(){
   s.data.introDone=true;mark();if(btns[0])btns[0].focus({preventScroll:true});
  });
 };
}});
P.onSeek=function(root,list,i,visible){
 list.forEach(function(g,j){
  var on=j<i||(j===i&&visible);
  $('[data-k]',root).forEach(function(x){
   if(x.getAttribute('data-k')===g.k){x.classList.toggle('on',on);x.setAttribute('aria-hidden',on?'false':'true');}
  });
  if(g.k==='s01_1'){var wr=$('.wr',root);if(wr)wr.classList.toggle('on',on);}
 });
};

P.start();
})();
