gsap.registerPlugin(ScrollTrigger);

const products = [
  {id:1,name:"GeForce RTX 4060 Ti",cat:"GPU",price:54999,tag:"16GB GDDR6",image:"assets/rtx4060ti.svg"},
  {id:2,name:"Ryzen 7 7800X3D",cat:"CPU",price:33999,tag:"8C / 16T",image:"assets/ryzen7800x3d.svg"},
  {id:3,name:"Orbit DDR5 32GB",cat:"RAM",price:6999,tag:"6000 MT/s",image:"assets/orbit-ddr5.svg"},
  {id:4,name:"Orbit NVMe 1TB",cat:"Storage",price:6499,tag:"PCIe 4.0",image:"assets/orbit-nvme.svg"},
  {id:5,name:"Orbit Frost AIO 240",cat:"Cooling",price:4999,tag:"240mm",image:"assets/orbit-frost.svg"},
  {id:6,name:"Orbit X Glass Pro",cat:"Case",price:8999,tag:"Tempered glass",image:"assets/orbit-case.svg"},
  {id:7,name:"Orbit Mech K75",cat:"Keyboard",price:7499,tag:"Hot-swap",image:"assets/orbit-mech.svg"},
  {id:8,name:"Orbit Pulse M2",cat:"Mouse",price:3499,tag:"26K sensor",image:"assets/orbit-pulse.svg"},
  {id:9,name:"Orbit Echo H7",cat:"Headset",price:5999,tag:"7.1 surround",image:"assets/orbit-echo.svg"},
  {id:10,name:"Orbit Control Pad",cat:"Controller",price:3999,tag:"Hall effect",image:"assets/orbit-control.svg"},
  {id:11,name:"Orbit Vision 27",cat:"Monitor",price:24999,tag:"180Hz QHD",image:"assets/orbit-vision.svg"},
  {id:12,name:"Orbit Stream Cam",cat:"Webcam",price:4999,tag:"1080p60",image:"assets/orbit-cam.svg"}
];

const cart = [];
const wishlist = new Set();
const money = n => "₹" + n.toLocaleString("en-IN");

