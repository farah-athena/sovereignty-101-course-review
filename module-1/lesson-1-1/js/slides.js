(function(){
'use strict';
var P=window.P,C=P.C;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var esc=P.esc;
var IC={
 book:'<path d="M12 6.5C9.5 4.5 6 4 3 4.5v14c3-.5 6.5 0 9 2 2.5-2 6-2.5 9-2v-14c-3-.5-6.5 0-9 2z"/><path d="M12 6.5v14M6 9h3M6 12h3M15 9h3M15 12h3"/>',
 compass:'<circle cx="12" cy="12" r="9.3"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/><path d="M12 1.5v1M12 21.5v1M1.5 12h1M21.5 12h1"/>',
 handshake:'<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-5 3z"/><path d="M7.5 9.8l2 2 4-4"/><path d="M17 9h3a1 1 0 0 1 1 1v10l-4-2h-5a1 1 0 0 1-1-1v-2"/>',
 tap:'<path d="M9 11V5.5a1.8 1.8 0 0 1 3.6 0V11"/><path d="M12.6 10.5a1.6 1.6 0 0 1 3.2 0V12"/><path d="M15.8 11.5a1.6 1.6 0 0 1 3.2 0v4.2A5.3 5.3 0 0 1 13.7 21h-.9a5 5 0 0 1-4-2l-3-4a1.7 1.7 0 0 1 2.6-2.1L9 13.6"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
 cards:'<rect x="4" y="6" width="12" height="14" rx="2"/><path d="M8 6V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.8-5.2"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/>',
 phone:'<path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z"/>',
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h10"/>',
 cc:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10.5 10.2a2.3 2.3 0 1 0 0 3.6M17 10.2a2.3 2.3 0 1 0 0 3.6"/>',
 replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>',
 shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
 dl:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/>'
};
function icon(n,c){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+(IC[n]||'')+'</svg>';}
function tickSVG(){return '<span class="tick" aria-hidden="true"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><path d="M11 18.5l4.7 4.7 9.3-9.8"/></svg></span>';}
function reveal(root,k){$$('[data-k]',root).forEach(function(x){if(x.getAttribute('data-k')===k){x.classList.add('on');x.setAttribute('aria-hidden','false');}});}
function hide(root,keys){$$('[data-k]',root).forEach(function(x){if(!keys||keys.indexOf(x.getAttribute('data-k'))!==-1){x.classList.remove('on');x.setAttribute('aria-hidden','true');}});}
function T(tag,cls,g){var text=cls==='ct'?g.o.replace(/\.$/,''):g.o;return '<'+tag+' class="'+cls+' ci" data-k="'+g.k+'" aria-hidden="true">'+esc(text)+'</'+tag+'>';}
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


/* ---------- S01 Welcome (EXACTLY as approved) ---------- */
P.register('s01',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv welcome">'+
  '<div class="ambient" aria-hidden="true"></div>'+
  '<div class="wl">'+
   '<h1 class="wt"><span class="titlemask ci" data-k="'+a[0].k+'" aria-hidden="true"><span class="big">Sovereignty <em>101</em></span><span class="goldline" aria-hidden="true"></span></span></h1>'+
   T('p','wgreet',a[1])+
   '<ul class="wpts">'+a.slice(2,5).map(function(g,j){return '<li class="ci" data-k="'+g.k+'" aria-hidden="true"><span class="pn" aria-hidden="true">'+(j+1)+'</span><span>'+esc(g.o)+'</span></li>';}).join('')+'</ul>'+
   T('p','wnote',a[5])+
   '<div class="startrow ci" data-k="s01_start" aria-hidden="true"><button type="button" class="startbtn" aria-disabled="true" aria-label="Start"><span>Start</span><span class="startarrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span><span class="startsheen" aria-hidden="true"></span></button><span class="starttext">'+esc(C.clips.s01_start)+'</span></div>'+
  '</div>'+
  '<figure class="wr"><div class="frame goldframe" aria-hidden="true"></div><div class="frame thinframe" aria-hidden="true"></div><div class="photo"><img src="assets/img/welcome_desk.webp?v=9a93048063c9" alt="An open notebook with handwritten notes and a fountain pen on a sunlit wooden desk, beside a cup of tea and a closed navy notebook">'+vidHTML('s01_welcome.mp4','welcome_desk.webp')+'<span class="sheen" aria-hidden="true"></span></div></figure>'+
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

/* ---------- S02 Navigation & Educational Notice ---------- */
P.register('s02',{render:function(el,s,d){
 var a=d.intro;
 var tiles=[
  {ic:'menu',seg:a[1]},
  {ic:'cc',seg:a[2]},
  {ic:'replay',seg:a[3]},
  {ic:'lock',seg:a[4]}
 ];
 el.innerHTML='<div class="cv notice-cv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'</div>'+
  '<div class="notice-grid">'+
   '<div class="nav-col">'+
     '<figure class="s02-photo ci" data-k="'+a[0].k+'" aria-hidden="true"><img src="assets/img/s02_guide.webp?v=9a93048063c9" alt="A tidy light oak desk with an open laptop showing a clean course player, a navy notebook, a brass pen, and a cup of tea"></figure>'+
     '<div class="nav-tiles">'+tiles.map(function(t){
       return '<div class="ntile compact ci" data-k="'+t.seg.k+'" aria-hidden="true"><span class="ntic">'+icon(t.ic)+'</span><b>'+esc(t.seg.o)+'</b></div>';
     }).join('')+'</div>'+
   '</div>'+
   '<div class="ed-card ci" data-k="'+a[5].k+'" aria-hidden="true">'+
     '<div class="ed-top"><span class="ed-ic">'+icon('shield')+'</span><h2>Educational Purpose</h2></div>'+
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
   P.resetNext=function(){hide(el,[d.ack[0].k]);};
   P.run(d.ack,function(i,g){reveal(el,g.k);},function(){P.complete(d);});
 });
 return function(){
   if(s.done){restore(el,a);restore(el,d.ack);s.data.introDone=true;s.data.acked=true;setAckUI();return;}
   if(s.data.introDone){restore(el,a);setAckUI();return;}
   P.resetNext=function(){hide(el,keys(a));};
   P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;setAckUI();ackBtn.focus({preventScroll:true});});
 };
}});

