/* Riakona Construction | shared engine for every page */
const PHONE='27829604913',EMAIL='info@riakonaconstruction.co.za';
const GMAIL='https://mail.google.com/mail/?view=cm&fs=1&to='+EMAIL;
const MAPS='https://www.google.com/maps/search/?api=1&query=Crescent+Wood+Estate+Lowlands+Road+River+Road+Midrand+1687';
const SERVICES=[
 {id:'new-builds',n:'New builds',img:'hd/background1.jpg',tag:'Structure',t:'Homes and commercial buildings taken from the foundation to the final finishes.',pts:['Residential and commercial buildings','Foundation, structure, roof and finishes','Coordinated with your architect and engineer']},
 {id:'bricklaying',n:'Bricklaying',img:'hd/bricklayering1.jpg',tag:'Structure',t:'Bricks, blocks and stone laid with mortar to build walls, foundations and other masonry exactly to plan.',pts:['Foundations and load-bearing walls','Boundary and garden walls','Built to the approved building plans']},
 {id:'plastering',n:'Plastering',img:'hd/plastering2.jpg',tag:'Finishes',t:'Cement, lime or gypsum finishes that turn rough walls and ceilings into smooth, durable surfaces.',pts:['Internal and external walls','Ceilings','Smooth, paint-ready finish']},
 {id:'tiling',n:'Tiling',img:'hd/plastering1.jpg',tag:'Finishes',t:'Ceramic, stone or glass tiles on floors and walls for a protective, good-looking finish.',pts:['Floors and walls','Kitchens and bathrooms','Ceramic, stone and glass']},
 {id:'waterproofing',n:'Waterproofing',img:'hd/waterprooing.jpg',tag:'Protection',t:'Specialised barriers that stop water getting in, protecting the structure, the finishes and the people inside.',pts:['Roofs and slabs','Prevents leaks and water damage','Protects finishes and occupants']},
 {id:'plumbing',n:'Plumbing',img:'hd/plumbing.jpg',tag:'Services',t:'Water supply, drainage and waste systems installed, maintained and repaired for new builds and renovations.',pts:['Water supply lines','Drainage and waste systems','Installs, maintenance and repairs']},
 {id:'electrification',n:'Electrification',img:'hd/electrification.jpg',tag:'Services',t:'Electrical systems for power and control across sites and buildings.',pts:['Power and lighting','Control systems','Sites and buildings']},
 {id:'extensions',n:'Extensions & renovations',img:'hd/renovating2.jpg',tag:'Homes',t:'Expanding or upgrading your space for more comfort and a modern look, without compromising the structure.',pts:['Room and home extensions','Full and partial renovations','Structural integrity kept intact']},
 {id:'partitioning',n:'Office partitioning',img:'hd/office_partition.jpg',tag:'Commercial',t:'Partitions designed and installed to create organised office spaces with better privacy and flow.',pts:['Private offices and boardrooms','Better privacy and productivity','Designed and installed']},
 {id:'paving',n:'Paving',img:'hd/paving.jpg',tag:'Outdoor',t:'Driveways, walkways and outdoor areas in concrete, brick or stone that look good and last.',pts:['Driveways','Walkways and patios','Concrete, brick or stone']},
 {id:'project-management',n:'Project management',img:'hd/project_managemnet.jpg',tag:'Full build',t:'Planning, drawings, resources and teams coordinated from start to a smooth handover.',pts:['Planning and scheduling','Drawings and design coordination','Teams, resources and handover']}
];
const byName=n=>SERVICES.find(s=>s.n===n);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const pad=n=>String(n).padStart(2,'0');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOVER=matchMedia('(hover:hover)').matches;
const PAGE=document.body.dataset.page||'home';
const PAGES=[['index.html','Home','home'],['services.html','Services','services'],['process.html','How we work','process'],['projects.html','Projects','projects'],['about.html','About','about'],['faq.html','FAQ','faq'],['contact.html','Contact','contact']];
const AR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const I={
 wa:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.8 13.8 0 0 0 5.3 4.7c2 .8 2.7.9 3.7.7.6-.1 1.8-.7 2-1.5s.3-1.3.2-1.5-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.5-8.5z"/></svg>',
 ph:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
 em:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>'
};
const root=document.documentElement;