function svgArt(cat) {
  const common = `fill="none" stroke="rgba(120,220,255,.9)" stroke-width="2"`;
  if (cat==="GPU") return `<svg viewBox="0 0 240 100"><rect x="30" y="23" width="180" height="54" rx="9" fill="rgba(78,91,130,.22)" stroke="rgba(120,220,255,.4)"/><circle cx="88" cy="50" r="15" ${common}/><circle cx="152" cy="50" r="15" ${common}/><path d="M42 73h156" stroke="rgba(120,220,255,.45)"/></svg>`;
  if (cat==="CPU") return `<svg viewBox="0 0 240 100"><rect x="77" y="22" width="86" height="56" rx="5" fill="rgba(155,116,255,.18)" stroke="rgba(180,160,255,.8)"/><rect x="91" y="35" width="58" height="30" rx="3" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.25)"/><path d="M77 10v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12M77 78v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12" stroke="rgba(150,190,255,.45)"/></svg>`;
  if (cat==="RAM") return `<svg viewBox="0 0 240 100"><rect x="33" y="36" width="174" height="28" rx="5" fill="rgba(101,216,255,.11)" stroke="rgba(101,216,255,.65)"/><path d="M48 42h140M48 57h140" stroke="rgba(255,255,255,.17)"/><circle cx="58" cy="30" r="3" fill="rgba(115,255,205,.85)"/><circle cx="72" cy="30" r="3" fill="rgba(115,255,205,.55)"/></svg>`;
  if (cat==="Storage") return `<svg viewBox="0 0 240 100"><rect x="45" y="28" width="150" height="44" rx="8" fill="rgba(101,216,255,.08)" stroke="rgba(101,216,255,.6)"/><path d="M59 39h93M59 49h120M59 59h64" stroke="rgba(255,255,255,.28)"/></svg>`;
  if (cat==="Cooling") return `<svg viewBox="0 0 240 100"><circle cx="120" cy="50" r="31" fill="rgba(101,216,255,.08)" stroke="rgba(101,216,255,.65)"/><circle cx="120" cy="50" r="8" ${common}/><path d="M120 18c10 10 13 18 0 25 13 6 18 14 0 25 0-18-7-28-14-25 0-14 5-21 14-25z" fill="rgba(155,116,255,.14)" stroke="rgba(155,116,255,.6)"/></svg>`;
  if (cat==="Keyboard") return `<svg viewBox="0 0 240 100"><rect x="22" y="28" width="196" height="45" rx="9" fill="rgba(120,130,180,.1)" stroke="rgba(120,220,255,.55)"/><path d="M39 41h162M39 53h162M39 65h162" stroke="rgba(255,255,255,.2)"/></svg>`;
  if (cat==="Mouse") return `<svg viewBox="0 0 240 100"><path d="M120 18c24 0 39 18 39 37s-15 28-39 28-39-9-39-28 15-37 39-37z" fill="rgba(101,216,255,.08)" stroke="rgba(101,216,255,.7)"/><path d="M120 20v25M107 47h26" stroke="rgba(255,255,255,.23)"/></svg>`;
  if (cat==="Headset") return `<svg viewBox="0 0 240 100"><path d="M75 60v-18c0-25 19-37 45-37s45 12 45 37v18" fill="none" stroke="rgba(155,116,255,.65)" stroke-width="7"/><rect x="57" y="55" width="27" height="23" rx="8" fill="rgba(101,216,255,.12)" stroke="rgba(101,216,255,.7)"/><rect x="156" y="55" width="27" height="23" rx="8" fill="rgba(101,216,255,.12)" stroke="rgba(101,216,255,.7)"/></svg>`;
  if (cat==="Controller") return `<svg viewBox="0 0 240 100"><path d="M67 70c-8-13-6-42 10-44 9-2 16 5 23 8h40c8-3 14-10 23-8 16 2 18 31 10 44-5 8-14 5-19-5l-6-10h-46l-6 10c-5 10-14 13-19 5z" fill="rgba(101,216,255,.08)" stroke="rgba(101,216,255,.65)"/><path d="M90 49v16M82 57h16M148 51h4M159 59h4" stroke="rgba(255,255,255,.35)" stroke-width="3"/></svg>`;
  if (cat==="Monitor") return `<svg viewBox="0 0 240 100"><rect x="44" y="18" width="152" height="51" rx="6" fill="rgba(101,216,255,.08)" stroke="rgba(101,216,255,.62)"/><path d="M108 78h24M120 69v9" stroke="rgba(255,255,255,.28)" stroke-width="3"/></svg>`;
  if (cat==="Webcam") return `<svg viewBox="0 0 240 100"><rect x="67" y="32" width="106" height="36" rx="10" fill="rgba(101,216,255,.08)" stroke="rgba(101,216,255,.6)"/><circle cx="120" cy="50" r="12" ${common}/><path d="M92 72h56" stroke="rgba(255,255,255,.2)"/></svg>`;
  return `<svg viewBox="0 0 240 100"><rect x="55" y="24" width="130" height="52" rx="10" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.24)"/></svg>`;
}

function card(p){
 return `<article class="product-card" data-cat="${p.cat}">
   <div class="product-art"><img src="${p.image || 'assets/orbit-nvme.svg'}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>
   <div class="pcopy"><div><h4>${p.name}</h4><p>${p.tag} • 4.8★</p></div><div class="price">${money(p.price)}</div></div>
   <div class="mini-actions"><button class="add" data-add="${p.id}">Add to Cart</button><button data-wish="${p.id}">♡</button><button data-view="${p.id}">View</button></div>
 </article>`;
}
function renderGrids(){
 document.getElementById("componentGrid").innerHTML = products.filter(p=>["GPU","CPU","RAM","Storage","Cooling","Case"].includes(p.cat)).map(card).join("");
 document.getElementById("peripheralGrid").innerHTML = products.filter(p=>["Keyboard","Mouse","Headset","Controller"].includes(p.cat)).map(card).join("");
 document.getElementById("shopGrid").innerHTML = products.slice(5,11).map(card).join("");
}
renderGrids();

