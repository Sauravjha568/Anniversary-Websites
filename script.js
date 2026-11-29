const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); musicToggle.classList.add('active'); musicToggle.innerHTML = '♫ <span>Playing</span>'; }
    catch { alert('Add your chosen song as assets/our-song.mp3, then tap Music again.'); }
  } else {
    music.pause(); musicToggle.classList.remove('active'); musicToggle.innerHTML = '♫ <span>Music</span>';
  }
});

// The visitor must tap to enter; this also allows audio to be started later.
document.getElementById('enterStory').addEventListener('click', () => {
  document.getElementById('introScreen').classList.add('dismissed');
});

// Floating stars and tiny drifting light particles.
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];
function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({length: Math.min(115, Math.floor(innerWidth / 7))}, () => ({
    x: Math.random()*innerWidth, y: Math.random()*innerHeight,
    r: Math.random()*1.35+.25, a: Math.random()*.55+.15,
    speed: Math.random()*.18+.035, phase: Math.random()*6.28
  }));
}
function drawStars(t) {
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for (const s of stars) {
    const alpha = s.a * (.65 + .35*Math.sin(t*.0008+s.phase));
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(190,111,145,${alpha*.55})`; ctx.fill();
    s.y -= s.speed; if(s.y < -3){s.y=innerHeight+3;s.x=Math.random()*innerWidth;}
  }
  requestAnimationFrame(drawStars);
}
addEventListener('resize', resizeStars); resizeStars(); requestAnimationFrame(drawStars);

// Anniversary counter starts at 30 November 2025, 9:46 PM local time.
// If the original message was at 9:46 AM, change 21 to 9.
const startDate = new Date(2025, 10, 30, 21, 46, 0);
function updateCounter() {
  let diff = Math.max(0, new Date() - startDate);
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  document.getElementById('days').textContent = String(days).padStart(3,'0');
  document.getElementById('hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
}
updateCounter(); setInterval(updateCounter,1000);

const modal = document.getElementById('letterModal');
document.getElementById('openLetter').addEventListener('click', () => {
  modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
});
function closeLetter(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('closeLetter').addEventListener('click',closeLetter);
modal.addEventListener('click',e=>{if(e.target===modal)closeLetter();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLetter();});

const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.chapter,.photo-card').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
