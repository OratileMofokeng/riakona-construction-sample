/* Riakona Construction | 3D build studio (home page) */
const STAGES=[
 {t:'Foundation',s:['New builds','Project management'],img:'hd/project_managemnet.jpg',txt:'Every Riakona build starts on solid ground. The site is set out and the foundation slab is cast to the approved plans.'},
 {t:'Brickwork',s:['Bricklaying'],img:'hd/bricklayering1.jpg',txt:'Skilled bricklayers raise the walls in brick, block or stone, true to the building plans, floor by floor.'},
 {t:'Plumbing & electrical',s:['Plumbing','Electrification'],img:'hd/plumbing.jpg',txt:'Water supply, drainage and electrical systems are run in while the structure is still open.'},
 {t:'Plastering',s:['Plastering'],img:'hd/plastering2.jpg',txt:'Rough brickwork becomes smooth, durable walls, ready for paint.'},
 {t:'Roof & waterproofing',s:['Waterproofing'],img:'hd/waterprooing.jpg',txt:'Roof slabs are sealed with a waterproofing barrier, protecting the structure and everything inside it.'},
 {t:'Interiors & partitions',s:['Office partitioning'],img:'hd/office_partition.jpg',txt:'Openings are glazed and interiors are divided into practical, private spaces.'},
 {t:'Tiling & finishes',s:['Tiling'],img:'hd/plastering1.jpg',txt:'Floors, walls, stone cladding and timber details bring the finishes together for a hard-wearing, polished look.'},
 {t:'Paving & outdoors',s:['Paving','Extensions & renovations'],img:'hd/paving.jpg',txt:'Driveways, walkways and outdoor living go in, with room to grow through a future extension.'},
 {t:'Handover',s:['Project management','New builds'],img:'hd/background1.jpg',txt:'The sun sets, the lights come on. A final walk-through together, and the keys are yours.'}
];
const N=STAGES.length;
const $=s=>document.querySelector(s);
const host=$('#three');
if(host){
const box=$('#studioBox'),pad=n=>String(n).padStart(2,'0');
let stage=-1,playing=false,timer=null,api=null;
box.insertAdjacentHTML('afterbegin','<div class="sky"><i class="d"></i><i class="n"></i><i class="sunball"></i></div>');

/* ---------- panel UI (works even without WebGL) ---------- */
$('#stBars').innerHTML=STAGES.map((s,i)=>`<button data-i="${i}" aria-label="Stage ${i+1}: ${s.t}"></button>`).join('');
function setStage(i,user){
 i=Math.max(0,Math.min(N-1,i));if(i===stage)return;stage=i;const S=STAGES[i];
 $('#stNum').innerHTML=`${pad(i+1)}<small>/${pad(N)}</small>`;$('#stTitle').textContent=S.t;$('#stText').textContent=S.txt;
 $('#stSvc').innerHTML=S.s.map(n=>`<button data-quote="${n}">Quote ${n.toLowerCase()}</button>`).join('');
 $('#stImg').src='images/'+S.img;$('#stImg').alt=S.t;$('#pinTag').textContent=pad(i+1)+' · '+S.t;
 [...$('#stBars').children].forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.toggle('done',j<i)});
 box.classList.toggle('dusk',i>=N-1);
 if(user)stop();api&&api.build(i);
}
function play(){if(stage>=N-1){stage=-1;api&&api.reset()}playing=true;$('#stPlay').textContent='Pause';const tick=()=>{if(!playing)return;if(stage>=N-1){stop();return}setStage(stage+1);timer=setTimeout(tick,2600)};tick()}
function stop(){playing=false;clearTimeout(timer);$('#stPlay').textContent=stage>=N-1?'Replay the build':'Play the build'}
$('#stBars').onclick=e=>{const b=e.target.closest('button');if(b)setStage(+b.dataset.i,true)};
$('#stPrev').onclick=()=>setStage(stage-1,true);$('#stNext').onclick=()=>setStage(stage+1,true);
$('#stPlay').onclick=()=>playing?stop():play();
$('#stThumb').onclick=()=>window.openLB&&window.openLB([{src:'images/'+STAGES[stage].img,cap:STAGES[stage].t}],0);
document.querySelectorAll('.st-mode button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.st-mode button').forEach(x=>x.classList.toggle('on',x===b));const bp=b.dataset.mode==='bp';box.classList.toggle('bpm',bp);api&&api.mode(bp)});
setStage(0);
let started=false;
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!started){started=true;api&&api.reset();stage=-1;setTimeout(play,500)}}),{threshold:.45}).observe(box);

