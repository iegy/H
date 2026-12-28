/* Hisn / Rosetta • Mohammed Hussein | iegy.net
   Camera space uses the front portal as z=1. Project each cross-section
   separately, then draw the voussoirs and the ribs between the sections. */
(function(root){
'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
function ease(a,b,x){let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const opening=[[-92,164],[-89,-130],[-88,-147],[-83,-169],[-74,-181],[-61,-190],[-43,-198],[-23,-202],[-16,-203],[4,-198],[22,-190],[41,-178],[57,-164],[71,-147],[82,-127],[90,-96],[91,163]];
const outline=[];
for(let i=0;i<opening.length-1;i++){
 const a=opening[i],b=opening[i+1],n=i===0||i===opening.length-2?8:1;
 for(let j=0;j<n;j++)outline.push([mix(a[0],b[0],j/n),mix(a[1],b[1],j/n)])
}
outline.push(opening[opening.length-1]);
const stops=[0,.024,.095,.11,.127,.225,.244,.262,.359,.38,.404,.43];
const specks=Array.from({length:70},(_,i)=>{
 let hash=x=>Math.abs(Math.sin(x*152.265+i*74.1)*9751.97)%1;
 return [(hash(1)-.5)*650,(hash(2)-.5)*456,hash(3)*1.7+.55,hash(4)]
});
function trace(c,x,y,k,closed=true){
 c.beginPath();
 for(let i=0;i<outline.length;i++){
  const h=outline[i],u=x+h[0]*k,v=y+h[1]*k;
  if(!i)c.moveTo(u,v);else c.lineTo(u,v)
 }
 if(closed)c.closePath()
}
function tunnel(c,x,y,k,z,w,h,opacity){
 let outer=Math.max(w,h)*.03;
 function proj(d){return (1+d*.66)*k/Math.max(.008,1+d-z)}
 c.save();c.globalAlpha=opacity;
 for(let m=0;m<stops.length-1;m++){
  const a=proj(stops[m]),b=proj(stops[m+1]);
  if(b*80>Math.max(w-x,x)&&b*128>Math.max(y,h-y))continue;
  const lip=m%3!==1;
  const mat=c.createLinearGradient(x-93*a,y-18*a,x+93*a,y+18*a);
  if(lip){
   mat.addColorStop(0,'#543215');mat.addColorStop(.06,'#b78341');mat.addColorStop(.14,'#845728');mat.addColorStop(.4,'#674521');
   mat.addColorStop(.62,'#704820');mat.addColorStop(.82,'#7a5324');mat.addColorStop(.935,'#c39857');mat.addColorStop(1,'#4b3219');
  }else{
   mat.addColorStop(0,'#28342b');mat.addColorStop(.12,'#102d27');mat.addColorStop(.5,'#051e19');mat.addColorStop(.82,'#112822');mat.addColorStop(1,'#524126');
  }
  c.fillStyle=mat;
  trace(c,x,y,a);for(let i=outline.length-1;i>=0;i--){const pt=outline[i];if(i===outline.length-1)c.moveTo(x+pt[0]*b,y+pt[1]*b);else c.lineTo(x+pt[0]*b,y+pt[1]*b)}
  c.closePath();
  // Leave the channel below the arch open to the river.
  c.save();c.clip('evenodd');
  c.beginPath();c.moveTo(x-92*a,y+164*a);c.lineTo(x-92*b,y+164*b);c.lineTo(x+91*b,y+163*b);c.lineTo(x+91*a,y+163*a);c.closePath();c.rect(-4,-4,w+8,h+8);
  c.clip('evenodd');
  c.beginPath();c.rect(-4,-4,w+8,h+8);c.rect(x-89*b,y+158*b,178*b,h+12);c.clip('evenodd');c.fillRect(0,0,w,h);
  if(b*79<w*.7){
   const light=c.createRadialGradient(x,y,b*49,x,y,b*165);
   light.addColorStop(0,'rgba(255,175,69,.38)');light.addColorStop(.34,'rgba(18,32,21,0)');light.addColorStop(1,'rgba(0,8,4,.64)');
   c.fillStyle=light;c.fillRect(0,0,w,h);
  }
  c.restore();
  if(!lip){
   for(let i=1;i<outline.length-1;i++){
    const pt=outline[i],next=outline[i+1];
    if(i>=8&&i<outline.length-9&&i%2)continue;
    c.strokeStyle='rgba(233,178,82,.36)';c.lineWidth=Math.min(3,.44*b);
    c.beginPath();c.moveTo(x+pt[0]*a,y+pt[1]*a);c.lineTo(x+pt[0]*b,y+pt[1]*b);c.stroke();
    if(i>=8&&i<outline.length-9)continue;
    const lo=mix(a,b,.19),hi=mix(a,b,.81);
    c.beginPath();for(const [s,u] of [[lo,.15],[lo,.85],[hi,.85],[hi,.15]]){
      c.lineTo(x+mix(pt[0],next[0],u)*s,y+mix(pt[1],next[1],u)*s)
    }
    c.closePath();c.lineWidth=Math.min(2,.26*b);c.stroke();
    const r=(lo+hi)/2, ix=x+r*(pt[0]+next[0])/2, iy=y+r*(pt[1]+next[1])/2;
    if(ix>-50&&ix<w+50&&iy>-50&&iy<h+50){
     c.beginPath();c.moveTo(ix,iy-3*r);c.lineTo(ix+r*1.12,iy);c.lineTo(ix,iy+3*r);c.lineTo(ix-r*1.12,iy);c.closePath();c.fillStyle='#cc9449';c.fill();
    }
   }
  }
  trace(c,x,y,b,false);c.lineWidth=Math.max(.6,Math.min(outer*.15,b*.75));c.strokeStyle=lip?(m%3===0?'#ffde8d':'#49361d'):'#120f0a';c.stroke()
 }
 c.restore()
}
function glow(c,x,y,size,strength){
 const g=c.createRadialGradient(x,y,0,x,y,size);
 g.addColorStop(0,'rgba(255,245,178,'+strength+')');g.addColorStop(.23,'rgba(255,183,59,'+.45*strength+')');g.addColorStop(1,'rgba(255,124,8,0)');
 c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
}
function flight(c,p,r,gate,city){
 const {w,h,gx,gy,scale,box}=r;
 c.clearRect(0,0,w,h);
 const toFrame=ease(.739,.978,p);
 if(p>=.65){
  const x=mix(0,box.x,toFrame),y=mix(0,box.y,toFrame),bw=mix(w,box.w,toFrame),bh=mix(h,box.h,toFrame);
  const ratio=1983/793;
  let width=mix(Math.max(w,h*ratio),Math.max(box.w,box.h*ratio),toFrame);
  width*=1+.08*(1-ease(.58,.805,p));
  const anchor=mix(.53,box.anchor,toFrame);
  c.save();c.beginPath();if(c.roundRect)c.roundRect(x,y,bw,bh,18*ease(.75,.89,p)*(1-ease(.91,.978,p)));else c.rect(x,y,bw,bh);c.clip();
  c.drawImage(city,x+(bw-width)*anchor-.03*w*(1-ease(.65,.739,p)),y+(bh-width/ratio)*.5,width,width/ratio);c.restore();
  return
 }
 const z=1.43*ease(-.005,.73,p),v=ease(0,.32,p);
 const x=mix(gx,w*.5,v), y=mix(gy,h*.5,v);
 const k=scale/Math.max(.001,1-z);
 const gateOff=(k*85>Math.max(w-x,x)&&k*130>Math.max(y,h-y));
 c.fillStyle='#00120f';c.fillRect(0,0,w,h);
 if(!gateOff){
  c.drawImage(gate,x-510*k,y-629*k,1586*k,992*k);
  // Keep the short portrait artwork blending into the dark water below.
  function feather(edge,span,limit,vertical){
   if(edge-span>=limit)return;
   const g=vertical?c.createLinearGradient(0,edge-span,0,edge):c.createLinearGradient(edge-span,0,edge,0);
   g.addColorStop(0,'rgba(0,18,15,0)');g.addColorStop(1,'#00120f');
   c.fillStyle=g;c.fillRect(0,0,w,h)
  }
  feather(y+363*k-1,Math.min(k*165,h*.19),h,true);
  feather(x+1076*k-1,Math.min(k*342,w*.27),w,false);
 }
 const open=ease(.065,.287,p), shine=ease(.07,.25,p)*(1-ease(.26,.42,p));
 if(open>0){
  c.save();
  if(!gateOff){trace(c,x,y,k);c.clip()}
  const cityRatio=1983/793;
  const large=Math.max(w,h*cityRatio);
  const base=mix(.38,1.08,ease(.08,.52,p)),far=large*(base-.08*ease(.58,.805,p));
  const fx=mix(x,w*.5,ease(.24,.49,p)),fy=mix(y,h*.5,ease(.19,.49,p))-.19*h*base*(1-ease(.26,.48,p));
  const xx=fx-far*.53+.03*w*(1-ease(.30,.59,p)), yy=fy-far*.5/cityRatio;
  c.globalAlpha=open;
  c.drawImage(city,xx,yy,far,far/cityRatio);
  const surface=yy+far/cityRatio;if(surface<h){const px=city.naturalWidth/1983;c.drawImage(city,0,728*px,1983*px,65*px,xx,surface-1,far,h-surface+1);}
  if(!gateOff&&y+162*k<h){
   const water=c.createLinearGradient(0,y+115*k,0,y+162*k);
   water.addColorStop(0,'rgba(255,167,59,0)');water.addColorStop(1,'rgba(255,214,128,.53)');
   c.fillStyle=water;c.fillRect(0,y+115*k,w,52*k);
  }
  c.globalAlpha=1;
  if(shine>0){c.fillStyle='rgba(255,180,91,'+shine*.28+')';c.fillRect(0,0,w,h)}
  if(open<1)glow(c,x,y+27*k,Math.min(w,174*k),shine*.74);
  tunnel(c,x,y,scale,z,w,h,ease(.12,.36,p));
  const light=ease(.32,.43,p)*(1-ease(.43,.62,p));
  if(light>0){
    const s=scale*1.28/Math.max(.02,1.43-z);
    const halo=c.createRadialGradient(x,y,12*s,x,y,155*s);
    halo.addColorStop(.37,'rgba(255,208,142,0)');halo.addColorStop(.63,'rgba(255,207,130,'+light*.31+')');halo.addColorStop(1,'rgba(24,22,7,0)');
    c.fillStyle=halo;c.fillRect(0,0,w,h);
    glow(c,x-55*s,y-76*s,s*98,light*.75);glow(c,x+78*s,y-4*s,s*106,light*.58);
  }
  c.restore()
 }
 const light=ease(.025,.25,p)*(1-ease(.505,.62,p));
 if(light>0){
  c.save();c.globalCompositeOperation='lighter';
  for(const [a,b,d,j] of specks){
   if(d-z<.036)continue;
   const f=scale/(d-z),sx=x+(a+6*Math.sin(11*p+6*j))*f,sy=y+(b-52*p)*f;
   if(sx<-10||sy<-10||sx>w+10||sy>h+10)continue;
   const radius=Math.min(4,(.3+j*.76)*f);
   c.globalAlpha=light*(.41+.56*j);c.fillStyle='#ffb344';c.beginPath();c.arc(sx,sy,Math.max(.42,radius),0,Math.PI*2);c.fill()
  }
  c.restore()
 }
}
root.HisnPassage={flight,ease,mix,clamp}
})(typeof window==='undefined'?globalThis:window);

/* Scroll choreography — Mohammed Hussein | iegy.net */
(()=>{
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const root=document.documentElement,wrap=$('#flight'),home=$('#home'),hero=$('.hero'),panel=$('#blocking'),art=$('.scene'),entry=$('.roundlink'),gate=$('.vista img'),city=$('.clear img'),cv=$('#passage'),toggle=$('.motion-switch');
const media=matchMedia('(prefers-reduced-motion: reduce)'),ar=root.lang==='ar',tr=(a,b)=>ar?a:b;
const {flight,ease,mix,clamp}=window.HisnPassage,ctx=cv.getContext('2d',{alpha:true});
if(!ctx)return;
const set=(el,k,value)=>el.style.setProperty('--'+k,value);
const video=$('#video'),bridge=$('#jisr'),guide=$('#features'),install=$('#install'),footer=$('footer'),consoleEl=$('.console'),devices=$('.devices');
const cards=all('.downloads article'),bar=$('header'),intro=all('.headline,.chapters,.motion-switch');
// Still page to start with for whoever asked for less motion or data, and on weak phones; the button turns it on.
const calm=media.matches||!!navigator.connection?.saveData||(navigator.deviceMemory||8)<3;
let prefs=calm,enabled=false,view,from,to,needSize=true,raf=0,prev=-1,last=0,playing=0,scrollIn=0,first=true,ready=false;
const animated=[];
function reveal(parent,selector,amount=38,span=.28,delay=.055){
 const holder=$(parent);
 const nodes=all(selector);nodes.forEach(n=>n.classList.add('reveal'));
 animated.push({holder,nodes,amount,span,delay});
}
reveal('#video','#video .story h2,#video .story .lead',48);
reveal('#video .remoteOptions','.remoteOptions button',25,.2,.035);
reveal('#jisr','#jisr .over,#jisr h2,#jisr .lead,#jisr .actions',58,.35,.045);
reveal('#features','.findrow h2,.findrow .search',42,.31);
reveal('.guide','.cats button',24,.24,.024);
reveal('.guide','.listing',36,.32);
reveal('#compare','.comparison',30,.22);
reveal('#install','#install h2,#install .lead',44,.27);
reveal('.downloads','.downloads article',45,.31);
reveal('#faq','#faq h2,#faq .textlink',36,.29);
reveal('#faq','#faq details',28,.27,.035);
reveal('footer','.footlinks,.footbase',20,.14,.01);
function size(){
 needSize=false;
 const w=cv.clientWidth,h=cv.clientHeight;
 if(!w||!h)return;
 const extra=Math.max(0,Math.ceil(hero.getBoundingClientRect().height)-h);
 set(wrap,'extra',extra+'px');
 const rect=art.getBoundingClientRect(),total=panel.getBoundingClientRect(),shift=parseFloat(panel.style.getPropertyValue('--pinned'))||0;
 const vh=$('.vista').offsetHeight;
 const fill=getComputedStyle(gate),obj=fill.objectPosition.split(' ').map(x=>parseFloat(x)/100);
 const scale=fill.objectFit==='contain'?Math.min(w/1586,vh/992):Math.max(w/1586,vh/992);
 const gx=(w-1586*scale)*obj[0]+510*scale,gy=(vh-992*scale)*obj[1]+629*scale-extra;
 view={w,h,scale,gx,gy,box:{x:rect.left-cv.getBoundingClientRect().left,y:rect.top-total.top-shift,w:rect.width,h:rect.height,anchor:parseFloat(getComputedStyle(city).objectPosition)/100}};
 const ratio=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(2350000/(w*h)));
 cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);
 ctx.setTransform(cv.width/w,0,0,cv.height/h,0,0);ctx.imageSmoothingEnabled=true;
 from=extra;to=total.top+scrollY;prev=-1;
}
function stage(p,y){
 if(prev===p&&(p===1||p===0))return;
 prev=p;
 const alpha=1-ease(.008,.152,p);
 const amount=ease(0,.095,p)*(1-ease(.94,.98,p));
 const active=p>.14&&p<.805;
 root.classList.toggle('in-passage',active);
 set(home,'intro',alpha);set(home,'back',1-ease(.06,.17,p));
 set(home,'eye',amount);set(home,'city-name',ease(.55,.635,p)*(1-ease(.711,.812,p)));
 if(amount>0&&ready)flight(ctx,p,view,gate,city);
 else if(p===1||p===0)ctx.clearRect(0,0,view.w,view.h);
 home.style.pointerEvents=p>.14?'none':'auto';
 intro.forEach(el=>{if(el.inert!==(p>.14))el.inert=p>.14});
 const pinned=p<.64||p>=1?0:Math.min(0,y-to);
 set(panel,'pinned',pinned+'px');
 set(panel,'access',p<.64&&p>.01?'hidden':'visible');
 set(panel,'copy',ease(.909,.967,p));set(panel,'trim',ease(.915,.965,p));set(panel,'heading',ease(.838,.943,p));
 set(panel,'labels',ease(.952,1,p));
 if(p<1)set(panel,'wipe',(ease(.935,1,p)*+$('#wipe').value)+'%');
 else panel.style.removeProperty('--wipe');
}
function lower(){
 const H=view.h,top=el=>1-el.getBoundingClientRect().top/H;
 const v=top(video),j=top(bridge),g=top(guide),i=top(install),f=top(footer);
 const cr=consoleEl.parentElement.getBoundingClientRect();
 const mobile=innerWidth<=760;
 const consoleTop=cr.top+(mobile?consoleEl.offsetTop:0);
 const r=ease(-.056,.54,1-consoleTop/H);
 const vals=animated.map(a=>top(a.holder));
 const db=top($('.downloads'));
 const dev=top(devices);
 if(v>-.45&&v<2.8||first){
  set(video,'sea',mix(-155,155,ease(-.3,.93,v))+'px');
  set(video,'sunset',1-ease(.33,.95,v));
  set(video,'ry',(1-r)*88+'px');set(video,'spin',mix(-23,-6,r)+'deg');
  set(video,'turn',mix(36,0,r)+'deg');set(video,'tip',mix(17,0,r)+'deg');set(video,'rs',mix(.77,1,r));set(video,'alpha',ease(0,.64,r));
 }
 set(bridge,'cover',mix(.22,1.08,ease(-.08,.6,j)));
 set(devices,'pen',1-ease(.04,.78,dev));
 set(devices,'lid',mix(-74,0,ease(-.025,.55,dev))+'deg');
 set(devices,'lift',mix(95,0,ease(.02,.62,dev))+'px');set(devices,'tilt',mix(-25,5,ease(.04,.58,dev))+'deg');
 set(devices,'fa',ease(.04,.31,dev));
 set(guide,'unfold',ease(-.06,.39,g));
 cards.forEach((el,index)=>{
  const t=ease(-.05,.46,db-index*.044);
  set(el,'fan',((index?1:-1)*(ar?1:-1)*(1-t)*18)+'deg');
  set(el,'rise',(1-t)*12+'deg');
 });
 set(footer,'foot',ease(0,.2,f));
 animated.forEach((a,k)=>{
  a.nodes.forEach((el,n)=>{
   const d=n*a.delay, a1=ease(d-.05,d+a.span,vals[k]);
   if(el._motion===a1)return;el._motion=a1;
   set(el,'rev',.24+.76*a1);set(el,'shift',(1-a1)*a.amount+'px');
  })
 });
}
function paint(ts){
 raf=0;if(!enabled)return;
 if(needSize)size();if(!view)return;
 const y=scrollY,raw=clamp((y-from)/(to-from)),dt=clamp((ts-last)/80)*80;last=ts;
 let p=raw;
 if(prev>=0&&raw>0&&raw<1&&Math.abs(raw-prev)<.21&&!playing){
  const easeIn=ease(0,.09,raw)*(1-ease(.87,1,raw));
  p=mix(raw,prev,Math.exp(-Math.max(1,dt)/72)*easeIn);
  if(Math.abs(raw-p)>.00023)request();else p=raw
 }
 stage(p,y);
 if(raw>.92||first)lower();
 first=false
}
function request(){if(enabled&&!raf)raf=requestAnimationFrame(paint)}
function resize(){needSize=true;request()}
function stop(){if(playing){cancelAnimationFrame(playing);playing=0}}
function update(){
 stop();const was=enabled;
 enabled=ready&&!prefs;
 toggle.hidden=!ready;
 toggle.setAttribute('aria-pressed',String(prefs));toggle.querySelector('b').textContent=prefs?tr('تشغيل الحركة','Enable motion'):tr('تقليل الحركة','Reduce motion');
 toggle.querySelector('span').textContent=prefs?'▷':'Ⅱ';
 const reading=all('main>section,footer').filter(s=>s.getBoundingClientRect().top<innerHeight*.4).pop(),before=reading?.getBoundingClientRect().top;
 root.classList.toggle('cinema',enabled);
 if(enabled){
   // The pictures can arrive after the reader has moved on: keep what they are looking at where it is.
   size();needSize=true;first=true;
   if(!was&&reading)window.scrollBy({top:reading.getBoundingClientRect().top-before,behavior:'instant'});
   paint(performance.now());
 }else{
  root.classList.remove('in-passage');home.style.pointerEvents='';
  intro.forEach(el=>el.inert=false);panel.style.removeProperty('--wipe');
  if(raf)cancelAnimationFrame(raf);raf=0;prev=-1
 }
}
function go(e){
 if(!enabled||e.button>0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();stop();
 const start=scrollY,ts=performance.now(),length=Math.max(900,4200*(1-clamp(start/to)));
 const move=now=>{
  const u=clamp((now-ts)/length);
  const q=u-Math.sin(2*Math.PI*u)*.102;
  window.scrollTo({top:mix(start,to,q),behavior:'instant'});
  if(u<1)playing=requestAnimationFrame(move);else{playing=0;request()}
 };playing=requestAnimationFrame(move);
}
entry.addEventListener('click',go);
for(const ev of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(ev,stop,{passive:true,capture:true});
toggle.onclick=()=>{prefs=!prefs;update()};
media.addEventListener?.('change',()=>{prefs=media.matches;update()});
addEventListener('scroll',request,{passive:true});addEventListener('resize',resize);
if(window.ResizeObserver){const ro=new ResizeObserver(resize);[hero,art,bar,$('.guide'),$('#faq')].forEach(el=>ro.observe(el))}
document.fonts?.ready.then(resize);
const loaded=img=>img.decode?img.decode():new Promise((ok,fail)=>{if(img.naturalWidth)ok();else{img.addEventListener('load',ok,{once:true});img.addEventListener('error',fail,{once:true})}});
Promise.all([loaded(gate),loaded(city)]).then(()=>{ready=true;update()}).catch(()=>{prefs=true;update()});
})();

/* Mohammed Hussein | iegy.net */
(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],ar=document.documentElement.lang==='ar',t=(a,b)=>ar?a:b;
const bar=$('header'),menu=$('#hamb'),links=all('nav a'),navsections=links.map(a=>$(a.hash));
function toggleMenu(on){bar.classList.toggle('expanded',on);menu.setAttribute('aria-expanded',String(on))}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('focusin',e=>{if(!bar.contains(e.target))toggleMenu(false)});
let frame=0;
function scrollState(){
 frame=0;
 bar.classList.toggle('solid',scrollY>30);
 navsections.forEach((s,i)=>{
 const r=s.getBoundingClientRect();
 if(r.top<=110&&r.bottom>110)links[i].setAttribute('aria-current','location');else links[i].removeAttribute('aria-current')
 });
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(scrollState)},{passive:true});scrollState();
addEventListener('resize',()=>{if(innerWidth>1040)toggleMenu(false)});
const slider=$('#wipe'),wipe=$('.scene'),button=$('#wipeall span'),status=$('#wipestatus'),initial=status.textContent;
function update(){
 const x=Number(slider.value);
 wipe.style.setProperty('--x',x+'%');
 button.textContent=x?t('احجب الإعلانات','Block ads'):t('رجّع الإعلانات','Restore ads');
 status.textContent=x===0?t('رجعت رشيد كاملة.','A clear view of Rosetta.'):x===100?t('اسحب الفاصل للشمال علشان تشوف رشيد.','Slide to the left for a clear view.'):initial;
 $('#cleanlink').hidden=x!==0;slider.setAttribute('aria-valuetext',(100-x)+t('٪ من غير إعلانات','% ad-free'));
}
slider.oninput=update;update();$('#wipeall').onclick=()=>{slider.value=+slider.value?0:100;update()};
const film=$('video'),track=$('#timeline'),consoleBox=$('#video'),caption=$('#movieState'),share=$('#share'),native=$('#native'),notice=$('#sharestatus');
const setMessage=m=>caption.textContent=m;
const keys=n=>all('[data-key="'+n+'"]');
function playing(on){
 keys(1).forEach(b=>{b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?t('إيقاف مؤقت','Pause'):t('تشغيل','Play'))});
 $('.remoteOptions [data-key="1"] span').textContent=on?t('إيقاف','Pause'):t('تشغيل','Play');
 $('.remoteOptions [data-key="1"] use').setAttribute('href',on?'#i-pause':'#i-play')
}
async function play(){
 if(!film.paused){film.pause();return}
 try{await film.play()}catch(e){if(e.name!=='AbortError')setMessage(t('تعذّر التشغيل هنا. تقدر تحمّل المقطع وتشغّله على جهازك.','Playback unavailable here. Save the clip to view it on your device.'))}
}
film.onplaying=()=>{film.classList.add('started');playing(true);setMessage(t('غروب النيل • فيديو تجريبي من غير صوت','Nile sunset • Silent sample film'))};
film.onpause=()=>playing(false);
film.onended=()=>{playing(false);setMessage(t('خلص المقطع. جرّب تحميله أو مشاركته.','Try saving or sharing the clip.'))};
film.ontimeupdate=()=>{if(film.duration)track.value=1000*film.currentTime/film.duration};
function moveTo(fraction){film.currentTime=fraction*film.duration;film.classList.add('started')}
track.oninput=()=>{const pos=track.value/1000;if(film.readyState)moveTo(pos);else{film.onloadedmetadata=()=>{moveTo(pos);film.onloadedmetadata=null};film.load()}};
let dimmed=false;
function lights(on){
 dimmed=on;consoleBox.classList.toggle('dim',on);
 const label=on?t('رجّع النور','Lights on'):t('طفّي النور','Lights off');
 keys(4).forEach(b=>{b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(on))});
 $('.tryLight span').textContent=on?label:t('جرّب تطفي النور','Try lights off');
 if(on){const r=$('.console').getBoundingClientRect();if(r.top<bar.offsetHeight||r.bottom>innerHeight)$('.console').scrollIntoView({block:'center'})}
}
function save(){
 const link=document.createElement('a');link.href=film.src;link.download='Hisn-Nile.mp4';document.body.append(link);link.click();link.remove();
 const msg=t('طلبت تنزيل غروب النيل بصيغة MP4.','Requested the Nile sunset MP4 download.');
 if(share.open)notice.textContent=msg;else setMessage(msg)
}
let sharedFile;
async function shareClip(){
 notice.textContent='';share.showModal();
 if(!navigator.share||!navigator.canShare)return;
 try{
 if(!sharedFile){
 const r=await fetch(film.src);if(!r.ok)return;
 sharedFile=new File([await r.blob()],'Hisn-Nile.mp4',{type:'video/mp4'})
 }
 native.hidden=!navigator.canShare({files:[sharedFile]})
 }catch(_){native.hidden=true}
}
native.onclick=async()=>{try{await navigator.share({files:[sharedFile],title:t('غروب النيل','Nile sunset')});share.close()}catch(e){if(e.name!=='AbortError')notice.textContent=t('تقدر تستخدم التنزيل بدل المشاركة المباشرة.','Save the clip to share it manually.')}};
const actions=[play,save,shareClip,()=>lights(!dimmed)];
actions.forEach((f,i)=>keys(i+1).forEach(b=>b.onclick=f));$('[data-screen]').onclick=play;
share.addEventListener('click',e=>{if(e.target===share)share.close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!share.open){if(bar.classList.contains('expanded'))menu.focus();toggleMenu(false);lights(false)}});
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{if(!e.isIntersecting){film.pause();lights(false)}}).observe(consoleBox);
document.addEventListener('visibilitychange',()=>{if(document.hidden)film.pause()});
const send=$('#send'),devices=$('.devices'),transfer=$('#transfer');
send.onclick=()=>{
 send.disabled=true;devices.classList.remove('received');devices.classList.add('sending');
 transfer.textContent=t('محاكاة نقل الصورة من الموبايل للكمبيوتر…','Simulating transfer from your phone…');
 setTimeout(()=>{devices.classList.remove('sending');devices.classList.add('received');send.disabled=false;send.querySelector('span').textContent=t('كرّر التجربة','Try again');transfer.textContent=t('وصلت الصورة في المحاكاة. مفيش ملفات خرجت من جهازك.','The simulated transfer is complete. No files left your device.')},matchMedia('(prefers-reduced-motion: reduce)').matches?150:1450)
};
const groups=all('.set'),filters=all('[data-cat]'),search=$('#search'),guide=$('.guide'),reset=$('#reset'),found=$('.found');
const clean=s=>s.toLowerCase().normalize('NFKD').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();
const index=new Map(all('.feature').map(d=>[d,clean(d.textContent+' '+d.closest('.set').querySelector('h3').textContent)]));
let category='blocking';
document.documentElement.classList.add('ready');
function filter(id,query=''){
 category=id;const words=clean(query).split(/\s+/).filter(Boolean);const seeking=words.length>0;let count=0;
 guide.classList.toggle('filtering',seeking);
 filters.forEach(b=>b.setAttribute('aria-pressed',String(!seeking&&b.dataset.cat===id)));
 for(const g of groups){
 let matches=0;
 g.querySelectorAll('details').forEach((d,i)=>{
 d.hidden=seeking&&!words.every(w=>index.get(d).includes(w));
 if(!d.hidden){matches++;d.open=seeking?matches===1:i===0}
 });
 g.hidden=seeking?matches===0:g.dataset.set!==id;
 if(!g.hidden)count+=matches
 }
 found.textContent=!seeking?'':count?t('عدد النتائج ','Results ')+count:t('مفيش نتيجة. جرّب «التحميل» أو «جسر».','No matches. Try “video” or “Jisr”.');
 reset.hidden=!seeking;
}
function choose(cat){search.value='';filter(cat)}
search.oninput=()=>filter(category,search.value);reset.onclick=()=>{choose(category);search.focus()};
filters.forEach(b=>b.onclick=()=>choose(b.dataset.cat));
filter(category);
all('[data-show]').forEach(a=>a.onclick=()=>choose(a.dataset.show));
function route(first){
 const target=location.hash.slice(1);
 if(target==='compare')$('.comparison').open=true;
 if(['windows','privacy','extensions','yours'].includes(target)){choose(target);$('#features').scrollIntoView({behavior:first===true?'instant':'smooth'})}
}
for(const a of all('a[href^="#"]'))a.addEventListener('click',()=>{if(a.hash==='#compare')$('.comparison').open=true;if(a.hash===location.hash)route()});
addEventListener('hashchange',route);
const shots=all('.shot'),topics=all('.topics button');
function show(id){shots.forEach(s=>s.hidden=s.dataset.topic!==id);topics.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===id)))}
topics.forEach(b=>b.onclick=()=>show(b.dataset.topic));show(topics[0].dataset.topic);
route(true);
})();

/* Hisn for Windows: its version, size and SHA-256 come from the newest release. */
(()=>{
const set=(k,v)=>document.querySelectorAll('[data-hisn="'+k+'"]').forEach(e=>{e.textContent=v});
fetch('https://api.github.com/repos/egytop/H-releases/releases/latest').then(r=>r.ok?r.json():null).then(rel=>{
 if(!rel)return;
 const exe=(rel.assets||[]).find(x=>x.name==='Hisn-Setup.exe');
 set('win-version',String(rel.tag_name||'').replace(/^v/,''));
 if(exe){set('win-size',Math.ceil(exe.size/1048576));if(exe.digest)set('win-sha',String(exe.digest).replace(/^sha256:/,''))}
}).catch(()=>{});
})();
