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
 plus:'<path d="M12 5v14M5 12h14"/>'
};
function icon(n,c){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+(IC[n]||'')+'</svg>';}
function reveal(root,k){$$('[data-k]',root).forEach(function(x){if(x.getAttribute('data-k')===k){x.classList.add('on');x.setAttribute('aria-hidden','false');}});}
function hide(root,keys){$$('[data-k]',root).forEach(function(x){if(!keys||keys.indexOf(x.getAttribute('data-k'))!==-1){x.classList.remove('on');x.setAttribute('aria-hidden','true');}});$$('.parent-reveal',root).forEach(function(x){if(x.syncParent)x.syncParent();});}
function T(tag,cls,g){var text=cls==='ct'?g.o.replace(/\.$/,''):g.o;return '<'+tag+' class="'+cls+' ci" data-k="'+g.k+'" aria-hidden="true">'+esc(text)+'</'+tag+'>';}
function keys(list){return list.map(function(g){return g.k;});}
function restore(el,list){list.forEach(function(g){reveal(el,g.k);});}

/* ---------- S01 Welcome ---------- */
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
  '<figure class="wr"><div class="frame goldframe" aria-hidden="true"></div><div class="frame thinframe" aria-hidden="true"></div><div class="photo"><img src="assets/img/welcome_desk.webp?v=834a44bd7715" alt="An open notebook with handwritten notes and a fountain pen on a sunlit wooden desk, beside a cup of tea and a closed navy notebook"><span class="sheen" aria-hidden="true"></span></div></figure>'+
 '</div>';
 var wr=$('.wr',el),btn=$('.startbtn',el),row=$('.startrow',el);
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
     s.done=true;s.finishing=false;P.maxUnlocked=Math.max(P.maxUnlocked,1);
     P.navUI();P.SC.save();setButton(true);
     var active=document.activeElement;
     if(!active||active===document.body||active.id==='slide')btn.focus({preventScroll:true});
   });
 }
 function play(){
   P.resetNext=function(){hide(el);wr.classList.remove('on');setButton(false);};
   if(s.done)setButton(false);
   P.run(a,function(i,g){reveal(el,g.k);if(i===0)wr.classList.add('on');},closing);
 }
 return play;
}});