function updateCounts(){
 document.getElementById("cartCount").textContent = cart.reduce((a,i)=>a+i.qty,0);
 document.getElementById("wishCount").textContent = wishlist.size;
}
function toast(msg){
 const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(window.tt); window.tt=setTimeout(()=>t.classList.remove("show"),1800);
}
function addToCart(id, qty=1){
 const p=products.find(x=>x.id===id); const row=cart.find(x=>x.id===id);
 if(row) row.qty+=qty; else cart.push({id,qty});
 updateCounts(); renderCart(); toast(`${p.name} added to cart`);
}
function renderCart(){
 const el=document.getElementById("cartItems");
 if(!cart.length){el.innerHTML='<p style="color:#8792a8;font-size:12px">Your cart is empty.</p>'; document.getElementById("cartTotal").textContent="₹0"; return;}
 let total=0;
 el.innerHTML=cart.map((item,idx)=>{ const p=products.find(x=>x.id===item.id); total+=p.price*item.qty; return `<div class="cart-row"><div><h4>${p.name}</h4><p>${money(p.price)} × ${item.qty}</p></div><div class="cart-controls"><button data-dec="${idx}">−</button><span>${item.qty}</span><button data-inc="${idx}">+</button></div></div>`}).join("");
 document.getElementById("cartTotal").textContent=money(total);
}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]"); if(add) addToCart(+add.dataset.add);
 const wish=e.target.closest("[data-wish]"); if(wish){ const id=+wish.dataset.wish; wishlist.has(id)?wishlist.delete(id):wishlist.add(id); updateCounts(); toast(wishlist.has(id)?"Added to wishlist":"Removed from wishlist");}
 const view=e.target.closest("[data-view]"); if(view){ const p=products.find(x=>x.id===+view.dataset.view); openModal(`<p class="eyebrow">${p.cat}</p><h3>${p.name}</h3><p style="color:#95a0b5;line-height:1.7">${p.tag}. Premium OrbitTech demo product with cinematic presentation, front-end cart support and a responsive product interface.</p><div class="price" style="font-size:22px;margin:16px 0">${money(p.price)}</div><button class="btn primary" data-add="${p.id}">Add to Cart</button>`); }
 const dec=e.target.closest("[data-dec]"); if(dec){const row=cart[+dec.dataset.dec]; row.qty--; if(row.qty<=0) cart.splice(+dec.dataset.dec,1); renderCart();updateCounts();}
 const inc=e.target.closest("[data-inc]"); if(inc){cart[+inc.dataset.inc].qty++; renderCart();updateCounts();}
});
document.getElementById("cartBtn").onclick=()=>document.getElementById("cartDrawer").classList.add("open");
document.getElementById("closeCart").onclick=()=>document.getElementById("cartDrawer").classList.remove("open");
document.getElementById("checkoutBtn").onclick=()=>toast("Demo checkout — no real payment is connected.");

document.querySelectorAll(".chip").forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll(".chip").forEach(x=>x.classList.remove("active")); btn.classList.add("active");
 const val=btn.dataset.filter; document.querySelectorAll("#componentGrid .product-card").forEach(c=>c.style.display=(val==="all"||c.dataset.cat===val)?"block":"none");
});