/* ---------- S03 Meet Dana & Omar — Module Goals ---------- */
P.register('s03',{render:function(el,s,d){
 var a=d.intro;
 var by={};a.forEach(function(g){by[g.k]=g;});
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 var people=[
  {k:'s03_2',name:'Dana',phrase:'Where to begin?',img:'s03_dana',alt:'Dana holding her phone and looking thoughtfully toward a sunlit window',cls:'dana'},
  {k:'s03_3',name:'Omar',phrase:'One hour a week',img:'s03_omar',alt:'Omar seated at a sunlit table with an open weekly planner and an alarm clock',cls:'omar'}
 ];
 el.innerHTML='<div class="cv gv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="gv-head">'+ '<h1 class="sh ci" data-k="s03_1" aria-hidden="true">Meet Dana and Omar</h1></div>'+
  '<div class="gv-people">'+people.map(function(p,j){
    return '<figure class="gv-person gv-'+p.cls+' ci" data-k="'+p.k+'" aria-hidden="true">'+
      '<div class="gv-photo"><img src="assets/img/'+p.img+'.webp" alt="'+esc(p.alt)+'">'+
      (j===0?'<video class="gv-video" muted loop playsinline preload="metadata" poster="assets/img/s03_dana.webp?v=9a93048063c9" aria-hidden="true" tabindex="-1"><source src="assets/video/s03_dana.mp4?v=9a93048063c9" type="video/mp4"></video><button type="button" class="gv-motion" aria-label="Pause background video"><svg class="gv-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg><svg class="gv-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>':'')+
      '</div><figcaption><b class="gv-name">'+p.name+'</b><span class="gv-phrase">'+p.phrase+'</span></figcaption></figure>';
  }).join('')+'</div>'+
  '<div class="gv-right"><p class="si left gv-ins ci" data-k="s03_4" aria-hidden="true">'+icon('tap','tap')+'Select each tile, in order</p>'+
  '<div class="gv-tiles">'+d.goals.map(function(g,j){
    var o=g.segs[0];
    return '<div class="gv-wrap ci" data-k="'+g.label.k+'" aria-hidden="true">'+
     '<button type="button" class="gv-tile" data-j="'+j+'" aria-disabled="true" aria-expanded="false" aria-describedby="gv-out-'+j+'" aria-label="'+esc(g.title)+'">'+
      '<span class="gv-flip">'+
       '<span class="gv-face gv-front" aria-hidden="true"><span class="gv-ic">'+icon(g.icon)+'</span><span class="gv-title">'+esc(g.title)+'</span><span class="gv-status"></span></span>'+
       '<span class="gv-face gv-back" aria-hidden="true"><span class="gv-backhead"><span class="gv-ic">'+icon(g.icon)+'</span><span class="gv-title">'+esc(g.title)+'</span><span class="gv-status"></span></span><span class="gv-outcome ci" id="gv-out-'+j+'" data-k="'+o.k+'" aria-hidden="true">'+esc(o.o)+'</span></span>'+
      '</span></button></div>';
  }).join('')+'</div></div></div>';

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
   if(video.paused){
     userPaused=false;
     var pr=video.play();if(pr&&pr.catch)pr.catch(function(){});
   }else{userPaused=true;video.pause();}
 });
 video.addEventListener('play',motionUI);video.addEventListener('pause',motionUI);
 function onReduced(){updateMotion();}
 reduced.addEventListener('change',onReduced);
 document.addEventListener('visibilitychange',onReduced);
 var cleanup=setInterval(function(){
   if(!el.isConnected||el.inert){
     video.pause();
     if(!el.isConnected){clearInterval(cleanup);reduced.removeEventListener('change',onReduced);document.removeEventListener('visibilitychange',onReduced);}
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
     var phrase=shown&&(!active||P.last.inGap||P.clipProgress(p.k)>=(p.cls==='dana'?.62:.22));
     $('.gv-phrase',fig).classList.toggle('on',!!phrase);
   });
 }
 var phraseTimer=setInterval(function(){if(!el.isConnected){clearInterval(phraseTimer);return;}updatePhrases();},80);
 el.gvSync=function(){mark();updateMotion();updatePhrases();};
 return function(){
   if(s.done||s.data.introDone){
     restore(el,a);
     if(s.data.active!=null){
       if(s.heard[s.data.active])restore(el,d.goals[s.data.active].segs);
       else s.data.active=null;
     }
     mark();updateMotion();
     var all=d.goals.every(function(_,x){return s.heard[x];});
     if(all&&!s.done)P.complete(d);
     return;
   }
   P.resetNext=function(){hide(el,keys(a));mark();updateMotion();};
   mark();
   P.run(a,function(i,g){reveal(el,g.k);mark();updateMotion();},function(){
     s.data.introDone=true;mark();updateMotion();if(btns[0])btns[0].focus({preventScroll:true});
   });
 };
}});

/* ---------- S04 Sovereignty and Consent (EXACTLY as approved) ---------- */
P.register('s04',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv cards">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="crow">'+d.cards.map(function(c,j){
    var body=c.segs.slice(1).map(function(g){return T('span','cline',g);}).join('');
    return '<div class="cardwrap ci" data-j="'+j+'"><span class="layer l2" aria-hidden="true"></span><span class="layer l1" aria-hidden="true"></span><button type="button" class="ccard" data-j="'+j+'" aria-disabled="true" aria-expanded="false" aria-label="Card '+(j+1)+' of 3">'+
      '<span class="flip">'+
        '<span class="face front" aria-hidden="true">'+
          '<span class="cardshine"></span>'+
          '<span class="rings"><i></i><i></i><i></i></span>'+
          '<span class="medallion">'+icon(c.icon)+'</span>'+
          '<span class="frontaction">'+icon('plus')+'</span>'+
        '</span>'+
        '<span class="face backface with-img">'+
          '<span class="backphoto"><img src="'+imgSrc(c.img)+'" alt="'+esc(c.alt)+'"></span>'+
          '<span class="backpad">'+
            T('span','ct',c.segs[0])+
            '<span class="backrule" aria-hidden="true"></span>'+
            '<span class="cbody">'+body+'</span>'+
          '</span>'+
        '</span>'+
      '</span>'+
      '<span class="cbadge" aria-hidden="true"></span>'+
    '</button></div>';
  }).join('')+'</div>'+
 '</div>';
 var wraps=$$('.cardwrap',el),btns=$$('.ccard',el),timer=null;
 function showCard(j){if(wraps[j])wraps[j].classList.add('on');}
 function mark(){
   var all=d.cards.every(function(_,x){return s.heard[x];});
   el.classList.toggle('all-complete',all);
   btns.forEach(function(b,j){
     var avail=s.data.introDone&&(j===0||!!s.heard[j-1]);
     var opened=!!s.vis[j],visited=!!s.heard[j];
     b.classList.toggle('locked',!avail);
     b.classList.toggle('next',avail&&!opened);
     b.classList.toggle('flipped',opened);
     b.classList.toggle('visited',visited);
     b.setAttribute('aria-expanded',opened?'true':'false');
     b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
     var title=opened?d.cards[j].segs[0].o.replace(/\.$/,''):('Card '+(j+1)+' of 3');
     b.setAttribute('aria-label',title+(visited?', completed':(avail?'':', locked')));
     var bg=$('.cbadge',b);
     if(visited){if(!bg.querySelector('.tick'))bg.innerHTML=tickSVG();}
     else if(!avail){bg.innerHTML='<span class="lki">'+icon('lock')+'</span>';}
     else bg.innerHTML='';
   });
 }
 P.onBusy=mark;
 btns.forEach(function(b,j){
   b.addEventListener('click',function(){
     if(b.getAttribute('aria-disabled')==='true')return;
     var first=!s.heard[j];s.vis[j]=1;mark();
     var segs=d.cards[j].segs;
     if(!first)hide(el,keys(segs));
     P.resetNext=function(){hide(el,keys(segs));};
     P.run(segs,function(i,g){reveal(el,g.k);},function(){
       s.heard[j]=1;mark();
       if(d.cards.every(function(_,x){return s.heard[x];}))P.complete(d);
       else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
     });
   });
 });
 return function(){
   if(s.done){
     restore(el,a);
     d.cards.forEach(function(c,j){showCard(j);s.vis[j]=1;s.heard[j]=1;restore(el,c.segs);});
     s.data.introDone=true;mark();return;
   }
   if(s.data.introDone){restore(el,a);wraps.forEach(function(w,j){showCard(j);});mark();return;}
   clearInterval(timer);
   P.resetNext=function(){hide(el,keys(a));if(!s.data.introDone)wraps.forEach(function(w){w.classList.remove('on');});};
   P.run(a,function(i,g){
     reveal(el,g.k);
     if(i===1){
       showCard(0);
       var tk=P.token;
       timer=setInterval(function(){
         if(tk!==P.token){clearInterval(timer);return;}
         var f=P.clipProgress(a[1].k);
         if(f>.30)showCard(1);
         if(f>.60)showCard(2);
       },60);
     }
   },function(){
     clearInterval(timer);wraps.forEach(function(w,j){showCard(j);});
     s.data.introDone=true;mark();
   });
 };
}});