/* ---------- chrome ---------- */
document.body.insertAdjacentHTML('afterbegin',`<div class="progress" id="prog"></div><div class="cursor" id="cur"></div>
<nav class="nav" id="nav">
 <a class="brand" href="index.html" aria-label="Riakona home"><span class="tile"><img src="images/logo.png" alt=""></span><b>RIAKONA</b></a>
 <div class="nav-links">${PAGES.slice(1).map(p=>`<a href="${p[0]}" class="${PAGE===p[2]?'active':''}">${p[1]}</a>`).join('')}</div>
 <button class="btn btn-light" data-quote>Start a project <span class="ar">${AR}</span></button>
 <button class="menu-btn" id="menuBtn" aria-label="Open menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg></button>
</nav>
<div class="mmenu" id="mmenu"><button class="x" id="mmClose" aria-label="Close menu">×</button>
 ${PAGES.map((p,i)=>`<a href="${p[0]}">${p[1]}<small>${pad(i+1)}</small></a>`).join('')}
 <div class="mm-foot"><button class="btn btn-light" data-quote>Start a project <span class="ar">${AR}</span></button><button class="btn btn-line" data-phone>082 960 4913</button></div>
</div>`);
document.body.insertAdjacentHTML('beforeend',`
<footer>
 <div class="wrap">
  <div class="f-top">
   <div><span class="label"><i><b></b><b></b><b></b></i>Riakona Construction</span>
    <h3 style="margin-top:22px">If you can dream it,<br><em>we can build it.</em></h3>
    <div class="f-contact"><button data-phone>082 960 4913</button><a href="${GMAIL}" target="_blank" rel="noopener">${EMAIL}</a><a href="${MAPS}" target="_blank" rel="noopener">1196 Crescent Wood Estate, Cnr Lowlands & River Road, Midrand, 1687</a></div>
   </div>
   <div class="f-cols">
    <div><h4>Services</h4><div class="f-svc">${SERVICES.map(s=>`<button data-quote="${s.n}">${s.n}</button>`).join('')}</div></div>
    <div><h4>Pages</h4><div class="f-pages">${PAGES.map(p=>`<a href="${p[0]}">${p[1]}</a>`).join('')}</div></div>
   </div>
  </div>
  <div class="f-word" id="fWord"><span>Riakona</span></div>
  <div class="f-bot"><span>© ${new Date().getFullYear()} Riakona Construction</span><span>Midrand · South Africa</span><span>Sample site by ISO Ltd</span></div>
 </div>
</footer>
<div class="dial" id="dial">
 <div class="opts">
  <a class="d-opt" data-wa href="#"><span>WhatsApp<small>Chat with us</small></span><i style="background:var(--wa)">${I.wa}</i></a>
  <button class="d-opt" data-phone><span>Call<small>082 960 4913</small></span><i style="background:var(--blue)">${I.ph}</i></button>
  <a class="d-opt" href="${GMAIL}" target="_blank" rel="noopener"><span>Email<small>${EMAIL}</small></span><i style="background:var(--red)">${I.em}</i></a>
 </div>
 <button class="d-main" id="dialBtn" aria-label="Contact options"><span>Contact us</span><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></i></button>
</div>
<div class="modal" id="phoneModal"><div class="sheet ph-sheet">
 <button class="x" data-close>×</button><span class="label" id="phWho">Talk to Riakona</span>
 <div class="big" id="phNum">082 960 4913</div>
 <a class="btn btn-light" id="phCall" href="tel:+27829604913">Call now <span class="ar">${AR}</span></a>
 <button class="btn btn-line" id="copyNum">Copy number</button>
 <a class="btn btn-wa" id="phWa" target="_blank" rel="noopener" href="#">WhatsApp instead</a>
</div></div>
<div class="modal" id="wzModal"><div class="sheet wz">
 <button class="x" data-close>×</button>
 <div class="wz-top"><div class="wz-bar"><i id="wzBar"></i></div><small id="wzStep">Step 1 of 4</small></div>
 <div class="wz-pane" data-step="1"><h3>What are we building?</h3><p class="sub">Pick everything that applies.</p><div class="opts-grid" id="wzSvc"></div>
  <div class="field" id="otherBox" hidden><label for="wzOther">Tell us what else</label><input id="wzOther" placeholder="e.g. boundary wall, carport, ceilings"></div></div>
 <div class="wz-pane" data-step="2" hidden><h3>About the property</h3><p class="sub">So we can send the right team.</p><div class="opts-grid" id="wzType"></div>
  <div class="field" id="typeOtherBox" hidden><label for="wzTypeOther">What kind of property?</label><input id="wzTypeOther"></div>
  <div class="field"><label for="wzArea">Suburb or town</label><input id="wzArea" placeholder="e.g. Midrand, Centurion, Polokwane"></div></div>
 <div class="wz-pane" data-step="3" hidden><h3>When would you like to start?</h3><p class="sub">Choose one.</p><div class="opts-grid" id="wzWhen"></div>
  <div class="field"><label for="wzNotes">Anything else? (optional)</label><textarea id="wzNotes" rows="3" placeholder="Size, plans you already have, budget range..."></textarea></div></div>
 <div class="wz-pane" data-step="4" hidden><h3>Where can we reach you?</h3><p class="sub">Then send it on WhatsApp or email.</p>
  <div class="field"><label for="wzName">Your name</label><input id="wzName" autocomplete="name"></div>
  <div class="field"><label for="wzPhone">Phone number</label><input id="wzPhone" type="tel" autocomplete="tel"></div>
  <div class="field"><label>Your request</label><div class="summary" id="wzSum"></div></div>
  <div class="send-row"><a class="btn btn-wa" id="wzWa" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn btn-line" id="wzMail" target="_blank" rel="noopener">Send by email</a></div></div>
 <div class="wz-err" id="wzErr"></div>
 <div class="wz-nav"><button class="btn btn-line" id="wzBack">Back</button><button class="btn btn-light" id="wzNextBtn">Continue <span class="ar">${AR}</span></button></div>
</div></div>
<div class="lb" id="lb" role="dialog" aria-label="Photo viewer">
 <div class="lb-stage" id="lbStage"><img id="lbImg" alt=""></div>
 <div class="lb-cap" id="lbCap"></div>
 <button class="lb-close" id="lbClose" aria-label="Close">×</button>
 <button class="lb-nav lb-prev" id="lbPrev" aria-label="Previous">‹</button>
 <button class="lb-nav lb-next" id="lbNext" aria-label="Next">›</button>
 <div class="lb-zoom"><button id="zOut" aria-label="Zoom out">−</button><span id="zPct">100%</span><button id="zIn" aria-label="Zoom in">+</button></div>
</div>
<div class="toast" id="toast"></div>`);