/* ---------- S04 Sovereignty and Consent: 3D flip cards ---------- */
P.register('s04',{render:function(el,s,d){
 var a=d.intro;
 el.innerHTML='<div class="cv cards"><div class="ambient" aria-hidden="true"></div>'+
  '<div class="hd">'+T('h2','h2',a[0])+
   '<p class="ins ci" data-k="'+a[1].k+'" aria-hidden="true">'+icon('tap')+'<span>'+esc(a[1].o)+'</span></p></div>'+
  '<div class="crow" role="group" aria-label="Concept cards">'+d.cards.map(function(c,j){
    var v=c.vo;
    return '<div class="cardwrap ci" data-card="'+j+'"><span class="layer l2" aria-hidden="true"></span><span class="layer l1" aria-hidden="true"></span>'+
     '<button class="ccard" data-j="'+j+'" aria-disabled="true"><span class="flip">'+
      '<span class="face front"><span class="rings" aria-hidden="true"><i></i><i></i><i></i></span><span class="medallion">'+icon(c.icon)+'</span><span class="frontaction" aria-hidden="true"></span><span class="cardshine" aria-hidden="true"></span></span>'+
      '<span class="face backface"><span class="backicon">'+icon(c.icon)+'</span>'+
       T('span','ct',v[0])+'<span class="backrule" aria-hidden="true"></span>'+
       '<span class="cbody">'+T('span','cline',v[1])+T('span','cline',v[2])+'</span><span class="cardshine" aria-hidden="true"></span></span>'+
     '</span><span class="cbadge" aria-hidden="true"></span></button></div>';}).join('')+'</div>'+
 '</div>';
 var wraps=$$('.cardwrap',el),btns=$$('.ccard',el);
 var timer=null;
 function nextIdx(){for(var x=0;x<btns.length;x++)if(!s.heard[x])return x;return -1;}
 function isActive(j){return s.data.active===j;}
 function mark(){
   var nx=nextIdx();
   btns.forEach(function(b,j){
     var v=!!s.heard[j], active=isActive(j), busy=s.data.active!=null;
     var available=s.data.introDone&&!busy&&(v||j===nx);
     var locked=!v&&j!==nx;
     b.classList.toggle('visited',v);
     b.classList.toggle('flipped',v||active);
     b.classList.toggle('locked',locked);
     b.classList.toggle('next',!!s.data.introDone&&!busy&&j===nx&&!v);
     b.classList.toggle('active',active);
     b.setAttribute('aria-disabled',available?'false':'true');
     var spoken=$$('[data-k].on',b).map(function(x){return x.textContent;}).join(' ');
b.setAttribute('aria-label','Card '+(j+1)+(v?', visited. '+spoken+' Replay card.':active?', playing. '+spoken:locked?', locked.':', available. Select to reveal.'));
     var badge=b.querySelector('.cbadge');
     var mode=v?'visited':locked?'locked':active?'active':'next';
     if(badge.getAttribute('data-mode')!==mode){
       badge.setAttribute('data-mode',mode);
       badge.innerHTML=v?'<span class="tick"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18"/><path d="M12 20.5l5.5 5.5L28.5 15"/></svg></span>':locked?'<span class="lki">'+icon('lock')+'</span>':'';
     }
     b.querySelector('.frontaction').innerHTML=locked?icon('lock'):icon('plus');
   });
 }
 function showCard(j){wraps[j].classList.add('on');}
 function open(j){
   var b=btns[j];
   if(b.getAttribute('aria-disabled')==='true')return;
   s.data.active=j;s.data.current=j;
   var v=d.cards[j].vo;
   hides(j);
   mark();
   // Flip immediately as user feedback, while text still waits for its narration.
   function hides(){hide(b,keys(v));}
   function play(){
     s.data.active=j;mark();
     P.resetNext=function(){hide(b,keys(v));};
     P.run(v,function(i,g){reveal(b,g.k);},function(){
       s.heard[j]=true;s.vis[j]=true;s.data.active=null;mark();
       if(nextIdx()===-1&&!s.done){el.classList.add('all-complete');P.complete(d,false);}
     });
   }
   play();
 }
 btns.forEach(function(b,j){
   b.addEventListener('click',function(){open(j);});
   b.addEventListener('pointermove',function(e){
     if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
     var r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
     b.style.setProperty('--mx',(x*100)+'%');b.style.setProperty('--my',(y*100)+'%');
   });
 });

 // A card interrupted by leaving the screen can be opened again on return.
 s.data.active=null;
 if(s.heard && Object.keys(s.heard).length){d.cards.forEach(function(c,j){if(s.heard[j])restore(btns[j],c.vo);});}
 mark();

 return function(){
   if(s.done||s.data.introDone&&nextIdx()===-1){
     restore(el,a);wraps.forEach(function(w,j){showCard(j);});s.data.introDone=true;mark();
     if(!s.done)P.complete(d,false);
     return;
   }
   if(s.data.introDone){
     restore(el,a);wraps.forEach(function(w,j){showCard(j);});mark();return;
   }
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
     clearInterval(timer);
     wraps.forEach(function(w,j){showCard(j);});
     s.data.introDone=true;mark();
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
   if(g.k==='end')root.classList.toggle('revealed',on);
   if(g.k==='s04_2'){
     $$('.cardwrap',root).forEach(function(w,idx){
       if(!stSlider().data.introDone)w.classList.toggle('on',on&&idx===0);
     });
   }
 });
 function stSlider(){return P.st(P.i);}
 // S04 intro interval must be recreated if seeking forward into its instruction.
 if(list.some(function(g){return g.k==='s04_2';})&&root.classList.contains('s-cards')){
   var existing=root._seekTimer;clearInterval(existing);
   root._seekTimer=setInterval(function(){
     if(!root.isConnected||root.inert||P.st(1).data.introDone){clearInterval(root._seekTimer);return;}
     var f=P.clipProgress('s04_2');
     $$('.cardwrap',root).forEach(function(w,idx){if((idx===1&&f>.30)||(idx===2&&f>.60))w.classList.add('on');});
   },60);
 }
};

P.start();
})();