/* ---------- S05 PaulMichael's Opening Perspective ---------- */
P.register('s05',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv persp-cv">'+
  '<div class="ambient" aria-hidden="true"></div>'+
  '<div class="persp-grid">'+
   '<figure class="persp-fig ci" data-k="'+a[0].k+'" aria-hidden="true">'+
     '<div class="frame goldframe" aria-hidden="true"></div>'+
     '<div class="photo"><img src="assets/img/paul_study.webp?v=9a93048063c9" alt="A sunlit study table with classic navy and cream hardcover books, an open journal, a gold fountain pen, and a brass compass">'+vidHTML('s05_study.mp4','paul_study.webp')+'</div>'+
     '<button type="button" class="reslink ci" data-k="'+a[3].k+'" aria-hidden="true">'+icon('play')+'<span>Open full welcome videos in Resources</span></button>'+
   '</figure>'+
   '<div class="persp-r">'+
     T('h1','sh left',a[0])+
     '<blockquote class="pquote ci" data-k="'+a[1].k+'" aria-hidden="true">'+esc(a[1].o)+'</blockquote>'+
     T('p','pbody',a[2])+
     T('p','pbody subtle',a[3])+
     '<div class="refl-box ci" data-k="'+a[4].k+'" aria-hidden="true">'+
       '<p class="refl-q">'+icon('tap','tap')+esc(a[4].o)+'</p>'+
       '<div class="refl-pills">'+d.goals.map(function(g,j){
         return '<button type="button" class="rpill" data-j="'+j+'" aria-disabled="true" aria-pressed="false"><span>'+esc(g.label)+'</span><span class="rbadge"></span></button>';
       }).join('')+'</div>'+
       '<div class="refl-fb" aria-live="polite">'+d.goals.map(function(g,j){
         return '<p class="rfb-line ci" data-k="'+g.fb.k+'" aria-hidden="true">'+esc(g.fb.o)+'</p>';
       }).join('')+'</div>'+
     '</div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var pills=$$('.rpill',el),resBtn=$('.reslink',el),syncV=wireVideo(el,function(){return $('.persp-fig',el).classList.contains('on');});
 resBtn.addEventListener('click',function(){if(P.openResources)P.openResources();});
 function mark(){
   pills.forEach(function(b,j){
     var sel=s.data.pick===j;
     b.classList.toggle('picked',sel);
     b.setAttribute('aria-pressed',sel?'true':'false');
     b.setAttribute('aria-disabled',(!s.data.introDone||P.busy)?'true':'false');
     $('.rbadge',b).innerHTML=sel?tickSVG():'';
   });
 }
 P.onBusy=mark;
 pills.forEach(function(b,j){
   b.addEventListener('click',function(){
     if(b.getAttribute('aria-disabled')==='true')return;
     s.data.pick=j;
     hide(el,d.goals.map(function(g){return g.fb.k;}));
     mark();
     var seg=[d.goals[j].fb];
     P.resetNext=function(){hide(el,[seg[0].k]);};
     P.run(seg,function(i,g){reveal(el,g.k);},function(){P.complete(d);});
   });
 });
 return function(){
   if(s.done){restore(el,a);s.data.introDone=true;if(s.data.pick!=null)reveal(el,d.goals[s.data.pick].fb.k);mark();syncV();return;}
   if(s.data.introDone){restore(el,a);mark();return;}
   P.resetNext=function(){hide(el,keys(a));};
   P.run(a,function(i,g){reveal(el,g.k);if(i===0)syncV();},function(){s.data.introDone=true;mark();syncV();if(pills[0])pills[0].focus({preventScroll:true});});
 };
}});