function openModal(html){document.getElementById("modalBody").innerHTML=html;document.getElementById("modal").classList.add("open");}
document.querySelector(".modal-close").onclick=()=>document.getElementById("modal").classList.remove("open");
document.getElementById("modal").onclick=e=>{if(e.target.id==="modal")e.currentTarget.classList.remove("open");};
document.querySelectorAll("[data-modal]").forEach(b=>b.onclick=()=>{
 if(b.dataset.modal==="search") openModal(`<p class="eyebrow">OrbitTech Search</p><h3>Find your gear.</h3><input class="search-box" id="searchInput" placeholder="Try RTX, keyboard, SSD..." autofocus><div id="searchResults" style="margin-top:12px"></div>`);
 else openModal(`<p class="eyebrow">Wishlist</p><h3>${wishlist.size} saved item${wishlist.size===1?"":"s"}.</h3><p style="color:#93a0b6">Wishlist interactions are stored for this session.</p>`);
});
document.addEventListener("input",e=>{
 if(e.target.id!=="searchInput") return; const q=e.target.value.toLowerCase(); document.getElementById("searchResults").innerHTML=products.filter(p=>(p.name+p.cat+p.tag).toLowerCase().includes(q)).slice(0,6).map(p=>`<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line);font-size:12px"><span>${p.name}</span><button class="btn" style="min-height:32px;padding:0 10px" data-add="${p.id}">Add</button></div>`).join("")||'<p style="color:#8390a5;font-size:12px">No products found.</p>';
});

const selects=["cpuSelect","gpuSelect","ramSelect","storageSelect","coolingSelect","caseSelect"].map(id=>document.getElementById(id));
function updateBuild(){
 const total=selects.reduce((sum,s)=>sum+Number(s.value),0);
 document.getElementById("buildPrice").textContent=money(total);
}
selects.forEach(s=>s.addEventListener("change",updateBuild));
updateBuild();
document.getElementById("addBuild").onclick=()=>{
 const total=selects.reduce((sum,s)=>sum+Number(s.value),0);
 cart.push({id:999,qty:1}); updateCounts(); renderCart();
 const idx=cart.length-1; cart[idx].bundle=true; cart[idx].id=999;
 if(!products.some(p=>p.id===999)) products.push({id:999,name:"Orbit Build — Custom PC",cat:"Build",price:total,tag:"Configured build"});
 toast("Custom build added to cart");
 renderGrids();
};

/* -------------------- THREE.JS 3D WORLD -------------------- */
const canvas=document.getElementById("scene");
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.setClearColor(0xeef3f8, 0.0);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0xeaf1f6,0.012);
const camera=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,0.1,500);
camera.position.set(0,2.2,15);
const root=new THREE.Group(); scene.add(root);

scene.add(new THREE.HemisphereLight(0xffffff,0x9db2c7,1.45));
const keyLight=new THREE.PointLight(0x6ad8ff,45,44); keyLight.position.set(5,7,7); scene.add(keyLight);
const fillLight=new THREE.PointLight(0x9078ff,30,38); fillLight.position.set(-7,3,-2); scene.add(fillLight);

const starsGeo=new THREE.BufferGeometry(); const count=1100; const pos=new Float32Array(count*3);
for(let i=0;i<count;i++){ pos[i*3]=(Math.random()-.5)*70; pos[i*3+1]=(Math.random()-.5)*40; pos[i*3+2]=-Math.random()*75; }
starsGeo.setAttribute("position",new THREE.BufferAttribute(pos,3));
const stars=new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0x4b9fd6,size:.045,transparent:true,opacity:.52}));
scene.add(stars);

const grid=new THREE.GridHelper(80,40,0x8aa6ba,0xc9d8e4); grid.position.y=-4; grid.material.transparent=true; grid.material.opacity=.17; scene.add(grid);

function mat(color,metal=.7,rough=.25,em=0){
 return new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough,emissive:em?new THREE.Color(em):0x000000,emissiveIntensity:em?0.9:0});
}
const chrome=mat(0xb7c6d3,.82,.18), dark=mat(0x14263c,.55,.22), glow=mat(0x48b8f1,.45,.2,0x1a8fe2), purple=mat(0x8d79f7,.5,.2,0x6c59d2);

