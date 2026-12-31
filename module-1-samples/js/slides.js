(function(){
'use strict';
var P=window.P,C=P.C;
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
var esc=P.esc;
var IC={
 crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-1.8 10H4.8z"/><path d="M5 21h14"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z"/><path d="M9 8h7M9 11.5h5"/>',
 tap:'<path d="M9 11V5.5a1.8 1.8 0 0 1 3.6 0V11"/><path d="M12.6 10.5a1.6 1.6 0 0 1 3.2 0V12"/><path d="M15.8 11.5a1.6 1.6 0 0 1 3.2 0v4.2A5.3 5.3 0 0 1 13.7 21h-.9a5 5 0 0 1-4-2l-3-4a1.7 1.7 0 0 1 2.6-2.1L9 13.6"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>'
};
function icon(n,c){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+(IC[n]||'')+'</svg>';}
function tick(){return '<span class="tick" aria-hidden="true">\u2713</span>';}
function lockI(){return '<span class="lki" aria-hidden="true">'+icon('lock')+'</span>';}

/* ---------- S01 Welcome ---------- */
P.register('s01',{render:function(el,s,d){
 var on=s.done?' on':'';
 el.innerHTML='<div class="cv welcome">'+
  '<div class="wl">'+
   '<div class="chips ci'+on+'" data-i="1"><span class="chip gold">Module 1</span><span class="chip">Sovereignty 101 Masterclass</span><span class="chip">Creditor Academy</span></div>'+
   '<h1 class="wt ci'+on+'" data-i="1"><span class="big">Sovereignty <em>101</em></span><span class="sub">Welcome to the Sovereignty 101 Masterclass</span></h1>'+
   '<p class="wgreet ci'+on+'" data-i="0">Welcome, friend.</p>'+
   '<p class="wby ci'+on+'" data-i="1">With PaulMichael Rowland, Creditor Academy</p>'+
   '<ul class="wpts">'+
    '<li class="ci'+on+'" data-i="2"><span class="pn">1</span><span>What it means to be sovereign</span></li>'+
    '<li class="ci'+on+'" data-i="3"><span class="pn">2</span><span>Where your rights come from</span></li>'+
    '<li class="ci'+on+'" data-i="3"><span class="pn">3</span><span>How consent, law and status fit together</span></li>'+
   '</ul>'+
   '<p class="wnote ci'+on+'" data-i="4">'+icon('book')+'<span>For educational purposes only. Not legal advice.</span></p>'+
  '</div>'+
  '<figure class="wr ci'+on+'" data-i="0"><img src="assets/img/welcome_desk.webp" alt="An open notebook with handwritten notes and a fountain pen on a sunlit wooden desk, beside a cup of tea and a closed navy notebook"><figcaption><b>Welcome to the Sovereignty 101 Masterclass</b><span>Start here. Meet the course and learn how to move around it.</span></figcaption></figure>'+
 '</div>';
 var items=$$('.ci',el);
 function light(i){items.forEach(function(x){if(+x.getAttribute('data-i')<=i)x.classList.add('on');});}
 if(s.done){light(9);return function(){};}
 P.setHint('Listen to the welcome.');
 return function(){P.run(d.intro,function(i){light(i);},function(){light(9);P.complete(d,false);});};
}});

/* ---------- S04 Sovereignty & Consent cards ---------- */
P.register('s04',{render:function(el,s,d){
 var on=s.done?' on':'';
 el.innerHTML='<div class="cv cards">'+
  '<div class="hd"><span class="eyb ci on">Core ideas</span><h2 class="h2 ci on">What Sovereignty &amp; Consent Mean</h2>'+
  '<p class="ins ci'+on+'" data-i="1">'+icon('tap')+'Select each card, in order, to learn what it means.</p></div>'+
  '<div class="crow" role="group" aria-label="Concept cards">'+d.cards.map(function(c,j){
    return '<button class="ccard" data-j="'+j+'" aria-describedby="cst'+j+'"><span class="cnum">Card '+(j+1)+' of '+d.cards.length+'</span><span class="cic">'+icon(c.icon)+'</span>'+
     '<span class="ct">'+esc(c.title)+'</span><span class="cbody">'+esc(c.body)+'</span><span class="cst" id="cst'+j+'"></span><span class="cbadge" aria-hidden="true"></span></button>';}).join('')+'</div>'+
  '<div class="cdone" id="cdone" role="status"></div>'+
 '</div>';
 var btns=$$('.ccard',el), cdone=$('#cdone',el);
 function nextIdx(){for(var x=0;x<btns.length;x++)if(!s.vis[x])return x;return -1;}
 function mark(){var nx=nextIdx();btns.forEach(function(b,j){var v=!!s.vis[j],locked=!v&&j!==nx&&!s.done;
   b.classList.toggle('visited',v);b.classList.toggle('locked',locked);b.classList.toggle('next',j===nx&&!s.done);
   b.setAttribute('aria-disabled',locked?'true':'false');
   b.querySelector('.cbadge').innerHTML=v?tick():(locked?lockI():'');
   b.querySelector('.cst').textContent=v?'Visited. '+d.cards[j].title+': '+d.cards[j].body:(locked?'Locked. Opens after card '+j+' is visited.':'Select to reveal.');
  });
  var all=nextIdx()===-1;
  cdone.innerHTML=all?'<span class="big-tick" aria-hidden="true">\u2713</span><span>All three cards visited.</span>':'<span class="prog">'+btns.filter(function(b,j){return s.vis[j];}).length+' of 3 cards visited</span>';
  cdone.classList.toggle('ok',all);
 }
 btns.forEach(function(b,j){b.addEventListener('click',function(){
   if(b.getAttribute('aria-disabled')==='true'){b.animate([{transform:'none'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:280});return;}
   var first=!s.vis[j];s.vis[j]=true;btns.forEach(function(x){x.classList.remove('cur');});b.classList.add('cur');mark();
   var all=nextIdx()===-1;
   P.run(d.cards[j].vo,null,function(){if(all&&!s.done)P.complete(d,false);});
   if(all)P.setHint('');else P.setHint('Select card '+(nextIdx()+1)+' to continue.');
  });});
 mark();
 if(s.done){$$('.ci',el).forEach(function(x){x.classList.add('on');});return function(){};}
 P.setHint('Select card 1 to begin.');
 return function(){P.run(d.intro,function(i){$$('.ci',el).forEach(function(x){if(+x.getAttribute('data-i')<=i)x.classList.add('on');});},function(){$$('.ci',el).forEach(function(x){x.classList.add('on');});});};
}});

/* ---------- S08 Dana's branching scenario ---------- */
P.register('s08',{render:function(el,s,d){
 var on=s.done?' on':'';
 el.innerHTML='<div class="cv scen">'+
  '<div class="hd"><span class="eyb ci on">Scenario</span><h2 class="h2 ci on">Guiding Dana\u2019s First Steps</h2></div>'+
  '<div class="sleft ci'+on+'" data-i="0"><figure class="dphoto"><img id="dana" src="assets/img/dana_think.webp" alt="Dana, a woman in her thirties in a navy shirt, sits at a light wooden table and looks thoughtfully at her smartphone"><figcaption><b>Dana</b><span>Opened the course on her phone</span></figcaption></figure>'+
   '<p class="bubble ci'+on+'" data-i="1"><span class="sr">Dana says: </span>\u201C'+esc(d.bubble)+'\u201D</p></div>'+
  '<div class="sright"><p class="ins ci'+on+'" data-i="2">'+icon('chat')+'What advice would you give Dana? Choose one option.</p>'+
   '<div class="opts" role="group" aria-label="Advice for Dana">'+d.options.map(function(o,j){return '<button class="opt" data-j="'+j+'"><span class="ol">'+String.fromCharCode(65+j)+'</span><span class="ot">'+esc(o.label)+'</span><span class="os" aria-hidden="true"></span></button>';}).join('')+'</div>'+
   '<div class="fb" id="fb" role="status" aria-live="polite"><div class="empty">Choose an option to see what happens for Dana.</div></div>'+
  '</div></div>';
 var opts=$$('.opt',el), fb=$('#fb',el), dana=$('#dana',el), ready=!!s.done;
 function setReady(r){ready=r;opts.forEach(function(b){b.setAttribute('aria-disabled',r?'false':'true');});el.classList.toggle('waiting',!r);}
 function show(j,speak){var o=d.options[j];s.data.choice=j;s.data.seen=s.data.seen||{};s.data.seen[j]=true;
  opts.forEach(function(b,x){b.classList.toggle('cur',x===j);b.setAttribute('aria-pressed',x===j?'true':'false');b.classList.toggle('seen',!!s.data.seen[x]);b.querySelector('.os').innerHTML=s.data.seen[x]?tick():'';});
  fb.className='fb show '+(o.good?'good':'alt');
  fb.innerHTML='<div class="fbtag">'+(o.good?'<span class="big-tick" aria-hidden="true">\u2713</span>':'<span class="alt-ic" aria-hidden="true">!</span>')+esc(o.tag)+'</div><p>'+esc(o.fb)+'</p>'+(Object.keys(s.data.seen).length<3?'<p class="fbmore">You can choose another option to see what happens.</p>':'');
  if(o.good){dana.src='assets/img/dana_happy.webp';dana.alt='Dana smiles with relief, holding her smartphone at the table beside an open notebook, now knowing where to begin';}
  else{dana.src='assets/img/dana_think.webp';dana.alt='Dana, a woman in her thirties in a navy shirt, sits at a light wooden table and looks thoughtfully at her smartphone';}
  if(speak){P.run(o.vo,null,function(){if(!s.done)P.complete(d,true);});}
 }
 opts.forEach(function(b,j){b.addEventListener('click',function(){if(!ready){return;}show(j,true);});});
 if(s.data.choice!=null)show(s.data.choice,false);
 if(s.done){$$('.ci',el).forEach(function(x){x.classList.add('on');});setReady(true);return function(){};}
 setReady(false);P.setHint('Listen, then choose your advice for Dana.');
 return function(){P.run(d.intro,function(i){$$('.ci',el).forEach(function(x){if(+x.getAttribute('data-i')<=i)x.classList.add('on');});},function(){$$('.ci',el).forEach(function(x){x.classList.add('on');});setReady(true);P.setHint('Choose one option.');});};
}});
P.start();
})();