/* ---------- smooth scroll ---------- */
let lenis=null;
const NOLENIS='.modal,.sheet,#mmenu,.lb';
$$(NOLENIS).forEach(el=>el.setAttribute('data-lenis-prevent',''));
if(window.Lenis&&!RM){lenis=new Lenis({lerp:.09,smoothWheel:true,prevent:n=>!!(n&&n.closest&&n.closest(NOLENIS))});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
const stopScroll=()=>{lenis?lenis.stop():document.body.style.overflow='hidden'};
const startScroll=()=>{lenis?lenis.start():document.body.style.overflow=''};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:-40,duration:1.4}):t.scrollIntoView({behavior:'smooth'})});

/* ---------- curtain: intro + page transitions ---------- */
const curtain=$('#curtain');
const first=!sessionStorage.getItem('rk');sessionStorage.setItem('rk','1');
function lift(){root.classList.add('lift');setTimeout(()=>{root.classList.remove('cover','lift');$$('[data-manual]').forEach(el=>el.classList.add('in'))},350)}
if(curtain&&root.classList.contains('cover')){if(first&&!RM){requestAnimationFrame(()=>curtain.classList.add('play'));setTimeout(lift,1500)}else setTimeout(lift,60)}
else $$('[data-manual]').forEach(el=>el.classList.add('in'));
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
 const href=a.getAttribute('href');if(!/^[\w-]+\.html(#.*)?$/.test(href)||!curtain||RM)return;
 e.preventDefault();curtain.classList.remove('play');curtain.classList.add('from-below');void curtain.offsetWidth;curtain.classList.remove('from-below');curtain.classList.add('leave');
 setTimeout(()=>location.href=href,620);
});
addEventListener('pageshow',e=>{if(e.persisted&&curtain){curtain.classList.remove('leave');root.classList.remove('cover')}});

/* ---------- nav ---------- */
const nav=$('#nav');let lastY=0;
function onScrollNav(y){nav.classList.toggle('scrolled',y>40);if(!$('.modal.open')&&!$('#mmenu.open'))nav.classList.toggle('hide',y>700&&y>lastY);lastY=y}
$('#menuBtn').onclick=()=>{$('#mmenu').classList.add('open');stopScroll()};
$('#mmClose').onclick=()=>{$('#mmenu').classList.remove('open');startScroll()};

/* ---------- split headings ---------- */
$$('[data-split]').forEach(el=>{
 const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.append(p);return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=p;w.append(i);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};
 walk(el);$$('.w > span',el).forEach((s,i)=>s.style.transitionDelay=(i*55)+'ms');
});
root.classList.add('js');

/* ---------- reveals ---------- */
const vh=()=>innerHeight;
$$('.rv,.clip').forEach(el=>{if(el.getBoundingClientRect().top>vh()*.92)el.classList.add('pre')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.clip,[data-split]:not([data-manual]),#fWord').forEach(el=>io.observe(el));

/* ---------- scroll-linked effects ---------- */
const statement=$('.statement');let sw=[];
if(statement){statement.innerHTML=statement.textContent.trim().split(/\s+/).map(w=>`<span class="sw">${w}</span>`).join(' ');sw=$$('.sw',statement)}
const par=$$('[data-speed]');
const steps=$('.steps');
function onScroll(){
 const y=scrollY,h=root.scrollHeight-innerHeight;
 $('#prog').style.transform=`scaleX(${h>0?y/h:0})`;onScrollNav(y);
 if(sw.length){const r=statement.getBoundingClientRect();const p=clamp((vh()*.85-r.top)/(r.height+vh()*.25));const n=Math.round(p*sw.length);sw.forEach((s,i)=>s.classList.toggle('on',i<n))}
 if(!RM)par.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh()+200)return;const c=r.top+r.height/2-vh()/2;el.style.transform=`translate3d(0,${(-c*parseFloat(el.dataset.speed)).toFixed(1)}px,0)`});
 if(steps){const r=steps.getBoundingClientRect();steps.style.setProperty('--p',clamp((vh()*.6-r.top)/r.height)*100+'%');$$('.stp',steps).forEach(s=>s.classList.toggle('lit',s.getBoundingClientRect().top<vh()*.6))}
 hscroll();story();
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{sizeH();onScroll()});