function keyboard(){
 const g=new THREE.Group(); 
 const base=new THREE.Mesh(new THREE.BoxGeometry(6.8,.42,2.4),dark); g.add(base);
 for(let r=0;r<4;r++) for(let c=0;c<13;c++){ const key=new THREE.Mesh(new THREE.BoxGeometry(.36,.18,.36),c%2?chrome:dark); key.position.set(-2.85+c*.47,.32,-.8+r*.48); g.add(key);}
 const bar=new THREE.Mesh(new THREE.BoxGeometry(2.2,.18,.36),glow); bar.position.set(0,.32,1.05); g.add(bar);
 return g;
}
function mouse(){
 const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.SphereGeometry(1,32,18),dark); body.scale.set(.82,.5,1.18); g.add(body);
 const strip=new THREE.Mesh(new THREE.TorusGeometry(.44,.03,8,32,Math.PI),glow); strip.rotation.x=Math.PI/2; strip.position.y=.24; g.add(strip);
 const wheel=new THREE.Mesh(new THREE.BoxGeometry(.16,.12,.28),purple); wheel.position.set(0,.4,.1); g.add(wheel);
 return g;
}
function gpu(){
 const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(5.8,.7,2.2),chrome); g.add(body);
 [-1.6,0,1.6].forEach(x=>{ const fan=new THREE.Mesh(new THREE.CylinderGeometry(.72,.72,.14,32),dark); fan.rotation.z=Math.PI/2; fan.position.set(x,.5,0); g.add(fan); const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.04,8,32),glow); ring.rotation.z=Math.PI/2; ring.position.set(x,.58,0); g.add(ring);});
 return g;
}
function pc(){
 const g=new THREE.Group();
 const shell=new THREE.Mesh(new THREE.BoxGeometry(5.1,7.5,4.2),new THREE.MeshPhysicalMaterial({color:0x0c1422,metalness:.35,roughness:.2,transparent:true,opacity:.42,transmission:.1}));
 g.add(shell);
 const board=new THREE.Mesh(new THREE.BoxGeometry(3.2,.15,3.4),dark); board.position.set(-.1,.2,0); g.add(board);
 const cpu=new THREE.Mesh(new THREE.BoxGeometry(.9,.22,.9),glow); cpu.position.set(-.4,.4,.1); g.add(cpu);
 for(let i=0;i<4;i++){ const ram=new THREE.Mesh(new THREE.BoxGeometry(.18,1.35,.65),purple); ram.position.set(.45+i*.24,1.08,-.3); g.add(ram);}
 const gcard=gpu(); gcard.scale.set(.52,.52,.55); gcard.position.set(.4,-.8,0); gcard.rotation.y=-.08; g.add(gcard);
 const fanMat=new THREE.MeshStandardMaterial({color:0x0a101a,metalness:.4,roughness:.25});
 for(let y=-2.3;y<=2.3;y+=2.3){ const fan=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.16,24),fanMat); fan.rotation.z=Math.PI/2; fan.position.set(1.2,y,1.5); g.add(fan);}
 return g;
}
const models={keyboard:keyboard(),mouse:mouse(),gpu:gpu(),pc:pc()};
const exploded={cpu:new THREE.Group(), ram:new THREE.Group(), fans:new THREE.Group(), gpuCore:new THREE.Group()};
models.keyboard.position.set(0,.1,0); models.mouse.position.set(0,.2,0); models.gpu.position.set(0,.2,0); models.pc.position.set(0,0,0);
// Exploded-view component cloud: parts separate as the build sequence progresses.
const exCPU=new THREE.Mesh(new THREE.BoxGeometry(.9,.25,.9),glow); exCPU.position.set(-.8,1.3,.4);
const exRAM=[-0.15,0.12,0.39,0.66].map(x=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.14,1.35,.55),purple);m.position.set(x,1.1,.7);return m;});
const exGPU=models.gpu.clone(); exGPU.scale.set(.34,.34,.34); exGPU.position.set(1.8,-.9,.6);
const exFan1=new THREE.Mesh(new THREE.CylinderGeometry(.72,.72,.14,24),dark); exFan1.rotation.z=Math.PI/2; exFan1.position.set(-1.9,-2.0,.7);
const exFan2=exFan1.clone(); exFan2.position.x=0;
const exFan3=exFan1.clone(); exFan3.position.x=1.9;
exploded.cpu.add(exCPU); exRAM.forEach(m=>exploded.ram.add(m)); exploded.gpuCore.add(exGPU); exploded.fans.add(exFan1,exFan2,exFan3);
root.add(models.keyboard,models.mouse,models.gpu,models.pc,exploded.cpu,exploded.ram,exploded.gpuCore,exploded.fans);
Object.values(exploded).forEach(g=>g.visible=false);
models.mouse.visible=false; models.gpu.visible=false; models.pc.visible=false;