/* ---------- S06 Quick Check: Sovereignty & Consent (Drag-and-Drop / Click-to-Sort) ---------- */
P.register('s06',{render:function(el,s,d){
 var a=d.intro;
 if(s.data.idx==null)s.data.idx=0;
 if(!s.data.placed)s.data.placed={};
 el.innerHTML='<div class="cv sort-cv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="sort-stage">'+
   '<div class="sort-card-area">'+
     '<div class="sort-prog" id="s06prog"></div>'+
     '<button type="button" class="drag-card" draggable="true" aria-disabled="true"></button>'+
     '<div class="sort-fb" aria-live="polite"></div>'+
   '</div>'+
   '<div class="sort-zones">'+d.zones.map(function(z,zi){
     return '<button type="button" class="szone" data-z="'+z.id+'" aria-disabled="true" aria-label="Category '+(zi+1)+': '+esc(z.label)+'">'+
       '<span class="zhead"><span class="znum">'+(zi+1)+'</span><b>'+esc(z.label)+'</b></span>'+
       '<span class="zitems"></span>'+
     '</button>';
   }).join('')+'</div>'+
  '</div>'+
 '</div>';
 var card=$('.drag-card',el),prog=$('#s06prog',el),fb=$('.sort-fb',el),zones=$$('.szone',el);
 var selected=false;
 function renderStage(){
   var cur=d.items[s.data.idx];
   var total=d.items.length,doneCount=Object.keys(s.data.placed).length;
   prog.textContent=doneCount>=total?'All '+total+' statements sorted':'Statement '+(doneCount+1)+' of '+total;
   zones.forEach(function(z){
     var zid=z.getAttribute('data-z');
     var list=d.items.filter(function(it){return s.data.placed[it.id]===zid;});
     $('.zitems',z).innerHTML=list.map(function(it){return '<span class="zpill"><span class="ztk" aria-hidden="true">✓</span>'+esc(it.text)+'</span>';}).join('');
     z.setAttribute('aria-disabled',(!s.data.introDone||P.busy||!cur)?'true':'false');
   });
   if(cur){
     card.hidden=false;
     card.innerHTML='<img class="scard-img" src="'+imgSrc(cur.img)+'" alt="'+esc(cur.alt)+'"><span>'+esc(cur.text)+'</span>';
     card.classList.toggle('selected',selected);
     card.setAttribute('aria-disabled',(!s.data.introDone||P.busy)?'true':'false');
     card.setAttribute('aria-label','Statement: '+cur.text+'. Drag or select a category below.');
   }else{
     card.hidden=true;
   }
 }
 P.onBusy=renderStage;
 card.addEventListener('click',function(){
   if(card.getAttribute('aria-disabled')==='true')return;
   selected=!selected;renderStage();
   if(selected&&zones[0])zones[0].focus({preventScroll:true});
 });
 card.addEventListener('dragstart',function(e){
   if(card.getAttribute('aria-disabled')==='true'){e.preventDefault();return;}
   e.dataTransfer.setData('text/plain',d.items[s.data.idx].id);
   card.classList.add('dragging');
 });
 card.addEventListener('dragend',function(){card.classList.remove('dragging');});
 function attempt(zid){
   var cur=d.items[s.data.idx];
   if(!cur||!s.data.introDone||P.busy)return;
   selected=false;
   if(cur.zone===zid){
     s.data.placed[cur.id]=zid;s.data.idx++;
     fb.className='sort-fb ok on';fb.textContent=cur.ok.o;
     renderStage();
     var segs=[cur.ok];
     if(s.data.idx>=d.items.length)segs.push(d.done);
     P.run(segs,function(i,g){if(g.k===d.done.k){fb.textContent=d.done.o;}},function(){
       renderStage();
       if(s.data.idx>=d.items.length)P.complete(d);
       else card.focus({preventScroll:true});
     });
   }else{
     fb.className='sort-fb err on';fb.textContent=cur.no.o;
     card.animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(7px)'},{transform:'translateX(0)'}],{duration:280});
     P.run([cur.no],function(){},function(){renderStage();});
   }
 }
 zones.forEach(function(z){
   z.addEventListener('click',function(){if(z.getAttribute('aria-disabled')==='true')return;attempt(z.getAttribute('data-z'));});
   z.addEventListener('dragover',function(e){if(z.getAttribute('aria-disabled')==='true')return;e.preventDefault();z.classList.add('over');});
   z.addEventListener('dragleave',function(){z.classList.remove('over');});
   z.addEventListener('drop',function(e){e.preventDefault();z.classList.remove('over');attempt(z.getAttribute('data-z'));});
 });
 return function(){
   if(s.done){restore(el,a);d.items.forEach(function(it){s.data.placed[it.id]=it.zone;});s.data.idx=d.items.length;s.data.introDone=true;fb.className='sort-fb ok on';fb.textContent=d.done.o;renderStage();return;}
   if(s.data.introDone){restore(el,a);renderStage();return;}
   P.resetNext=function(){hide(el,keys(a));};
   P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;renderStage();card.focus({preventScroll:true});});
 };
}});

/* ---------- S07 Five-Part Masterclass Roadmap ---------- */
P.register('s07',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv road-cv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="road-track">'+
   '<div class="road-line" aria-hidden="true"><i class="road-fill"></i></div>'+
   '<div class="road-nodes">'+d.stops.map(function(st,j){
     return '<button type="button" class="rnode" data-j="'+j+'" aria-disabled="true" aria-label="Part '+st.num+': '+esc(st.title)+'">'+
       '<span class="rnum">'+st.num+'</span>'+
       '<span class="rttl">'+esc(st.title)+'</span>'+
       (st.here?'<span class="rhere">You are here</span>':'')+
       '<span class="rnbadge"></span>'+
     '</button>';
   }).join('')+'</div>'+
  '</div>'+
  '<div class="road-panel">'+d.stops.map(function(st,j){
    return '<div class="rdetail" data-j="'+j+'" hidden>'+
      '<figure class="rdphoto"><img src="'+imgSrc(st.img)+'" alt="'+esc(st.alt)+'"></figure>'+
      '<div class="rdtxt"><span class="rdnum">Part '+st.num+'</span>'+T('h2','rdttl',st.segs[0])+T('p','rdbody',st.segs[1])+'</div>'+
    '</div>';
  }).join('')+'</div>'+
 '</div>';
 var nodes=$$('.rnode',el),details=$$('.rdetail',el),fill=$('.road-fill',el);
 function showDetail(j){details.forEach(function(x,ix){x.hidden=(ix!==j);});}
 function mark(){
   var seenCount=0;
   nodes.forEach(function(b,j){
     var avail=s.data.introDone&&(j===0||!!s.heard[j-1]);
     var vis=!!s.heard[j];if(vis)seenCount++;
     b.classList.toggle('locked',!avail);
     b.classList.toggle('active',s.data.cur===j);
     b.classList.toggle('visited',vis);
     b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
     b.setAttribute('aria-label','Part '+d.stops[j].num+': '+d.stops[j].title+(vis?', completed':(avail?'':', locked')));
     $('.rnbadge',b).innerHTML=vis?tickSVG():(avail?'':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');
   });
   fill.style.width=(seenCount>0?((Math.min(seenCount,d.stops.length-1)/(d.stops.length-1))*100):0)+'%';
   if(s.data.cur!=null)showDetail(s.data.cur);
 }
 P.onBusy=mark;
 nodes.forEach(function(b,j){
   b.addEventListener('click',function(){
     if(b.getAttribute('aria-disabled')==='true')return;
     var first=!s.heard[j];s.vis[j]=1;s.data.cur=j;mark();
     var segs=d.stops[j].segs;
     if(!first)hide(el,keys(segs));
     P.resetNext=function(){hide(el,keys(segs));};
     P.run(segs,function(i,g){reveal(el,g.k);},function(){
       s.heard[j]=1;mark();
       if(d.stops.every(function(_,x){return s.heard[x];}))P.complete(d);
       else if(first&&nodes[j+1])nodes[j+1].focus({preventScroll:true});
     });
   });
 });
 return function(){
   if(s.done){restore(el,a);d.stops.forEach(function(st,j){s.vis[j]=1;s.heard[j]=1;restore(el,st.segs);});s.data.introDone=true;if(s.data.cur==null)s.data.cur=0;mark();return;}
   if(s.data.introDone){restore(el,a);mark();return;}
   P.resetNext=function(){hide(el,keys(a));};
   P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(nodes[0])nodes[0].focus({preventScroll:true});});
 };
}});