/* ---------- blueprint lens on heroes ---------- */
$$('[data-lens]').forEach(hero=>{
 const media=$('.hero-media',hero),src=$('img',media).getAttribute('src'),pos=$('img',media).style.objectPosition||'';
 $('.hero-shade',hero).insertAdjacentHTML('afterend',`<div class="hero-media" style="pointer-events:none"><div class="layer bp"><img src="${src}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:${pos};transform:scale(1.02)"></div></div><div class="lens-ring"><span>X 0000 · Y 0000</span></div>`);
 const bpImg=$('.bp img',hero),realImg=$('img',media),ring=$('.lens-ring span',hero);
 const set=(x,y)=>{hero.style.setProperty('--lx',x+'px');hero.style.setProperty('--ly',y+'px');hero.style.setProperty('--lxp',x+'px');hero.style.setProperty('--lyp',y+'px');ring.textContent=`X ${pad(Math.round(x)).padStart(4,'0')} · Y ${pad(Math.round(y)).padStart(4,'0')} · 1:100`};
 const sync=()=>{bpImg.style.transform=getComputedStyle(realImg).transform==='none'?'':getComputedStyle(realImg).transform};
 if(HOVER){hero.addEventListener('pointermove',e=>{if(e.target.closest('.btn,a,button'))return hero.classList.remove('lens-on');const r=hero.getBoundingClientRect();set(e.clientX-r.left,e.clientY-r.top);hero.classList.add('lens-on');sync()});
  hero.addEventListener('pointerleave',()=>hero.classList.remove('lens-on'))}
 else if(!RM){hero.style.setProperty('--lr','110px');let t0=performance.now();hero.classList.add('lens-on');
  const drift=t=>{const r=hero.getBoundingClientRect();if(r.bottom>0){const k=(t-t0)/1000;set(r.width*(.5+.3*Math.sin(k*.45)),r.height*(.38+.16*Math.sin(k*.7+1)));sync()}requestAnimationFrame(drift)};requestAnimationFrame(drift)}
});

/* ---------- home: horizontal services ---------- */
const hsSec=$('.hscroll'),hsTrack=$('#hsTrack');let hsDist=0;
if(hsTrack){
 hsTrack.innerHTML=SERVICES.map((s,i)=>`<a class="hcard" href="services.html#${s.id}" data-cursor="View"><img loading="lazy" src="images/${s.img}" alt="${s.n}"><span class="num">${pad(i+1)} / ${SERVICES.length}</span><span class="tag">${s.tag}</span><div class="bd"><h3>${s.n}</h3><p>${s.t}</p><span class="go">Explore ${AR}</span></div></a>`).join('')+
  `<div class="hcard end"><span class="num" style="position:static">All services</span><div><h3>Need more than one trade?</h3><p style="max-height:none;opacity:1;margin:14px 0 24px;color:var(--md)">That's the point. One team, from foundation to finishes.</p><a class="btn btn-light btn-sm" href="services.html">See all services <span class="ar">${AR}</span></a></div></div>`;
}
function sizeH(){if(!hsSec)return;if(innerWidth<=860){hsSec.style.height='';hsDist=0;hsTrack.style.transform='';return}hsDist=Math.max(0,hsTrack.scrollWidth-innerWidth);hsSec.style.height=(innerHeight+hsDist)+'px'}
let hsCur=-1;
function hsActive(p){
 const cards=$$('.hcard:not(.end)',hsTrack);if(!cards.length)return;
 const cw=cards[0].getBoundingClientRect().width,padL=parseFloat(getComputedStyle(hsTrack).paddingLeft)||0,vw=hsTrack.parentElement.getBoundingClientRect().width;
 const fx=padL+cw/2+(vw-padL*2-cw)*p;let best=0,bd=1e9;
 cards.forEach((c,i)=>{const r=c.getBoundingClientRect();const d=Math.abs(r.left+r.width/2-fx);if(d<bd){bd=d;best=i}});
 if(best===hsCur)return;hsCur=best;cards.forEach((c,i)=>c.classList.toggle('on',i===best));
 const c=$('#hsCount');if(c){c.innerHTML=`<b class="hc-n" key="${best}">${pad(best+1)}</b><span> / ${SERVICES.length}</span><em>${SERVICES[best].n}</em><i style="--hp:${(best+1)/SERVICES.length}"></i>`}
}
function hscroll(){if(!hsSec)return;if(!hsDist){hsActive(hsTrack.scrollWidth>hsTrack.clientWidth?clamp(hsTrack.scrollLeft/(hsTrack.scrollWidth-hsTrack.clientWidth)):0);return}const r=hsSec.getBoundingClientRect();const p=clamp(-r.top/hsDist);hsTrack.style.transform=`translate3d(${-p*hsDist}px,0,0)`;hsActive(p)}
if(hsTrack)hsTrack.addEventListener('scroll',()=>{if(!hsDist)hscroll()},{passive:true});
addEventListener('load',()=>{sizeH();onScroll()});sizeH();