const rings=[];
for(let i=0;i<6;i++){ const r=new THREE.Mesh(new THREE.TorusGeometry(5+i*1.3,.012,8,80),new THREE.MeshBasicMaterial({color:i%2?0x8f6dff:0x65d8ff,transparent:true,opacity:.24})); r.rotation.x=Math.PI/2.2; r.rotation.y=i*.4; r.position.z=-i*5; scene.add(r); rings.push(r);}
const scrollState={p:0};
const tl=gsap.timeline({scrollTrigger:{trigger:"main",start:"top top",end:"bottom bottom",scrub:1.2}});
tl.to(scrollState,{p:1,duration:1});
gsap.to(keyLight,{x:-4,y:8,z:2,duration:1,ease:"none",scrollTrigger:{trigger:"#components",start:"top bottom",end:"bottom top",scrub:1}});
gsap.to(fillLight,{x:7,y:1,z:-4,duration:1,ease:"none",scrollTrigger:{trigger:"#peripherals",start:"top bottom",end:"bottom top",scrub:1}});

ScrollTrigger.create({trigger:"#home",start:"top top",end:"bottom top",scrub:1.6,onUpdate:self=>{
 const p=self.progress;
 models.keyboard.visible=true; models.mouse.visible=false; models.gpu.visible=false; models.pc.visible=false;
 models.keyboard.rotation.y=p*Math.PI*1.3; models.keyboard.rotation.x=.08+p*.18; models.keyboard.position.x=p*3.2; models.keyboard.position.z=-p*1.5;
 camera.position.x=0+p*1.7; camera.position.z=15-p*3.3; camera.lookAt(models.keyboard.position);
}});
ScrollTrigger.create({trigger:"#components",start:"top bottom",end:"bottom top",scrub:1.6,onUpdate:self=>{
 const p=self.progress;
 models.keyboard.visible=false; models.mouse.visible=false; models.gpu.visible=true; models.pc.visible=false;
 models.gpu.rotation.y=p*Math.PI*2; models.gpu.position.x=-1.3+p*2.6; models.gpu.position.z=-1.5-p*1.6;
 camera.position.set(1.8-p*2.8,2.2+p*1.3,12-p*4.6); camera.lookAt(models.gpu.position);
}});
ScrollTrigger.create({trigger:"#peripherals",start:"top bottom",end:"bottom top",scrub:1.6,onUpdate:self=>{
 const p=self.progress;
 models.keyboard.visible=false; models.mouse.visible=true; models.gpu.visible=false; models.pc.visible=false;
 models.mouse.rotation.y=p*Math.PI*2; models.mouse.position.x=-1.7+p*3.4; models.mouse.position.y=.3+Math.sin(p*Math.PI)*.6; models.mouse.position.z=-2-p*1.2;
 camera.position.set(-1.8+p*3,2.2+p*.5,11-p*4); camera.lookAt(models.mouse.position);
}});
ScrollTrigger.create({trigger:"#builder",start:"top bottom",end:"bottom top",scrub:1.6,onUpdate:self=>{
 const p=self.progress;
 models.keyboard.visible=false; models.mouse.visible=false; models.gpu.visible=false; models.pc.visible=true;
 Object.values(exploded).forEach(g=>g.visible=true);
 models.pc.scale.setScalar(.66+p*.42);
 models.pc.rotation.y=p*Math.PI*1.15;
 models.pc.position.y=-.9+p*1.5;
 models.pc.position.z=-2-p*2.3;

 // Smooth exploded view: components separate early, then float back into the chassis.
 const split=Math.sin(Math.min(p/.68,1)*Math.PI/2);
 exploded.cpu.position.set(-1.8*split,1.0*split,1.4*split);
 exploded.ram.position.set(2.0*split,.6*split,1.8*split);
 exploded.gpuCore.position.set(2.6*split,-1.0*split,2.4*split);
 exploded.fans.position.set(-1.4*split,-1.4*split,1.1*split);
 const settle=Math.max(0,(p-.68)/.32);
 [exploded.cpu,exploded.ram,exploded.gpuCore,exploded.fans].forEach(g=>{
   g.position.multiplyScalar(1-settle);
   g.scale.setScalar(1-.22*settle);
 });
 camera.position.set(2.2-p*4.2,2.8+p*1.1,12-p*4.4);
 camera.lookAt(models.pc.position);
 document.getElementById("assemblyText").textContent=p<.18?"CASE OPEN":p<.38?"COMPONENTS SPLIT":p<.58?"CORE INSTALLED":p<.78?"COMPONENTS LOCKING":"SYSTEM COMPLETE";
}});
ScrollTrigger.create({trigger:"#shop",start:"top bottom",end:"bottom bottom",scrub:1.6,onUpdate:self=>{
 const p=self.progress;
 models.keyboard.visible=true; models.mouse.visible=true; models.gpu.visible=true; models.pc.visible=true;
 const all=[models.keyboard,models.mouse,models.gpu,models.pc];
 all.forEach((o,i)=>{o.position.x=Math.cos(p*Math.PI*2+i*1.57)*(2.5+p*2.3);o.position.z=-3+Math.sin(p*Math.PI*2+i*1.57)*(2.5+p*2.3);o.rotation.y+=.01;});
 models.keyboard.scale.setScalar(.42); models.mouse.scale.setScalar(.55); models.gpu.scale.setScalar(.45); models.pc.scale.setScalar(.42);
 camera.position.set(0,4.5,16-p*5.2); camera.lookAt(0,0,-3);
}});