/* ---------- S08 & S11 Branching Scenarios (Dana & Omar) ---------- */
function registerScenario(id){
 P.register(id,{render:function(el,s,d){
  var a=d.intro,who=d.who==='omar'?'omar':'dana',name=who==='omar'?'Omar':'Dana';
  var altThink=who==='omar'?'Omar looking thoughtfully at his weekly planner and laptop on a sunlit wooden desk':'Dana looking thoughtfully at her phone beside a notebook on a wooden desk';
  var altHappy=who==='omar'?'Omar smiling warmly as he writes his study plan in his open notebook':'Dana smiling confidently as she reads the course on her phone';
  el.innerHTML='<div class="cv scen-cv">'+
   '<div class="ambient" aria-hidden="true"></div>'+
   '<div class="scen-grid">'+
    '<div class="scen-l">'+
      '<figure class="scen-photo ci" data-k="'+a[0].k+'" aria-hidden="true">'+
        '<div class="frame goldframe" aria-hidden="true"></div>'+
        '<div class="photo"><img class="p-think" src="assets/img/'+who+'_think.webp" alt="'+altThink+'">'+vidHTML((who==='omar'?'s11_omar.mp4':'s08_dana.mp4'),who+'_think.webp')+'<img class="p-happy" src="assets/img/'+who+'_happy.webp" alt="'+altHappy+'"></div>'+
      '</figure>'+
      '<div class="speech ci" data-k="'+a[1].k+'" aria-hidden="true">'+
        '<span class="sp-name">'+name+'</span>'+
        '<p>'+esc(a[1].o)+' <span class="ci inline-ci" data-k="'+a[2].k+'" aria-hidden="true">'+esc(a[2].o)+'</span></p>'+
      '</div>'+
    '</div>'+
    '<div class="scen-r">'+
      T('h1','sh left',a[0])+
      '<p class="si left ci" data-k="'+a[3].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[3].o)+'</p>'+
      '<div class="scen-opts">'+d.options.map(function(o,j){
        return '<button type="button" class="sopt" data-j="'+j+'" aria-disabled="true">'+
          '<span class="slet">'+String.fromCharCode(65+j)+'</span>'+
          '<span class="stxt">'+esc(o.opt.o)+'</span>'+
          '<span class="sbadge"></span>'+
        '</button>';
      }).join('')+'</div>'+
      '<div class="scen-fb" hidden aria-live="polite"></div>'+
    '</div>'+
   '</div>'+
  '</div>';
  var photo=$('.scen-photo',el),optsBox=$('.scen-opts',el),opts=$$('.sopt',el),fbBox=$('.scen-fb',el),syncV=wireVideo(el,function(){return photo.classList.contains('on')&&!photo.classList.contains('happy');});
  function showOptions(){optsBox.classList.add('on');}
  function mark(){
    var solved=!!s.data.solved;
    photo.classList.toggle('happy',solved);syncV();
    opts.forEach(function(b,j){
      var picked=s.data.pick===j;
      b.classList.toggle('picked',picked);
      b.classList.toggle('good',picked&&d.options[j].good);
      b.classList.toggle('bad',picked&&!d.options[j].good);
      b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||solved)?'true':'false');
      $('.sbadge',b).innerHTML=(picked&&d.options[j].good)?tickSVG():'';
    });
  }
  P.onBusy=mark;
  opts.forEach(function(b,j){
    b.addEventListener('click',function(){
      if(b.getAttribute('aria-disabled')==='true')return;
      var o=d.options[j];s.data.pick=j;
      if(o.good)s.data.solved=true;
      mark();
      fbBox.hidden=false;
      fbBox.className='scen-fb '+(o.good?'good':'bad');
      fbBox.innerHTML=o.fb.map(function(g,ix){return '<p class="ci'+(ix===0?' fbh':'')+'" data-k="'+g.k+'" aria-hidden="true">'+esc(g.o)+'</p>';}).join('')+
        (!o.good?'<button type="button" class="retry-inline" hidden>'+esc(d.retry.o)+'</button>':'');
      var rbtn=$('.retry-inline',fbBox);
      if(rbtn)rbtn.addEventListener('click',function(){fbBox.hidden=true;s.data.pick=null;mark();opts[0].focus({preventScroll:true});});
      var segs=o.fb.slice();if(!o.good)segs.push(d.retry);
      P.resetNext=function(){hide(el,keys(segs));};
      P.run(segs,function(i,g){reveal(el,g.k);if(g.k===d.retry.k&&rbtn)rbtn.hidden=false;},function(){
        mark();
        if(o.good)P.complete(d);
        else if(rbtn){rbtn.hidden=false;rbtn.focus({preventScroll:true});}
      });
    });
  });
  return function(){
    if(s.done){
      restore(el,a);showOptions();s.data.introDone=true;s.data.solved=true;
      var gi=d.options.findIndex(function(o){return o.good;});s.data.pick=gi;
      var o=d.options[gi];fbBox.hidden=false;fbBox.className='scen-fb good';
      fbBox.innerHTML=o.fb.map(function(g,ix){return '<p class="ci on'+(ix===0?' fbh':'')+'" data-k="'+g.k+'" aria-hidden="false">'+esc(g.o)+'</p>';}).join('');
      mark();return;
    }
    if(s.data.introDone){restore(el,a);showOptions();mark();return;}
    P.resetNext=function(){hide(el,keys(a));optsBox.classList.remove('on');};
    P.run(a,function(i,g){reveal(el,g.k);if(i===0)syncV();},function(){s.data.introDone=true;showOptions();mark();if(opts[0])opts[0].focus({preventScroll:true});});
  };
 }});
}
registerScenario('s08');
registerScenario('s11');

/* ---------- S09 Masterclass Study Toolkit (Interactive Hotspot Board) ---------- */
P.register('s09',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv tool-cv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="tool-grid">'+
   '<div class="desk-board photo-desk" role="region" aria-label="Photographic study desk with five interactive toolkit objects">'+
     '<img class="desk-photo" src="assets/img/s09_desk.webp?v=9a93048063c9" alt="Overhead photograph of a sunlit oak study desk with a laptop, flashcards, quiz checklist, tablet playing a class recording with headphones, and a smartphone on a brass stand">'+
     d.spots.map(function(sp,j){
       return '<button type="button" class="hspot" data-j="'+j+'" style="left:'+sp.x+'%;top:'+sp.y+'%" aria-disabled="true" aria-label="Hotspot '+sp.num+': '+esc(sp.title)+'">'+
         '<span class="hpulse" aria-hidden="true"></span>'+
         '<span class="hpin">'+icon(sp.icon)+'</span>'+
         '<span class="hlbl"><b>'+sp.num+'.</b> '+esc(sp.title)+'</span>'+
         '<span class="hbadge"></span>'+
       '</button>';
     }).join('')+
   '</div>'+
   '<div class="tool-panel">'+
     '<div class="tool-empty">Select Hotspot 1 on the board to begin.</div>'+
     d.spots.map(function(sp,j){
       return '<div class="tdetail" data-j="'+j+'" hidden>'+
         '<span class="tdic">'+icon(sp.icon)+'</span>'+
         T('h2','tdttl',sp.segs[0])+
         T('p','tdbody',sp.segs[1])+
       '</div>';
     }).join('')+
   '</div>'+
  '</div>'+
 '</div>';
 var spots=$$('.hspot',el),details=$$('.tdetail',el),empty=$('.tool-empty',el);
 function mark(){
   spots.forEach(function(b,j){
     var avail=s.data.introDone&&(j===0||!!s.heard[j-1]);
     var vis=!!s.heard[j];
     b.classList.toggle('locked',!avail);
     b.classList.toggle('ready',avail&&!vis);
     b.classList.toggle('active',s.data.cur===j);
     b.classList.toggle('visited',vis);
     b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
     b.setAttribute('aria-label','Hotspot '+d.spots[j].num+': '+d.spots[j].title+(vis?', completed':(avail?'':', locked')));
     $('.hbadge',b).innerHTML=vis?tickSVG():(avail?'':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');
   });
   if(s.data.cur!=null){empty.hidden=true;details.forEach(function(x,ix){x.hidden=(ix!==s.data.cur);});}
 }
 P.onBusy=mark;
 spots.forEach(function(b,j){
   b.addEventListener('click',function(){
     if(b.getAttribute('aria-disabled')==='true')return;
     var first=!s.heard[j];s.vis[j]=1;s.data.cur=j;mark();
     var segs=d.spots[j].segs;
     if(!first)hide(el,keys(segs));
     P.resetNext=function(){hide(el,keys(segs));};
     P.run(segs,function(i,g){reveal(el,g.k);},function(){
       s.heard[j]=1;mark();
       if(d.spots.every(function(_,x){return s.heard[x];}))P.complete(d);
       else if(first&&spots[j+1])spots[j+1].focus({preventScroll:true});
     });
   });
 });
 return function(){
   if(s.done){restore(el,a);d.spots.forEach(function(sp,j){s.vis[j]=1;s.heard[j]=1;restore(el,sp.segs);});s.data.introDone=true;if(s.data.cur==null)s.data.cur=0;mark();return;}
   if(s.data.introDone){restore(el,a);mark();return;}
   P.resetNext=function(){hide(el,keys(a));};
   P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(spots[0])spots[0].focus({preventScroll:true});});
 };
}});