/* ---------- marquee ---------- */
if($('#mq')){const w=SERVICES.map(s=>`<span>${s.n}</span>`).join('');$('#mq').innerHTML=w+w}

/* ---------- sectors ---------- */
$$('.sector').forEach(s=>{const on=()=>{$$('.sector').forEach(x=>x.classList.toggle('on',x===s))};s.addEventListener(HOVER?'mouseenter':'click',on);s.addEventListener('click',on)});

/* ---------- services page ---------- */
if($('#srows')){
 $('#chips').innerHTML=SERVICES.map(s=>`<a href="#${s.id}">${s.n}</a>`).join('');
 $('#srows').innerHTML=SERVICES.map((s,i)=>`<article class="srow" id="${s.id}">
  <div class="s-img clip" data-lb="${s.n}" data-cursor="View"><img loading="lazy" src="images/${s.img}" alt="${s.n}"></div>
  <div class="rv"><span class="s-big">${pad(i+1)}</span><span class="label">${s.tag}</span><h2 style="margin-top:14px">${s.n}</h2><p class="lead muted">${s.t}</p>
  <ul>${s.pts.map((p,j)=>`<li>${p}<span>${pad(j+1)}</span></li>`).join('')}</ul>
  <button class="btn btn-dark" data-quote="${s.n}">Quote ${s.n.toLowerCase()} <span class="ar">${AR}</span></button></div></article>`).join('');
 const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('#chips a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));const a=$(`#chips a[href="#${e.target.id}"]`);a&&a.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}}),{rootMargin:'-45% 0px -50% 0px'});
 $$('.srow').forEach(r=>cio.observe(r));
 $$('#srows .rv,#srows .clip').forEach(el=>{if(el.getBoundingClientRect().top>vh()*.92)el.classList.add('pre');io.observe(el)});
}

/* ---------- process page: sticky story ---------- */
const storyImgs=$$('.story-media img');
function story(){if(!storyImgs.length)return;let cur=0;$$('.story-steps .stp').forEach((s,i)=>{if(s.getBoundingClientRect().top<vh()*.55)cur=i});storyImgs.forEach((im,i)=>im.classList.toggle('on',i===cur));const n=$('.sm-n');if(n)n.textContent=pad(cur+1)}

/* ---------- projects page ---------- */
const GAL=[['hd/background1.jpg','builds'],['hd/bricklayering1.jpg','structure'],['hd/plastering1.jpg','finishes'],['hd/renovating2.jpg','builds'],['hd/waterprooing.jpg','structure'],['hd/paving.jpg','outdoor'],['hd/project_managemnet.jpg','builds'],['hd/plumbing.jpg','services'],['hd/plastering2.jpg','finishes'],['hd/office_partition.jpg','finishes'],['hd/electrification.jpg','services']]
 .map(([f,cat])=>{const s=SERVICES.find(x=>x.img===f);return{src:'images/'+f,cap:s?s.n:'Riakona build',cat}});
if($('#gal')){$('#gal').innerHTML=GAL.map((g,i)=>`<button class="rv" data-gi="${i}" data-cat="${g.cat}" data-cursor="View"><img loading="lazy" src="${g.src}" alt="${g.cap}"><span>${g.cap}<small>${pad(i+1)}</small></span></button>`).join('');
 $$('#gal .rv').forEach(el=>{if(el.getBoundingClientRect().top>vh()*.92)el.classList.add('pre');io.observe(el)});
 $('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;$$('#gal [data-gi]').forEach(g=>g.classList.toggle('hide',f!=='all'&&g.dataset.cat!==f));lenis&&lenis.resize()};
 $('#gal').onclick=e=>{const b=e.target.closest('[data-gi]');if(!b)return;const vis=$$('#gal [data-gi]:not(.hide)').map(x=>GAL[+x.dataset.gi]);openLB(vis,vis.indexOf(GAL[+b.dataset.gi]))};}

/* ---------- FAQ smooth accordions ---------- */
$$('.faq details').forEach(d=>{const s=$('summary',d),a=$('.ans',d);
 s.addEventListener('click',e=>{e.preventDefault();if(d.open){a.style.height=a.scrollHeight+'px';requestAnimationFrame(()=>a.style.height='0px');setTimeout(()=>{d.open=false;a.style.height=''},500)}
  else{d.open=true;const h=a.scrollHeight;a.style.height='0px';requestAnimationFrame(()=>a.style.height=h+'px');setTimeout(()=>a.style.height='',520)}})});

/* ---------- team (about) ---------- */
const TEAM=[
 {n:'Reatile Tladi',r:'Marketing Director',img:'hd/team-reatile.jpg',pos:'50% 20%',e:'reatile@riakonaconstruction.co.za',p:'071 305 8043',t:'Leads the team in developing and implementing strategies to increase sales and achieve business goals.'},
 {n:'Funani Lindani Malovhele',r:'Marketing Executive',img:'hd/team-lindani.jpg',pos:'50% 30%',zoom:1.7,e:'Lindani@riakonaconstruction.co.za',p:'066 228 9554',t:'Develops strategies and campaigns to promote our services, shape our public image and build strong relationships with stakeholders.'},
 {n:'Sebabatso Chepape',r:'Brand Strategist',img:'hd/team-sebabatso.jpg',pos:'50% 22%',e:'Sebabatso@riakonaconstruction.co.za',p:'068 544 4641',t:'Runs our social media strategy to build brand presence and engage with customers across all platforms.'}
];
const tPh=m=>`<div class="m-ph"><img loading="lazy" src="images/${m.img}" alt="${m.n}" style="object-position:${m.pos};${m.zoom?`transform-origin:${m.pos};scale:${m.zoom}`:''}"><span class="role">${m.r}</span></div>`;
if($('#team')){
 $('#team').innerHTML=TEAM.map((m,i)=>`<button class="member rv" data-tm="${i}" data-cursor="Meet">${tPh(m)}<h3>${m.n}</h3><p>${m.t}</p><span class="go">Contact ${m.n.split(' ')[0]} ${AR}</span></button>`).join('');
 $$('#team .rv').forEach(el=>{if(el.getBoundingClientRect().top>vh()*.92)el.classList.add('pre');io.observe(el)});
 document.body.insertAdjacentHTML('beforeend','<div class="modal" id="tmModal"><div class="sheet tm-sheet"><button class="x" data-close>×</button><div id="tmBody"></div></div></div>');
 $('#team').onclick=e=>{const b=e.target.closest('[data-tm]');if(!b)return;const m=TEAM[+b.dataset.tm],f=m.n.split(' ')[0];
  $('#tmBody').innerHTML=`<div class="tm-top">${tPh(m)}<div class="info"><span class="label">${m.r}</span><h3>${m.n}</h3><p>${m.t}</p></div></div>
  <div class="tm-acts"><button class="btn btn-light" data-phone="${m.p}" data-who="${m.n}">Call ${f}</button>
  <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/27${m.p.replace(/\D/g,'').slice(1)}?text=${encodeURIComponent('Hi '+f+', I would like to find out more about a building project with Riakona Construction.')}">WhatsApp</a>
  <a class="btn btn-line" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=${m.e}&su=${encodeURIComponent('Enquiry for '+f)}">Email</a></div>`;openModal($('#tmModal'))};
 if(HOVER)$$('.member').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(1000px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
}

/* ---------- cursor pill + magnetic buttons ---------- */
if(HOVER&&!RM){const cur=$('#cur');let cx=0,cy=0,tx=0,ty=0;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const t=e.target.closest&&e.target.closest('[data-cursor]');if(t&&!t.closest('.modal')){cur.textContent=t.dataset.cursor;cur.classList.add('on')}else cur.classList.remove('on')});
 const loop=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(loop)};loop();
 $$('.hero .btn,.cta .btn,.next-page .ar').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
}