let mx=0,my=0; addEventListener("pointermove",e=>{mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5);});
function animate(){
 requestAnimationFrame(animate);
 const t=performance.now()*.001;
 stars.rotation.y=t*.005; stars.rotation.x=t*.0015;
 rings.forEach((r,i)=>{r.rotation.z+=.0006*(i+1);r.position.y=Math.sin(t*.35+i)*.25-1.2;});
 if(models.keyboard.visible) models.keyboard.rotation.z=Math.sin(t*.45)*.02;
 if(models.mouse.visible) models.mouse.position.y += Math.sin(t*.8)*.0004;
 if(models.pc.visible) models.pc.children.filter(x=>x.geometry&&x.geometry.type==="CylinderGeometry").forEach((fan,idx)=>fan.rotation.x=t*.8);
 camera.position.x += mx*.25; camera.position.y += -my*.12;
 renderer.render(scene,camera);
}
animate();
addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});

const mainNav=document.querySelector(".nav"), mobile=document.querySelector(".mobile-toggle");
mobile.onclick=()=>mainNav.classList.toggle("open");
const sections=[...document.querySelectorAll(".scene-section")];
const navLinks=[...document.querySelectorAll("nav a")];
const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+en.target.id));}}),{threshold:.55});
sections.forEach(s=>io.observe(s));

setTimeout(()=>document.getElementById("loader").style.display="none",900);