/* ---------- S10 The Watch, Try, and Do Method ---------- */
P.register('s10',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv cycle-cv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="cycle-grid">'+
   '<div class="cycle-steps">'+d.steps.map(function(st,j){
     return '<button type="button" class="cstep" data-j="'+j+'" aria-disabled="true" aria-label="Step '+st.num+': '+esc(st.title)+'">'+
       '<span class="csnum">0'+st.num+'</span>'+
       '<span class="csic">'+icon(st.icon)+'</span>'+
       '<span class="csttl">'+esc(st.title)+'</span>'+
       '<span class="csbadge"></span>'+
     '</button>';
   }).join('')+'</div>'+
   '<div class="cycle-right">'+
     '<div class="cycle-panel">'+
       '<div class="cycle-empty">Select Step 1 (Watch) to explore the routine.</div>'+
       d.steps.map(function(st,j){
         return '<div class="cdetail with-photo" data-j="'+j+'" hidden>'+
           '<figure class="cdphoto"><img src="'+imgSrc(st.img)+'" alt="'+esc(st.alt)+'"></figure>'+
           '<div class="cdtxt"><span class="cdstep">Step '+st.num+' of 3</span>'+
           T('h2','cdttl',st.segs[0])+
           T('p','cdbody',st.segs[1])+'</div>'+
         '</div>';
       }).join('')+
     '</div>'+
     '<div class="pdf-card ci" data-k="'+d.pdf.k+'" aria-hidden="true">'+
       '<span class="pdf-ic">'+icon('dl')+'</span>'+
       '<div><b>My Sovereignty 101 Study Plan</b><p>'+esc(d.pdf.o)+'</p></div>'+
       '<a class="pdf-btn" href="assets/docs/My_Sovereignty_101_Study_Plan.pdf?v=9a93048063c9" download="My_Sovereignty_101_Study_Plan.pdf">Download PDF</a>'+
     '</div>'+
   '</div>'+
  '</div>'+
 '</div>';
 var btns=$$('.cstep',el),details=$$('.cdetail',el),empty=$('.cycle-empty',el);
 function mark(){
   btns.forEach(function(b,j){
     var avail=s.data.introDone&&(j===0||!!s.heard[j-1]);
     var vis=!!s.heard[j];
     b.classList.toggle('locked',!avail);
     b.classList.toggle('active',s.data.cur===j);
     b.classList.toggle('visited',vis);
     b.setAttribute('aria-disabled',(!avail||P.busy)?'true':'false');
     b.setAttribute('aria-label','Step '+d.steps[j].num+': '+d.steps[j].title+(vis?', completed':(avail?'':', locked')));
     $('.csbadge',b).innerHTML=vis?tickSVG():(avail?'':'<span class="lki" aria-hidden="true">'+icon('lock')+'</span>');
   });
   if(s.data.cur!=null){empty.hidden=true;details.forEach(function(x,ix){x.hidden=(ix!==s.data.cur);});}
 }
 P.onBusy=mark;
 btns.forEach(function(b,j){
   b.addEventListener('click',function(){
     if(b.getAttribute('aria-disabled')==='true')return;
     var first=!s.heard[j];s.vis[j]=1;s.data.cur=j;mark();
     var segs=d.steps[j].segs;
     if(!first)hide(el,keys(segs));
     P.resetNext=function(){hide(el,keys(segs));};
     P.run(segs,function(i,g){reveal(el,g.k);},function(){
       s.heard[j]=1;mark();
       if(d.steps.every(function(_,x){return s.heard[x];})&&!s.data.pdfDone){
         s.data.pdfDone=true;
         P.run([d.pdf],function(i,g){reveal(el,g.k);},function(){P.complete(d);});
       }else if(first&&btns[j+1])btns[j+1].focus({preventScroll:true});
     });
   });
 });
 return function(){
   if(s.done){restore(el,a);d.steps.forEach(function(st,j){s.vis[j]=1;s.heard[j]=1;restore(el,st.segs);});reveal(el,d.pdf.k);s.data.introDone=true;s.data.pdfDone=true;if(s.data.cur==null)s.data.cur=2;mark();return;}
   if(s.data.introDone){restore(el,a);mark();return;}
   P.resetNext=function(){hide(el,keys(a));};
   P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;mark();if(btns[0])btns[0].focus({preventScroll:true});});
 };
}});