/* ---------- modals ---------- */
function openModal(m){const s=m.querySelector('.sheet');if(s)s.scrollTop=0;m.classList.add('open');stopScroll();$('#dial').classList.remove('open')}
function closeModal(m){m.classList.remove('open');if(!$('.modal.open'))startScroll()}
document.addEventListener('click',e=>{const m=e.target.closest('.modal');if(m&&(e.target===m||e.target.closest('[data-close]')))closeModal(m)});
const toast=t=>{const el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800)};

/* ---------- whatsapp / phone / dial ---------- */
const waLink=(t='Hi Riakona Construction, I would like to find out more about a building project.')=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
$$('[data-wa]').forEach(a=>{if(a.tagName==='A'){a.href=waLink();a.target='_blank';a.rel='noopener'}else a.onclick=()=>open(waLink(),'_blank')});
let curNum='082 960 4913';
function openPhone(num,who){curNum=num||'082 960 4913';const intl='27'+curNum.replace(/\D/g,'').slice(1);
 $('#phWho').textContent=who?'Talk to '+who:'Talk to Riakona';$('#phNum').textContent=curNum;$('#phCall').href='tel:+'+intl;
 $('#phWa').href=`https://wa.me/${intl}?text=${encodeURIComponent('Hi'+(who?' '+who.split(' ')[0]:' Riakona Construction')+', I would like to find out more about a building project.')}`;
 $$('.modal.open').forEach(m=>m.classList.remove('open'));$('#mmenu').classList.remove('open');openModal($('#phoneModal'))}
