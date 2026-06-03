// ── Raipur, Chhattisgarh ──
const CG = { lat: 21.2514, lng: 81.6296 };
let maps = {};

function makeIcon(color, emoji) {
  return L.divIcon({
    className: '',
    html: `<div style="background:${color};width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.3);border:3px solid #fff">
             <span style="transform:rotate(45deg);font-size:15px">${emoji}</span>
           </div>`,
    iconSize:[34,34], iconAnchor:[17,34], popupAnchor:[0,-34]
  });
}

function initMaps() {
  if (!maps.home && document.getElementById('home-map')) {
    maps.home = L.map('home-map',{zoomControl:false,attributionControl:false,dragging:false,scrollWheelZoom:false});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(maps.home);
    maps.home.setView([CG.lat,CG.lng],13);
    L.marker([CG.lat,CG.lng],{icon:makeIcon('#F96167','📍')}).addTo(maps.home).bindPopup('<b>📍 Raipur, CG</b><br>Your location').openPopup();
  }
  if (!maps.tracking && document.getElementById('tracking-map')) {
    maps.tracking = L.map('tracking-map',{zoomControl:true,attributionControl:false});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(maps.tracking);
    maps.tracking.setView([CG.lat,CG.lng],14);
    const lm = L.marker([CG.lat,CG.lng],{icon:makeIcon('#6D2E46','🔵')})
      .addTo(maps.tracking).bindPopup('<b>Ayesha</b><br>Live · Raipur, CG');
    let d=0;
    setInterval(()=>{ d+=0.00003; lm.setLatLng([CG.lat+Math.sin(d)*0.001,CG.lng+Math.cos(d)*0.001]); },1000);
  }
  if (!maps.route && document.getElementById('route-map')) {
    maps.route = L.map('route-map',{zoomControl:false,attributionControl:false,dragging:false,scrollWheelZoom:false});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(maps.route);
    const s=[21.2514,81.6296], e=[21.2714,81.6496];
    maps.route.fitBounds([s,e],{padding:[30,30]});
    L.polyline([s,[21.262,81.638],[21.270,81.648],e],{color:'#4CAF50',weight:5}).addTo(maps.route);
    L.polyline([s,[21.258,81.642],[21.268,81.652],e],{color:'#FFA726',weight:3,opacity:.65,dashArray:'6,8'}).addTo(maps.route);
    L.polyline([s,[21.254,81.645],[21.266,81.658],e],{color:'#F44336',weight:3,opacity:.5,dashArray:'6,8'}).addTo(maps.route);
    L.marker(s,{icon:makeIcon('#6D2E46','📍')}).addTo(maps.route);
    L.marker(e,{icon:makeIcon('#4CAF50','🏁')}).addTo(maps.route);
  }
  if (!maps.nearby && document.getElementById('nearby-map')) {
    maps.nearby = L.map('nearby-map',{zoomControl:false,attributionControl:false});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(maps.nearby);
    maps.nearby.setView([CG.lat,CG.lng],14);
    L.marker([CG.lat,CG.lng],{icon:makeIcon('#F96167','📍')}).addTo(maps.nearby).bindPopup('You are here');
    L.marker([21.2540,81.6330],{icon:makeIcon('#1976D2','👮')}).addTo(maps.nearby).bindPopup('<b>Civil Lines Police Station</b><br>0.3 km');
    L.marker([21.2490,81.6380],{icon:makeIcon('#F44336','🏥')}).addTo(maps.nearby).bindPopup('<b>AIIMS Raipur</b><br>1.1 km');
    L.marker([21.2560,81.6210],{icon:makeIcon('#4CAF50','🤝')}).addTo(maps.nearby).bindPopup('<b>SafeHer Volunteer – Sunita</b><br>0.7 km');
  }
}

// ── Navigation ──
function goScreen(id) {
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const t = document.getElementById(id);
  if (t) t.classList.add('active');
  if (id==='screen-sos') startCountdown();
  setTimeout(()=>{
    if (id==='screen-tracking' && maps.tracking) maps.tracking.invalidateSize();
    if (id==='screen-route'    && maps.route)    maps.route.invalidateSize();
    if (id==='screen-nearby'   && maps.nearby)   maps.nearby.invalidateSize();
    initMaps();
  },60);
}

function setNav(el) {
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  el.classList.add('active');
}

// ── SOS Hold with progress ring ──
let sosTimer=null, sosProgress=0, sosRAF=null;
const HOLD_MS=3000;

function startSOSHold(e) {
  e.preventDefault();
  const start=Date.now();
  const circle=document.getElementById('sos-prog-circle');
  const total=390;
  function animate() {
    const elapsed=Date.now()-start;
    sosProgress=Math.min(elapsed/HOLD_MS,1);
    if (circle) circle.style.strokeDashoffset=total-(total*sosProgress);
    if (sosProgress<1) { sosRAF=requestAnimationFrame(animate); }
    else { goScreen('screen-sos'); resetSOSRing(); }
  }
  sosRAF=requestAnimationFrame(animate);
}

function cancelSOSHold() {
  if (sosRAF) cancelAnimationFrame(sosRAF);
  sosRAF=null; sosProgress=0;
  resetSOSRing();
}

function resetSOSRing() {
  const circle=document.getElementById('sos-prog-circle');
  if (circle) circle.style.strokeDashoffset=390;
}

// ── SOS Countdown ──
let countInterval=null;
function startCountdown() {
  let count=3;
  const el=document.getElementById('sos-count');
  if (el) el.textContent=count;
  clearInterval(countInterval);
  countInterval=setInterval(()=>{
    count--;
    if (el) el.textContent=count>0?count:'🚨';
    if (count<=0) clearInterval(countInterval);
  },1000);
}
function cancelSOS() {
  clearInterval(countInterval);
  goScreen('screen-home');
  setNav(document.getElementById('nav-0'));
}

// ── Driver Verify ──
function showDriverCard() {
  const input=document.getElementById('vehicle-input');
  const card =document.getElementById('driver-card');
  if (!input||!card) return;
  if (input.value.trim().length>2) {
    card.classList.add('visible');
    setTimeout(()=>card.scrollIntoView({behavior:'smooth',block:'nearest'}),100);
  } else {
    input.style.outline='2px solid #F96167';
    setTimeout(()=>{input.style.outline='';},1500);
  }
}

// ── Filter Chips (nearby) ──
function setFilter(el, type) {
  document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.nb-item').forEach(item=>{
    item.style.display=(type==='all'||item.classList.contains(type+'-item'))?'flex':'none';
  });
}

// ── Route Selection ──
function selectRoute(card) {
  document.querySelectorAll('.route-card-v2').forEach(c=>{
    c.classList.remove('recommended-v2');
    const chk=c.querySelector('.rc-check');
    if(chk) chk.style.opacity='0';
  });
  card.classList.add('recommended-v2');
  const chk=card.querySelector('.rc-check');
  if(chk) chk.style.opacity='1';
}

// ── Emergency Call ──
function callHelp(num) {
  if (confirm('Call '+num+' now?')) window.location.href='tel:'+num;
}

// ── Init ──
document.addEventListener('DOMContentLoaded', ()=>{
  initMaps();
  // Live tracking timer
  let secs=2;
  setInterval(()=>{
    secs=secs>=10?1:secs+1;
    const el=document.getElementById('live-updated');
    if(el) el.textContent='Updated '+secs+'s ago';
  },1000);
});