/* ---------- S12 Practice: Match the Tool to the Need ---------- */
P.register('s12',{render:function(el,s,d){
 var a=d.intro;
 if(!s.data.matched)s.data.matched={};
 // Fixed shuffled display order for tools so it isn't trivially row-by-row
 var toolOrder=[2,0,3,1];
 el.innerHTML='<div class="cv match-cv">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="slhead compact">'+T('h1','sh',a[0])+'<p class="si ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap','tap')+esc(a[1].o)+'</p></div>'+
  '<div class="match-grid">'+
   '<div class="mcol"><div class="mcol-h">Learner Need</div>'+d.pairs.map(function(p,j){
     return '<button type="button" class="mneed" data-id="'+p.id+'" draggable="true" aria-disabled="true"><span>'+esc(p.need)+'</span><span class="mbadge"></span></button>';
   }).join('')+'</div>'+
   '<div class="mcol"><div class="mcol-h">Creditor Academy Tool</div>'+toolOrder.map(function(idx){
     var p=d.pairs[idx];
     return '<button type="button" class="mtool with-thumb" data-id="'+p.id+'" aria-disabled="true"><img class="mthumb" src="'+imgSrc(p.img)+'" alt="'+esc(p.alt)+'"><span class="mtool-txt"><b>'+esc(p.tool)+'</b><span class="mhit"></span></span></button>';
   }).join('')+'</div>'+
  '</div>'+
  '<div class="match-fb" aria-live="polite"></div>'+
 '</div>';
 var needs=$$('.mneed',el),tools=$$('.mtool',el),fb=$('.match-fb',el),selNeed=null;
 function render(){
   needs.forEach(function(b){
     var id=b.getAttribute('data-id'),done=!!s.data.matched[id];
     b.classList.toggle('done',done);
     b.classList.toggle('sel',selNeed===id);
     b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||done)?'true':'false');
     $('.mbadge',b).innerHTML=done?tickSVG():'';
   });
   tools.forEach(function(b){
     var id=b.getAttribute('data-id'),done=!!s.data.matched[id];
     var pair=d.pairs.find(function(x){return x.id===id;});
     b.classList.toggle('done',done);
     b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||done)?'true':'false');
     $('.mhit',b).innerHTML=done?('<span class="ztk" aria-hidden="true">✓</span> '+esc(pair.need)):'Drop or select to match';
   });
 }
 P.onBusy=render;
 function tryPair(nid,tid){
   if(!nid||!tid||!s.data.introDone||P.busy||s.data.matched[nid]||s.data.matched[tid])return;
   var p=d.pairs.find(function(x){return x.id===nid;});
   selNeed=null;
   if(nid===tid){
     s.data.matched[nid]=true;
     fb.className='match-fb ok on';fb.textContent=p.ok.o;
     render();
     var all=d.pairs.every(function(x){return s.data.matched[x.id];});
     var segs=[p.ok];if(all)segs.push(d.done);
     P.run(segs,function(i,g){if(g.k===d.done.k)fb.textContent=d.done.o;},function(){
       render();
       if(all)P.complete(d);
     });
   }else{
     fb.className='match-fb err on';fb.textContent=p.no.o;
     render();
     P.run([p.no],function(){},function(){render();});
   }
 }
 needs.forEach(function(b){
   b.addEventListener('click',function(){
     if(b.getAttribute('aria-disabled')==='true')return;
     var id=b.getAttribute('data-id');selNeed=(selNeed===id?null:id);render();
   });
   b.addEventListener('dragstart',function(e){
     if(b.getAttribute('aria-disabled')==='true'){e.preventDefault();return;}
     selNeed=b.getAttribute('data-id');e.dataTransfer.setData('text/plain',selNeed);
   });
 });
 tools.forEach(function(b){
   b.addEventListener('click',function(){
     if(b.getAttribute('aria-disabled')==='true'||!selNeed)return;
     tryPair(selNeed,b.getAttribute('data-id'));
   });
   b.addEventListener('dragover',function(e){if(b.getAttribute('aria-disabled')==='true')return;e.preventDefault();b.classList.add('over');});
   b.addEventListener('dragleave',function(){b.classList.remove('over');});
   b.addEventListener('drop',function(e){e.preventDefault();b.classList.remove('over');tryPair(e.dataTransfer.getData('text/plain')||selNeed,b.getAttribute('data-id'));});
 });
 return function(){
   if(s.done){restore(el,a);d.pairs.forEach(function(p){s.data.matched[p.id]=true;});s.data.introDone=true;fb.className='match-fb ok on';fb.textContent=d.done.o;render();return;}
   if(s.data.introDone){restore(el,a);render();return;}
   P.resetNext=function(){hide(el,keys(a));};
   P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;render();if(needs[0])needs[0].focus({preventScroll:true});});
 };
}});

/* ---------- S13–S17 Final Knowledge Check (5 Graded MCQs) ---------- */
['s13','s14','s15','s16','s17'].forEach(function(qid){
 P.register(qid,{render:function(el,s,d){
  var a=d.intro;
  el.innerHTML='<div class="cv quiz-cv with-photo">'+
   '<div class="ambient ambient-c" aria-hidden="true"></div>'+
   '<div class="qmeta ci" data-k="'+a[0].k+'" aria-hidden="true"><span class="qpill">Question '+d.qnum+' of 5</span><span class="qobj">'+esc(d.obj)+'</span><span class="qpass">80% to pass</span></div>'+
   '<div class="qgrid">'+
     '<figure class="qphoto ci" data-k="'+a[1].k+'" aria-hidden="true"><img src="'+imgSrc(d.img)+'" alt="'+esc(d.alt)+'"></figure>'+
     '<div class="qmain">'+
       T('h1','qstem',a[1])+
       '<div class="qopts" role="radiogroup" aria-label="Answer choices">'+d.opts.map(function(o,j){
         return '<button type="button" class="qopt" role="radio" aria-checked="false" data-j="'+j+'" aria-disabled="true">'+
           '<span class="qlet">'+String.fromCharCode(65+j)+'</span>'+
           '<span class="qtxt">'+esc(o.t)+'</span>'+
           '<span class="qmark"></span>'+
         '</button>';
       }).join('')+'</div>'+
       '<div class="qfoot">'+
         '<button type="button" class="qsub" aria-disabled="true">Submit Answer</button>'+
         '<div class="qfb" hidden aria-live="polite"></div>'+
       '</div>'+
     '</div>'+
   '</div>'+
  '</div>';
  var optsBox=$('.qopts',el),opts=$$('.qopt',el),sub=$('.qsub',el),fb=$('.qfb',el);
  function showOpts(){optsBox.classList.add('on');}
  function mark(){
    var submitted=s.data.submitted;
    opts.forEach(function(b,j){
      var picked=s.data.pick===j;
      b.setAttribute('aria-checked',picked?'true':'false');
      b.classList.toggle('picked',picked);
      b.classList.toggle('correct',submitted&&d.opts[j].ok);
      b.classList.toggle('wrong',submitted&&picked&&!d.opts[j].ok);
      b.setAttribute('aria-disabled',(!s.data.introDone||P.busy||submitted)?'true':'false');
      $('.qmark',b).innerHTML=(submitted&&d.opts[j].ok)?tickSVG():'';
    });
    sub.hidden=!!submitted;
    sub.setAttribute('aria-disabled',(!s.data.introDone||P.busy||submitted||s.data.pick==null)?'true':'false');
  }
  P.onBusy=mark;
  opts.forEach(function(b,j){
    b.addEventListener('click',function(){
      if(b.getAttribute('aria-disabled')==='true')return;
      s.data.pick=j;mark();
    });
  });
  sub.addEventListener('click',function(){
    if(sub.getAttribute('aria-disabled')==='true')return;
    var ok=!!d.opts[s.data.pick].ok;
    s.data.submitted=true;s.data.ok=ok;
    P.quiz[d.id]=ok;
    mark();
    var seg=ok?d.fb_ok:d.fb_no;
    fb.hidden=false;
    fb.className='qfb '+(ok?'ok':'no');
    fb.innerHTML='<p class="ci" data-k="'+seg.k+'" aria-hidden="true">'+esc(seg.o)+'</p>';
    P.resetNext=function(){hide(el,[seg.k]);};
    P.run([seg],function(i,g){reveal(el,g.k);},function(){P.complete(d);});
  });
  return function(){
    if(s.done){
      restore(el,a);showOpts();s.data.introDone=true;s.data.submitted=true;
      var ok=!!s.data.ok,seg=ok?d.fb_ok:d.fb_no;
      fb.hidden=false;fb.className='qfb '+(ok?'ok':'no');
      fb.innerHTML='<p class="ci on" data-k="'+seg.k+'" aria-hidden="false">'+esc(seg.o)+'</p>';
      mark();return;
    }
    if(s.data.submitted){
      restore(el,a);showOpts();mark();
      var savedSeg=s.data.ok?d.fb_ok:d.fb_no;
      fb.hidden=false;fb.className='qfb '+(s.data.ok?'ok':'no');
      fb.innerHTML='<p class="ci" data-k="'+savedSeg.k+'" aria-hidden="true">'+esc(savedSeg.o)+'</p>';
      P.quiz[d.id]=!!s.data.ok;
      P.resetNext=function(){hide(el,[savedSeg.k]);};
      P.run([savedSeg],function(i,g){reveal(el,g.k);},function(){P.complete(d);});
      return;
    }
    if(s.data.introDone){restore(el,a);showOpts();mark();return;}
    P.resetNext=function(){hide(el,keys(a));optsBox.classList.remove('on');};
    P.run(a,function(i,g){reveal(el,g.k);},function(){s.data.introDone=true;showOpts();mark();if(opts[0])opts[0].focus({preventScroll:true});});
  };
 }});
});