document.addEventListener('click',e=>{const p=e.target.closest('[data-phone]');if(p){e.preventDefault();openPhone(p.dataset.phone,p.dataset.who)}});
$('#copyNum').onclick=async()=>{try{await navigator.clipboard.writeText(curNum);toast('Number copied')}catch{toast(curNum)}};
$('#dialBtn').onclick=()=>$('#dial').classList.toggle('open');
document.addEventListener('click',e=>{if(!e.target.closest('#dial'))$('#dial').classList.remove('open')});

/* ---------- quote wizard ---------- */
const W={step:1,svc:new Set(),type:'',when:''};
const TYPES=['Home','Office or shop','Industrial site','Public sector project','Other'];
const WHEN=['As soon as possible','Within 1 to 3 months','In 3 to 6 months','Just planning for now'];
const optBtn=(v,single)=>`<button type="button" class="opt ${single?'single':''}" data-v="${v}">${v}</button>`;
$('#wzSvc').innerHTML=[...SERVICES.map(s=>s.n),'Other'].map(v=>optBtn(v)).join('');
$('#wzType').innerHTML=TYPES.map(v=>optBtn(v,1)).join('');
$('#wzWhen').innerHTML=WHEN.map(v=>optBtn(v,1)).join('');
function syncOpts(){$$('#wzSvc .opt').forEach(b=>b.classList.toggle('on',W.svc.has(b.dataset.v)));$$('#wzType .opt').forEach(b=>b.classList.toggle('on',W.type===b.dataset.v));$$('#wzWhen .opt').forEach(b=>b.classList.toggle('on',W.when===b.dataset.v));$('#otherBox').hidden=!W.svc.has('Other');$('#typeOtherBox').hidden=W.type!=='Other'}
$('#wzSvc').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;const v=b.dataset.v;W.svc.has(v)?W.svc.delete(v):W.svc.add(v);syncOpts();if(v==='Other'&&W.svc.has(v))$('#wzOther').focus()};
$('#wzType').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;W.type=b.dataset.v;syncOpts();if(W.type==='Other')$('#wzTypeOther').focus()};
$('#wzWhen').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;W.when=b.dataset.v;syncOpts()};
function buildMsg(){const svcs=[...W.svc].map(v=>v==='Other'?'Other: '+($('#wzOther').value.trim()||'not specified'):v);const type=W.type==='Other'?'Other: '+($('#wzTypeOther').value.trim()||'not specified'):W.type;
 const L=['Hi Riakona Construction, I would like a quote.','','Services: '+svcs.join(', '),'Property: '+type];if($('#wzArea').value.trim())L.push('Area: '+$('#wzArea').value.trim());L.push('Start: '+W.when);if($('#wzNotes').value.trim())L.push('Notes: '+$('#wzNotes').value.trim());L.push('','Name: '+($('#wzName').value.trim()||'-'),'Phone: '+($('#wzPhone').value.trim()||'-'));return L.join('\n')}
function refreshSend(){const m=buildMsg();$('#wzSum').textContent=m;$('#wzWa').href=waLink(m);$('#wzMail').href=GMAIL+'&su='+encodeURIComponent('Quote request')+'&body='+encodeURIComponent(m)}
['#wzName','#wzPhone'].forEach(s=>$(s).addEventListener('input',refreshSend));
function goStep(n){W.step=n;const wzs=$('#wzModal .sheet');if(wzs)wzs.scrollTo({top:0,behavior:'smooth'});$$('.wz-pane').forEach(p=>p.hidden=+p.dataset.step!==n);$('#wzBar').style.width=n*25+'%';$('#wzStep').textContent=`Step ${n} of 4`;$('#wzErr').textContent='';$('#wzBack').style.visibility=n===1?'hidden':'visible';$('#wzNextBtn').hidden=n===4;if(n===4)refreshSend()}
$('#wzNextBtn').onclick=()=>{const s=W.step,err=t=>$('#wzErr').textContent=t;
 if(s===1&&!W.svc.size)return err('Pick at least one service.');if(s===1&&W.svc.has('Other')&&!$('#wzOther').value.trim())return err('Tell us what the "Other" service is.');
 if(s===2&&!W.type)return err('Choose the type of property.');if(s===2&&W.type==='Other'&&!$('#wzTypeOther').value.trim())return err('Tell us what kind of property it is.');
 if(s===3&&!W.when)return err('Choose when you would like to start.');goStep(s+1)};