/* ---------- three.js scene ---------- */
(async()=>{
 let THREE,OrbitControls,RoomEnvironment;
 try{THREE=await import('three');({OrbitControls}=await import('three/addons/controls/OrbitControls.js'));({RoomEnvironment}=await import('three/addons/environments/RoomEnvironment.js'))}catch(e){box.classList.add('no3d');return}
 let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){box.classList.add('no3d');return}
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;renderer.outputColorSpace=THREE.SRGBColorSpace;
 host.appendChild(renderer.domElement);host.dataset.cursor='Drag';
 const scene=new THREE.Scene();
 const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.6;
 const C=h=>new THREE.Color(h);
 const FOG_D=C(0xeae3d6),FOG_N=C(0x2b2840);scene.fog=new THREE.Fog(FOG_D.clone(),55,120);
 const cam=new THREE.PerspectiveCamera(30,1,.1,400);cam.position.set(26,15,28);
 const ctl=new OrbitControls(cam,renderer.domElement);
 Object.assign(ctl,{enableDamping:true,dampingFactor:.06,enableZoom:false,enablePan:false,minPolarAngle:.45,maxPolarAngle:1.36,autoRotate:true,autoRotateSpeed:.5});
 ctl.target.set(0,3,1);
 ctl.addEventListener('start',()=>{ctl.autoRotate=false;clearTimeout(ctl._t)});ctl.addEventListener('end',()=>{ctl._t=setTimeout(()=>ctl.autoRotate=true,4000)});

 /* lights: golden-hour day that turns to dusk at handover */
 const hemi=new THREE.HemisphereLight(0xdfe9ff,0xeadcc4,1.0);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff1dc,3.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:90});sun.shadow.bias=-.0003;sun.shadow.normalBias=.02;sun.shadow.radius=3;scene.add(sun);scene.add(sun.target);
 const SUN_D={c:C(0xfff1dc),p:new THREE.Vector3(16,24,12),i:3.1},SUN_N={c:C(0xff8a4c),p:new THREE.Vector3(24,5,4),i:.7};
 const HEMI_D={s:C(0xdfe9ff),g:C(0xeadcc4),i:1.0},HEMI_N={s:C(0x5d63a6),g:C(0x3a2f3a),i:.28};

 /* canvas textures */
 const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
 const rnd=(a)=>Math.random()*a;
 const brickT=tex(256,256,(g,w,h)=>{g.fillStyle='#ddd2c4';g.fillRect(0,0,w,h);const bh=32,bw=64;for(let y=0;y<h;y+=bh)for(let x=-(y/bh%2)*bw/2;x<w;x+=bw){const v=rnd(26)-13;g.fillStyle=`rgb(${182+v},${88+v*.6},${60+v*.4})`;g.fillRect(x+3,y+3,bw-6,bh-6)}});
 const tileT=tex(256,256,(g,w,h)=>{g.fillStyle='#cfc9bf';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){const v=rnd(8);g.fillStyle=`rgb(${240-v},${236-v},${229-v})`;g.fillRect(x+1.5,y+1.5,61,61)}});
 const paveT=tex(256,256,(g,w,h)=>{g.fillStyle='#a59a89';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=(y/32%2)*16;x<w;x+=32){const v=rnd(22);g.fillStyle=`rgb(${208-v},${193-v},${168-v})`;g.fillRect(x+1.5,y+1.5,29,29)}});
 const stoneT=tex(256,256,(g,w,h)=>{g.fillStyle='#6d655b';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=18)for(let x=-rnd(40);x<w;){const bw=30+rnd(50),v=rnd(46);g.fillStyle=`rgb(${150+v},${134+v*.9},${110+v*.8})`;g.fillRect(x+1,y+1,bw-2,16);x+=bw}});
 const woodT=tex(256,256,(g,w,h)=>{g.fillStyle='#7a4a2a';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const v=rnd(30);g.fillStyle=`rgb(${146+v},${96+v*.6},${62+v*.4})`;g.fillRect(x+1.5,0,13,h);g.fillStyle='rgba(90,50,25,.18)';for(let k=0;k<6;k++)g.fillRect(x+2+rnd(10),rnd(h),1,30+rnd(60))}});
 const rep=(t,x,y)=>{const c=t.clone();c.needsUpdate=true;c.repeat.set(x,y);return c};

 const std=o=>new THREE.MeshStandardMaterial(o);
 const M={
  concrete:std({color:0xb9b4ab,roughness:.95}),
  plinth:std({color:0x3b3c42,roughness:.8}),
  plaster:std({color:0xf7f3ec,roughness:.88}),
  fascia:std({color:0xfdfbf7,roughness:.7}),
  slab:std({color:0xbdb8ae,roughness:.9}),
  frame:std({color:0x2a2c31,roughness:.35,metalness:.6}),
  membrane:std({color:0x2c37c4,roughness:.5,metalness:.05}),
  roof:std({color:0x9b968e,roughness:.95}),
  glass:new THREE.MeshPhysicalMaterial({color:0xa9c3d8,roughness:.04,metalness:.9,transparent:true,opacity:.82,envMapIntensity:1.6,emissive:0xffae5c,emissiveIntensity:0}),
  pipe:std({color:0x3b5bff,roughness:.35,metalness:.2}),
  wire:std({color:0xf9cf16,roughness:.4,emissive:0x5a4400}),
  wood:std({map:rep(woodT,1,1),roughness:.65}),
  lawn:std({color:0x7fae4f,roughness:1}),
  lawn2:std({color:0x6c9c42,roughness:1}),
  leaf:std({color:0x86b35a,roughness:.85,flatShading:true}),
  leaf2:std({color:0x5f9446,roughness:.85,flatShading:true}),
  trunk:std({color:0x6b4c32,roughness:1}),
  coping:std({color:0xf1ebdf,roughness:.6}),
  water:new THREE.MeshPhysicalMaterial({color:0x3fb8dc,roughness:.03,metalness:.1,clearcoat:1,transparent:true,opacity:.92,emissive:0x0d6f93,emissiveIntensity:.15}),
  bollard:std({color:0x2a2c31,roughness:.4,metalness:.5,emissive:0xffb066,emissiveIntensity:0}),
  ground:std({color:0xe3dccf,roughness:1})
 };
 const G_D=C(0xe3dccf),G_N=C(0x3a3546);
 const bpFill=new THREE.MeshBasicMaterial({color:0x8fa6ff,transparent:true,opacity:.1,depthWrite:false,fog:false});
 const bpLine=new THREE.LineBasicMaterial({color:0xdce6ff,transparent:true,opacity:.85,fog:false});
 const bpLineHot=new THREE.LineBasicMaterial({color:0xf9cf16,fog:false});
 const rlLine=new THREE.LineBasicMaterial({color:0x1b1c22,transparent:true,opacity:.16});

 const recs=[];let bpMode=false;
 const house=new THREE.Group();scene.add(house);
 function add(geo,mat,x,y,z,st,opt={}){
  const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=opt.shadow!==false;m.receiveShadow=true;
  const e=new THREE.LineSegments(new THREE.EdgesGeometry(geo,20),rlLine);m.add(e);
  house.add(m);const r={m,e,st,real:mat,base:m.position.clone(),wall:!!opt.wall,plain:!!opt.plain,after:opt.after||null,edge:opt.edge!==false&&!opt.wall,shown:false,t:1,delay:opt.delay||0,drop:opt.drop??4,shadow:opt.shadow!==false};
  e.visible=r.edge;m.visible=false;recs.push(r);return m;
 }
 const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
 const cyl=(r,h,s=16)=>new THREE.CylinderGeometry(r,r,h,s);
 function brickMat(w,h){return std({map:rep(brickT,w/1.6,h/1.6),roughness:.9})}
 function wall(axis,len,h,th,cx,cy,cz,holes,st,delay){
  const xs=[0,len];holes.forEach(o=>{xs.push(o[0],o[1])});const u=[...new Set(xs)].sort((a,b)=>a-b);
  for(let k=0;k<u.length-1;k++){const a=u[k],b=u[k+1],w=b-a;if(w<.01)continue;const mid=(a+b)/2;
   const hole=holes.find(o=>mid>o[0]&&mid<o[1]);const segs=hole?[[0,hole[2]],[hole[3],h]]:[[0,h]];
   segs.forEach(([y0,y1])=>{const hh=y1-y0;if(hh<.01)return;const off=mid-len/2;
    add(axis==='x'?B(w,hh,th):B(th,hh,w),brickMat(w,hh),axis==='x'?cx+off:cx,cy+y0+hh/2,axis==='x'?cz:cz+off,st,{wall:true,delay:delay+(y0/h)*.25+k*.03})});
   if(hole){const off=mid-len/2,gh=hole[3]-hole[2],px=axis==='x'?cx+off:cx,pz=axis==='x'?cz:cz+off;
    add(axis==='x'?B(w,gh,.05):B(.05,gh,w),M.glass,px,cy+hole[2]+gh/2,pz,5,{shadow:false,edge:false,delay:k*.04,drop:0});
    // slim anthracite frame: sill, head and jambs, plus a mullion on wide panes
    const fx=(fw,fh,dx,dy)=>add(axis==='x'?B(fw,fh,th+.06):B(th+.06,fh,fw),M.frame,axis==='x'?px+dx:px,cy+dy,axis==='x'?pz:pz+dx,5,{delay:k*.04,drop:0,edge:false});
    fx(w+.1,.09,0,hole[2]+.045);fx(w+.1,.09,0,hole[3]-.045);fx(.08,gh,-w/2+.04,hole[2]+gh/2);fx(.08,gh,w/2-.04,hole[2]+gh/2);
    if(w>2.6)for(let q=1;q<Math.round(w/1.6);q++)fx(.06,gh,-w/2+q*w/Math.round(w/1.6),hole[2]+gh/2)}
  }
 }

 /* ground */
 const ground=new THREE.Mesh(new THREE.CircleGeometry(160,96),M.ground);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

 /* 0 foundation */
 add(B(12.2,.5,8.2),M.concrete,-.5,.25,0,0,{drop:2,after:[6,M.plinth]});
 add(B(12.6,.12,8.6),M.slab,-.5,.06,0,0,{drop:0,delay:.05,after:[6,M.plinth]});
 /* 1 brickwork */
 const GY=.5,GH=3.2,T=.28;
 wall('x',11.8,GH,T,-.5,GY,3.86,[[1.2,2.4,0,2.5],[3.6,9.4,.6,2.7]],1,0);
 wall('x',11.8,GH,T,-.5,GY,-3.86,[[4,7.6,1,2.5]],1,.05);
 wall('z',7.44,GH,T,-6.26,GY,0,[[2.6,4.8,1,2.5]],1,.1);
 wall('z',7.44,GH,T,5.26,GY,0,[[2.4,5,1,2.5]],1,.15);
 add(B(12.4,.28,8.4),M.slab,-.5,GY+GH+.14,0,1,{delay:.5,after:[3,M.fascia]});
 const UY=GY+GH+.28,UH=3;
 wall('x',8.6,UH,T,-2.1,UY,3.06,[[.8,3.4,.8,2.5],[4.4,7.8,.8,2.5]],1,.6);
 wall('x',8.6,UH,T,-2.1,UY,-3.56,[[3.4,5.2,1,2.4]],1,.65);
 wall('z',6.34,UH,T,-6.26,UY,-.25,[],1,.7);
 wall('z',6.34,UH,T,2.06,UY,-.25,[[2,4.3,.9,2.4]],1,.75);
 /* 2 plumbing & electrical */
 [[-4.8,-3.4],[-1.2,-3.4],[3.8,-3.4]].forEach(([x,z],i)=>add(cyl(.09,GH,12),M.pipe,x,GY+GH/2,z,2,{delay:i*.1,edge:false}));
 add(B(9.2,.14,.14),M.pipe,-.6,GY+.25,-3.4,2,{delay:.3,edge:false});
 add(cyl(.09,UH,12),M.pipe,-4.8,UY+UH/2,-3.1,2,{delay:.35,edge:false});
 [[-5.9,1],[-5.9,-1.6],[4.9,1.4]].forEach(([x,z],i)=>add(B(.06,GH*.85,.06),M.wire,x,GY+GH*.45,z,2,{delay:.4+i*.08,edge:false}));
 add(B(.12,.06,5.4),M.wire,-5.9,GY+GH*.88,0,2,{delay:.6,edge:false});
 add(B(.5,.7,.2),M.frame,4.9,GY+1.6,-3.5,2,{delay:.7});
 /* 4 roof + waterproofing (finished roof screed replaces the blue membrane at the finishes stage) */
 add(B(9.4,.34,7.4),M.slab,-2.1,UY+UH+.17,-.25,4,{after:[4,M.fascia]});
 add(B(9.0,.07,7.0),M.membrane,-2.1,UY+UH+.375,-.25,4,{delay:.35,drop:1,edge:false,after:[6,M.roof]});
 add(B(4.1,.07,8.2),M.membrane,4.1,GY+GH+.31,0,4,{delay:.45,drop:1,edge:false,after:[6,M.roof]});
 [[3.37,9.4,.16],[-3.87,9.4,.16]].forEach(([z,w,d],i)=>add(B(w,.42,d),M.fascia,-2.1,UY+UH+.55,z,4,{delay:.5+i*.05}));
 [[-6.72,7.4],[2.52,7.4]].forEach(([x,d],i)=>add(B(.16,.42,d),M.fascia,x,UY+UH+.55,-.25,4,{delay:.55+i*.05}));
 /* 5 interiors & partitions */
 [[-.6,-1.2],[-.6,1.2]].forEach(([x,z],i)=>{add(B(.05,2.6,2.2),M.glass,x,GY+1.35,z,5,{delay:.2+i*.1,shadow:false,edge:false});add(B(.1,2.6,.1),M.frame,x,GY+1.35,z+1.1,5,{delay:.2+i*.1})});
 add(B(4.2,2.6,.1),M.plaster,2.6,GY+1.35,-.8,5,{delay:.4,plain:true});
 /* 6 tiling & finishes: porcelain floors, stone feature, cedar timber */
 add(B(11.2,.04,7.2),std({map:rep(tileT,7,4.5),roughness:.25,envMapIntensity:1.2}),-.5,GY+.02,0,6,{drop:1,shadow:false,edge:false});
 add(B(3.2,.18,1.8),std({map:rep(tileT,3,1.6),roughness:.3}),-3.5,.09,4.95,6,{delay:.15});
 add(B(1.5,7.7,1.1),std({map:rep(stoneT,1,4.6),roughness:.85}),2.9,3.85,3.55,6,{delay:.3});
 add(B(1.9,.12,1.5),M.frame,2.9,7.72,3.55,6,{delay:.5});
 add(B(1.2,2.5,.1),std({map:rep(woodT,.6,1.2),roughness:.6}),-4.6,GY+1.25,4.06,6,{delay:.35});
 add(B(1.0,2.6,.08),std({map:rep(woodT,.55,1.3),roughness:.6}),-2.5,UY+1.45,3.24,6,{delay:.4});
 add(B(3.2,.12,2.2),std({map:rep(woodT,1.6,1),roughness:.6}),-3.4,GY+GH+.2,4.35,6,{delay:.45});
 /* 7 outdoors: pavers, lawn, pool, deck, trees, garden lights, extension ghost */
 add(B(5.6,.08,8.6),std({map:rep(paveT,3,5),roughness:.85}),2.6,.04,8.6,7,{drop:1,shadow:false,edge:false});
 add(B(1.6,.08,6),std({map:rep(paveT,1,3.5),roughness:.85}),-3.5,.04,8.9,7,{drop:1,delay:.1,shadow:false,edge:false});
 add(B(5.8,.06,9),M.lawn,-9,.03,4.2,7,{drop:0,delay:.15,shadow:false,edge:false});
 add(B(4.3,.06,8.4),M.lawn2,-1.2,.03,8.6,7,{drop:0,delay:.2,shadow:false,edge:false});
 add(B(6.2,.06,10),M.lawn,8.6,.03,-.4,7,{drop:0,delay:.2,shadow:false,edge:false});
 add(B(4.4,.26,6.8),M.coping,8.6,.13,-.4,7,{delay:.25});
 add(B(3.6,.06,6.0),M.water,8.6,.24,-.4,7,{delay:.35,drop:0,shadow:false,edge:false});
 add(B(1.1,.12,6.8),std({map:rep(woodT,3,.6),roughness:.6}),5.85,.06,-.4,7,{delay:.3});
 [[-9.6,6.8,0],[-7.6,1.8,1],[11.6,4.6,0],[-1.2,11,1],[11.4,-5.2,1]].forEach(([x,z,k],i)=>{add(cyl(.14,1.3,8),M.trunk,x,.65,z,7,{delay:.3+i*.08,edge:false});add(new THREE.IcosahedronGeometry(1.15,1),k?M.leaf2:M.leaf,x,2.05,z,7,{delay:.38+i*.08,edge:false})});
 [[-.55,5.4],[-.55,8.4],[-.55,11.4],[5.75,5.4],[5.75,8.4],[5.75,11.4]].forEach(([x,z],i)=>add(cyl(.08,.6,10),M.bollard,x,.3,z,7,{delay:.5+i*.04,edge:false}));
 const ext=new THREE.Group();ext.position.set(-9.3,0,-1.8);
 const eg=B(4.6,3.6,4.2);const em=new THREE.Mesh(eg,new THREE.MeshBasicMaterial({color:0xe1261c,transparent:true,opacity:.07,depthWrite:false}));em.position.y=1.8;
 const el=new THREE.LineSegments(new THREE.EdgesGeometry(eg),new THREE.LineDashedMaterial({color:0xe1261c,dashSize:.35,gapSize:.2}));el.computeLineDistances();el.position.y=1.8;
 ext.add(em,el);ext.visible=false;scene.add(ext);
 recs.push({m:ext,e:null,st:7,real:null,base:ext.position.clone(),shown:false,t:1,delay:.6,drop:0,ghost:true});
 /* 8 handover: interior + garden lights */
 const warm=[[-.5,2.2,0,40],[3.2,2.2,1.4,26],[-2,5.6,0,34],[8.6,.6,-.4,0]].map(([x,y,z,i])=>{const l=new THREE.PointLight(i?0xffb35c:0x5fd4ff,0,i?14:8,1.5);l.position.set(x,y,z);l.userData.max=i||14;scene.add(l);return l});

 const PIN=[[-.5,.6,4.2],[-5.6,2.6,3.9],[-4.8,2.2,-3.4],[5.3,2.2,2],[-2.1,7.5,-.25],[-.6,2,1.2],[2.9,6,4.1],[8.6,.4,-.4],[-.5,5,3.2]].map(a=>new THREE.Vector3(...a));

 function matFor(r,i){let m=r.real;if(r.wall&&i>=3)m=M.plaster;if(r.after&&i>=r.after[0])m=r.after[1];return m}
 function apply(r){if(r.ghost)return;
  if(bpMode){r.m.material=bpFill;r.e.visible=true;r.e.material=r.st===stage?bpLineHot:bpLine;r.m.castShadow=false}
  else{r.m.material=matFor(r,stage);r.e.visible=r.edge;r.e.material=rlLine;r.m.castShadow=r.shadow}}
 function applyAll(){recs.forEach(apply);ground.visible=!bpMode;scene.fog=bpMode?null:fog}
 const fog=scene.fog;
 let lightsTarget=0,lights=0;
 api={
  build(i){recs.forEach(r=>{const want=r.st<=i;if(want&&!r.shown){r.shown=true;r.done=false;r.t=0;r.m.scale.setScalar(.001);r.m.visible=true}else if(!want&&r.shown){r.shown=false;r.m.visible=false}});
   let k=0;recs.forEach(r=>{clearTimeout(r.pt);if(r.ghost)return;if(bpMode)return apply(r);const tgt=matFor(r,i);if(r.m.material===tgt)return;
    if(r.wall&&i===3)r.pt=setTimeout(()=>{r.m.material=tgt},(k++)*18);else r.m.material=tgt});
   lightsTarget=i>=8?1:0},
  reset(){recs.forEach(r=>{r.shown=false;r.m.visible=false});lightsTarget=0},
  mode(b){bpMode=b;applyAll()}
 };
 api.build(stage);applyAll();

 /* render loop */
 const pin=$('#pin'),v=new THREE.Vector3();let vis=true,last=performance.now();
 new IntersectionObserver(es=>es.forEach(e=>vis=e.isIntersecting)).observe(box);
 const ease=t=>1-Math.pow(1-t,3);
 function size(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.setLength(w<500?62:w<860?52:46);if(w>860)cam.setViewOffset(w,h,-w*.17,0,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix()}
 new ResizeObserver(size).observe(host);size();
 function frame(now){requestAnimationFrame(frame);if(!vis)return;const dt=Math.min(.05,(now-last)/1000);last=now;
  recs.forEach(r=>{if(r.shown&&!r.done){r.t+=dt;const d=Math.max(0,Math.min(1,(r.t-r.delay)/.8)),e=ease(d);
   r.m.position.y=r.base.y+(1-e)*r.drop;r.m.scale.setScalar(.001+e*.999);if(d>=1)r.done=true}});
  lights+=(lightsTarget-lights)*Math.min(1,dt*1.4);const l=lights;
  sun.color.lerpColors(SUN_D.c,SUN_N.c,l);sun.position.lerpVectors(SUN_D.p,SUN_N.p,l);sun.intensity=SUN_D.i+(SUN_N.i-SUN_D.i)*l;
  hemi.color.lerpColors(HEMI_D.s,HEMI_N.s,l);hemi.groundColor.lerpColors(HEMI_D.g,HEMI_N.g,l);hemi.intensity=HEMI_D.i+(HEMI_N.i-HEMI_D.i)*l;
  scene.environmentIntensity=.6-.45*l;fog.color.lerpColors(FOG_D,FOG_N,l);M.ground.color.lerpColors(G_D,G_N,l);
  warm.forEach(p=>p.intensity=l*p.userData.max);M.glass.emissiveIntensity=l*1.15;M.bollard.emissiveIntensity=l*4;M.water.emissiveIntensity=.15+l*.9;
  ctl.update();renderer.render(scene,cam);
  v.copy(PIN[Math.max(0,stage)]);v.project(cam);const w=host.clientWidth,h=host.clientHeight;
  pin.style.transform=`translate(${(v.x+1)/2*w}px,${(1-v.y)/2*h}px)`;pin.style.opacity=v.z<1?1:0;
 }
 requestAnimationFrame(frame);
})();
}