/* ---------- S18 Results, Summary & Next Steps ---------- */
P.register('s18',{render:function(el,s,d){
 var qids=['s13','s14','s15','s16','s17'];
 var right=qids.filter(function(k){return P.quiz[k]===true;}).length;
 var pct=Math.round((right/5)*100);
 var passed=pct>=80;
 var seq=passed?d.pass:d.fail;
 var circ=2*Math.PI*54,dash=Math.round(circ*(1-pct/100));
 el.innerHTML='<div class="cv res-cv '+(passed?'passed':'failed')+'">'+
  '<div class="ambient ambient-c" aria-hidden="true"></div>'+
  '<div class="res-grid">'+
   '<div class="res-card">'+
     '<div class="ring-wrap" aria-label="Score '+pct+' percent, '+right+' of 5 correct">'+
       '<svg viewBox="0 0 128 128" aria-hidden="true"><circle class="rbg" cx="64" cy="64" r="54"/><circle class="rfg" cx="64" cy="64" r="54" stroke-dasharray="'+Math.round(circ)+'" stroke-dashoffset="'+dash+'"/></svg>'+
       '<div class="ring-txt"><b>'+pct+'%</b><span>'+right+' of 5</span></div>'+
     '</div>'+
     '<div class="res-badge">'+(passed?'Passed · 80% required':'Not yet passed · 80% required')+'</div>'+
     '<div class="res-actions">'+
       '<button type="button" class="retry-qbtn">Retry Knowledge Check</button>'+
     '</div>'+
   '</div>'+
   '<div class="res-main">'+
     T('h1','sh left',seq[0])+
     T('p','res-p',seq[1])+
     T('p','res-p subtle',seq[2])+
     (passed?(
       '<div class="duo-mini ci" data-k="'+seq[1].k+'" aria-hidden="true">'+
         '<figure><img src="assets/img/dana_happy.webp?v=9a93048063c9" alt="Dana smiling with her phone and notebook"><figcaption>Dana is exploring Law and Consent.</figcaption></figure>'+
         '<figure><img src="assets/img/omar_happy.webp?v=9a93048063c9" alt="Omar smiling with his weekly study planner"><figcaption>Omar has his Sunday study hour ready.</figcaption></figure>'+
       '</div>'+
       '<div class="conf-box ci" data-k="'+seq[2].k+'" aria-hidden="true">'+
         '<span class="conf-lbl">How confident do you feel starting Module 2?</span>'+
         '<div class="conf-row">'+
           ['Ready to start','Curious to explore','Want to review'].map(function(c,j){
             return '<button type="button" class="cpill" data-j="'+j+'" aria-pressed="false">'+esc(c)+'</button>';
           }).join('')+
         '</div>'+
         '<p class="conf-fb ci" data-k="'+d.conf.k+'" aria-hidden="true">'+esc(d.conf.o)+'</p>'+
       '</div>'
     ):'')+
   '</div>'+
  '</div>'+
 '</div>';
 var rbtn=$('.retry-qbtn',el),cpills=$$('.cpill',el);
 rbtn.addEventListener('click',function(){P.resetQuiz();});
 cpills.forEach(function(b,j){
   b.addEventListener('click',function(){
     if(P.busy)return;
     s.data.conf=j;
     cpills.forEach(function(x,ix){x.classList.toggle('picked',ix===j);x.setAttribute('aria-pressed',ix===j?'true':'false');});
     P.run([d.conf],function(i,g){reveal(el,g.k);});
   });
 });
 P.result={pct:pct,passed:passed};P.SC.score(pct);P.SC.pass(passed);P.SC.save();
 return function(){
   if(s.done){restore(el,seq);if(s.data.conf!=null)reveal(el,d.conf.k);return;}
   P.resetNext=function(){hide(el,keys(seq));};
   P.run(seq,function(i,g){reveal(el,g.k);},function(){
     s.done=true;P.maxUnlocked=Math.max(P.maxUnlocked,P.i);P.navUI();P.SC.save();
   });
 };
}});

P.syncSeek=function(list,i,visible){
 var root=$$('#slide > .sl').filter(function(x){return !x.inert;}).pop();
 if(!root)return;
 list.forEach(function(g,j){
   var on=j<i||(j===i&&visible);
   $$('[data-k]',root).forEach(function(x){
     if(x.getAttribute('data-k')===g.k){x.classList.toggle('on',on);x.setAttribute('aria-hidden',on?'false':'true');}
   });
   if(g.k==='s01_1'){var wr=$('.wr',root);if(wr)wr.classList.toggle('on',on);}
   if(g.k==='s04_2'){
     $$('.cardwrap',root).forEach(function(w,idx){
       if(!P.st(P.i).data.introDone)w.classList.toggle('on',on&&idx===0);
     });
   }
 });
 if(list.some(function(g){return g.k==='s04_2';})&&root.classList.contains('s-cards')){
   var existing=root._seekTimer;clearInterval(existing);
   root._seekTimer=setInterval(function(){
     if(!root.isConnected||root.inert||P.st(3).data.introDone){clearInterval(root._seekTimer);return;}
     var f=P.clipProgress('s04_2');
     $$('.cardwrap',root).forEach(function(w,idx){if((idx===1&&f>.30)||(idx===2&&f>.60))w.classList.add('on');});
   },60);
 }
 if(root.gvSync)root.gvSync();
};

P.start();
})();