$('#wzBack').onclick=()=>goStep(Math.max(1,W.step-1));
function openWizard(pre){W.svc.clear();if(pre&&byName(pre))W.svc.add(pre);W.type='';W.when='';syncOpts();goStep(1);$('#mmenu').classList.remove('open');openModal($('#wzModal'))}
document.addEventListener('click',e=>{const q=e.target.closest('[data-quote]');if(q){e.preventDefault();openWizard(q.dataset.quote)}});
if(location.hash==='#quote')openWizard();
window.openWizard=openWizard;

/* ---------- lightbox ---------- */
const lb=$('#lb'),lbImg=$('#lbImg'),lbStage=$('#lbStage');let LB=[],li=0,sc=1,tx=0,ty=0;
function apply(){lbImg.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`;$('#zPct').textContent=Math.round(sc*100)+'%'}
function reset(){sc=1;tx=0;ty=0;apply()}
function zoomAt(ns,cx,cy){ns=clamp(ns,1,5);const r=lbImg.getBoundingClientRect(),ox=r.left-tx,oy=r.top-ty,px=(cx-ox-tx)/sc,py=(cy-oy-ty)/sc;tx=cx-ox-px*ns;ty=cy-oy-py*ns;sc=ns;if(sc===1){tx=0;ty=0}apply()}
const center=()=>{const r=lbImg.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function show(i){li=(i+LB.length)%LB.length;lbImg.src=LB[li].src;$('#lbCap').innerHTML=`${LB[li].cap}<small>${pad(li+1)} / ${pad(LB.length)}</small>`;reset();$('#lbPrev').hidden=$('#lbNext').hidden=LB.length<2}
function openLB(list,i){LB=list;lb.classList.add('open');stopScroll();show(Math.max(0,i))}
window.openLB=openLB;
function closeLB(){lb.classList.remove('open');startScroll()}
$('#lbClose').onclick=closeLB;$('#lbPrev').onclick=()=>show(li-1);$('#lbNext').onclick=()=>show(li+1);
$('#zIn').onclick=()=>zoomAt(sc*1.4,...center());$('#zOut').onclick=()=>zoomAt(sc/1.4,...center());
lbStage.addEventListener('click',e=>{if(e.target===lbStage)closeLB()});
lb.addEventListener('wheel',e=>{e.preventDefault();zoomAt(sc*(e.deltaY<0?1.15:1/1.15),e.clientX,e.clientY)},{passive:false});
lbImg.addEventListener('dblclick',e=>zoomAt(sc>1?1:2.5,e.clientX,e.clientY));
const P=new Map();let st=null,pinch=null,lastTap=0;
lbImg.addEventListener('pointerdown',e=>{lbImg.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===1){st={x:e.clientX,y:e.clientY,tx,ty};lbImg.classList.add('drag')}if(P.size===2){const[a,b]=[...P.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:sc}}});
lbImg.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2&&pinch){const[a,b]=[...P.values()];zoomAt(pinch.s*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d,(a.x+b.x)/2,(a.y+b.y)/2)}else if(P.size===1&&st&&sc>1){tx=st.tx+e.clientX-st.x;ty=st.ty+e.clientY-st.y;apply()}});
function up(e){if(!P.has(e.pointerId))return;P.delete(e.pointerId);lbImg.classList.remove('drag');if(P.size<2)pinch=null;
 if(P.size===0&&st){const dx=e.clientX-st.x,dy=e.clientY-st.y;if(sc===1&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)&&LB.length>1)show(li+(dx<0?1:-1));else if(e.pointerType==='touch'&&Math.abs(dx)<10&&Math.abs(dy)<10){const n=Date.now();if(n-lastTap<300){zoomAt(sc>1?1:2.5,e.clientX,e.clientY);lastTap=0}else lastTap=n}st=null}}
lbImg.addEventListener('pointerup',up);lbImg.addEventListener('pointercancel',up);lbImg.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
 if(lb.classList.contains('open')){if(e.key==='Escape')closeLB();else if(e.key==='ArrowRight')show(li+1);else if(e.key==='ArrowLeft')show(li-1);else if(e.key==='+'||e.key==='=')zoomAt(sc*1.4,...center());else if(e.key==='-')zoomAt(sc/1.4,...center());else if(e.key==='0')reset();return}
 if(e.key==='Escape'){$$('.modal.open').forEach(closeModal);$('#dial').classList.remove('open');if($('#mmenu.open')){$('#mmenu').classList.remove('open');startScroll()}}});
const SVC_LB=SERVICES.map(s=>({src:'images/'+s.img,cap:s.n}));
document.addEventListener('click',e=>{const p=e.target.closest('[data-lb]');if(p)openLB(SVC_LB,SVC_LB.findIndex(x=>x.cap===p.dataset.lb))});

onScroll();
