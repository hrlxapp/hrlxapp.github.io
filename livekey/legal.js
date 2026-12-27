/* Same LiveKey wallpaper renderer as support; legal pages share its appearance preference. */
const catalog=JSON.parse(document.getElementById("locale-data").textContent);
const match=v=>{if(!v)return null;v=v.toLowerCase();return Object.keys(catalog).find(k=>k.toLowerCase()===v)||Object.keys(catalog).find(k=>k.toLowerCase().split("-")[0]===v.split("-")[0])||null};
let saved;try{saved=localStorage.getItem("hrlx-global-lang")}catch{}
const lang=match(new URLSearchParams(location.search).get("lang"))||match(location.hash.slice(1))||match(saved)||(navigator.languages||[navigator.language]).map(match).find(Boolean)||"en";
const m=catalog[lang],label=m.labels,sections=m.sections,kind=document.body.dataset.kind;
document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
document.title=(kind==="privacy"?label[0]:label[1])+" | LiveKey";
document.querySelectorAll("[data-label]").forEach(el=>el.textContent=label[Number(el.dataset.label)]);
document.querySelectorAll("[data-heading]").forEach(el=>el.textContent=sections[Number(el.dataset.heading)][0]);
document.querySelectorAll("[data-copy]").forEach(el=>el.textContent=sections[Number(el.dataset.copy)][1]);
document.querySelectorAll("[data-fact]").forEach(el=>el.textContent=m.facts[Number(el.dataset.fact)]);
document.getElementById("locale-name").textContent=m.name;document.getElementById("locale-label").setAttribute("aria-label",label[4]);document.querySelector(".options").setAttribute("aria-label",label[4]);
document.querySelectorAll(".options a").forEach(a=>{if(a.lang===lang)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
document.querySelectorAll("a[data-local]").forEach(a=>{const url=new URL(a.getAttribute("href"),location.origin);url.searchParams.set("lang",lang);a.href=url.pathname+url.search+url.hash});
// Port of the original hand-drawn LiveKeyAppPattern path vocabulary and placement.
const paths={
keyboard:"M-15 -12H15Q19 -12 19 -8V8Q19 12 15 12H-15Q-19 12 -19 8V-8Q-19 -12 -15 -12Z"+Array.from({length:18},(_,i)=>{const x=-15+(i%6)*5.3,y=-8+Math.floor(i/6)*5;return "M"+x+" "+y+"h3.4v3.1h-3.4Z"}).join("")+"M-8 8h16",
microphone:"M0 -16a5 5 0 0 1 5 5V2a5 5 0 0 1 -10 0v-13a5 5 0 0 1 5 -5ZM-10 -2V2Q-10 12 0 12Q10 12 10 2V-2M0 12V17M-6 17H6M-5 -8H-1M-5 -3H-1",
calculator:"M-7 -16H7Q12 -16 12 -11V11Q12 16 7 16H-7Q-12 16 -12 11V-11Q-12 -16 -7 -16ZM-8 -12H8V-5H-8ZM-8 2H-2M-5 -1V5M3 2H8M-8 8L-2 14M-8 14L-2 8M3 9H8M3 13H8",
headphones:"M-15 3V-2Q-15 -16 0 -16Q15 -16 15 -2V3M-13 0H-11Q-8 0 -8 3V11Q-8 14 -11 14H-13Q-16 14 -16 11V3Q-16 0 -13 0ZM11 0H13Q16 0 16 3V11Q16 14 13 14H11Q8 14 8 11V3Q8 0 11 0ZM12 14Q12 17 2 17",
translate:"M-12 -13H1Q6 -13 6 -8V3Q6 8 1 8H-12Q-17 8 -17 3V-8Q-17 -13 -12 -13ZM3 -2H13Q17 -2 17 2V10Q17 14 13 14H3Q-1 14 -1 10V2Q-1 -2 3 -2ZM-13 2L-6 -9L0 2M-10 -2H-3M3 3H13M8 0V3M4 6L12 12M12 5L4 12",
message:"M-12 -12Q-17 -12 -17 -7V6Q-17 11 -12 11V17L-3 11H12Q17 11 17 6V-7Q17 -12 12 -12ZM-8 -1a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M-1 -1a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M6 -1a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
paperPlane:"M-17 -10L17 -15L4 15L-3 3Z M-3 3L17 -15",
heart:"M0 13C-31 -5 -12 -22 0 -6C12 -22 31 -5 0 13Z",
sparkle:"M0 -16L4 -4L15 0L4 4L0 16L-4 4L-15 0L-4 -4Z",
clipboard:"M-13 -11Q-13 -15 -9 -15H9Q13 -15 13 -11V13Q13 17 9 17H-9Q-13 17 -13 13ZM-6 -18H6V-12H-6ZM-7 -6H7M-7 0H7M-7 6H7M-7 12H7",
pencil:"M-15 15L-11 4L10 -17L17 -10L-4 11Z M-11 4L-4 11M5 -12L12 -5",
emoji:"M15 0a15 15 0 1 0 -30 0a15 15 0 1 0 30 0M-6 -4h2M4 -4h2M-7 4Q0 15 7 4",
photo:"M-12 -12H12Q17 -12 17 -7V8Q17 13 12 13H-12Q-17 13 -17 8V-7Q-17 -12 -12 -12ZM10 -4a3 3 0 1 0 -6 0a3 3 0 1 0 6 0M-16 9L-6 -2L3 7L10 2L16 9",
music:"M-5 10V-12L14 -16V6M-5 -6L14 -10M-5 11a5 5 0 1 0 -10 0a5 5 0 1 0 10 0M14 7a5 5 0 1 0 -10 0a5 5 0 1 0 10 0",
leaf:"M-14 16Q0 0 13 -16M-5 6Q-21 6 -17 -8Q-5 -8 -5 6M3 -4Q3 -19 17 -20Q21 -4 3 -4",
palette:"M0 -16C-24 -16 -24 16 -2 16Q6 16 4 9Q2 5 10 5C25 5 18 -16 0 -16ZM-10 -7h2M0 -9h2M9 -5h2M-13 3h2",
shield:"M0 -17L14 -11V1Q14 12 0 17Q-14 12 -14 1V-11ZM-6 0L-1 5L7 -5",
wallet:"M-15 -10H15V12H-15ZM-15 -10V-14H11V-10M15 -3H5Q0 -3 0 2Q0 7 5 7H15M6 2h1",
help:"M16 0a16 16 0 1 0 -32 0a16 16 0 1 0 32 0M-6 -6Q-6 -13 0 -13Q9 -13 7 -6Q6 -3 2 -1Q0 1 0 5M0 10h.1"
};
const names=Object.keys(paths).slice(0,15),motifs=names.map(n=>new Path2D(paths[n]));
const palettes={spectrum:["#ed47b7","#9876f2","#00cbea"],mint:["#61e5b1","#36d5c4","#16d0db"],pastel:["#ee9bc9","#c3a4eb","#8baef5"],amber:["#f28a68","#e6a775","#e7ce78"]};
const mod=(x,d)=>(x%d+d)%d;
function pattern(canvas,w,h,theme,scale=1,strength=.32,dpr=1){
canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);const c=canvas.getContext("2d");c.scale(dpr,dpr);c.clearRect(0,0,w,h);
const stepX=70*scale,stepY=57*scale,gradient=c.createLinearGradient(0,0,w,h);palettes[theme].forEach((hex,i)=>gradient.addColorStop(i/2,hex));c.strokeStyle="#fff";c.lineCap="round";c.lineJoin="round";c.globalAlpha=strength;
for(let r=-1;r<Math.ceil(h/stepY)+1;r++){for(let col=-1;col<Math.ceil(w/stepX)+1;col++){const n=r*127+col*53;const x=(col+.5)*stepX+(mod(n*19+13,23)-11+(r%2===0?0:15))*scale,y=(r+.5)*stepY+(mod(n*11+7,19)-9)*scale,s=[.70,.92,1.04,.79,1.12][mod(n,5)]*scale,a=(mod(n*13,35)-17)*Math.PI/180;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.lineWidth=Math.max(.75,1.15*scale)/s;c.stroke(motifs[mod(n*7+r*3,motifs.length)]);c.restore();c.beginPath();c.ellipse(x+24*scale+.85*scale,y+18*scale+.85*scale,.85*scale,.85*scale,0,0,2*Math.PI);c.lineWidth=Math.max(.75,1.15*scale);c.stroke()}}c.globalAlpha=1;c.globalCompositeOperation="source-in";c.fillStyle=gradient;c.fillRect(0,0,w,h);c.globalCompositeOperation="destination-over";c.fillStyle="#000";c.fillRect(0,0,w,h);c.globalCompositeOperation="source-over";
}
let theme="spectrum";try{const v=localStorage.getItem("livekey-support-appearance");if(palettes[v])theme=v}catch{}
const wall=document.getElementById("wallpaper");function redraw(){pattern(wall,window.innerWidth,window.innerHeight,theme,1,.32,Math.min(devicePixelRatio||1,2));document.querySelectorAll(".swatch").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.theme===theme)))}
let raf;window.addEventListener("resize",()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(redraw)},{passive:true});
document.querySelectorAll(".swatch").forEach(b=>{pattern(b.querySelector("canvas"),130,100,b.dataset.theme,.66,.86);b.addEventListener("click",()=>{theme=b.dataset.theme;try{localStorage.setItem("livekey-support-appearance",theme)}catch{}redraw()})});redraw();
document.querySelectorAll(".glyph").forEach(c=>{const ctx=c.getContext("2d");ctx.translate(16,16);ctx.scale(.76,.76);ctx.strokeStyle="#fff";ctx.lineWidth=2.35;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke(new Path2D(paths[c.dataset.icon]))});
