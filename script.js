// ============ Scroll reveal ============
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
revealEls.forEach(el => io.observe(el));

// ============ Falling hearts ============
const petalsContainer = document.getElementById('petals');
const ITEM_COUNT = 16;
for (let i = 0; i < ITEM_COUNT; i++) {
  const p = document.createElement('div');
  p.className = 'petal petal-heart';
  p.textContent = '❤';
  const left = Math.random() * 100;
  const duration = 12 + Math.random() * 9;
  const delay = Math.random() * 14;
  const drift = (Math.random() - 0.5) * 110;
  const size = 14 + Math.random() * 10;
  p.style.left = left + 'vw';
  p.style.fontSize = size + 'px';
  p.style.animationDuration = duration + 's';
  p.style.animationDelay = delay + 's';
  p.style.setProperty('--drift', drift + 'px');
  petalsContainer.appendChild(p);
}

// ============ Countdown ============
const WEDDING_DATE = new Date('2026-07-23T16:00:00+06:00'); // Kyrgyzstan time (UTC+6)

function updateCountdown() {
  const now = new Date();
  let diff = WEDDING_DATE.getTime() - now.getTime();

  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-mins').textContent = '00';
    document.getElementById('cd-secs').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);
  const mins = Math.floor(diff / (1000 * 60));
  diff -= mins * (1000 * 60);
  const secs = Math.floor(diff / 1000);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ============ Music player ============
const audio = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = musicToggle.querySelector('.music-icon');
const musicBars = document.querySelector('.music-bars');
let hasStartedFromOffset = false;
let isPlaying = false;

function playMusic() {
  if (!hasStartedFromOffset) {
    audio.currentTime = 0; // clip already trimmed to the desired excerpt
    hasStartedFromOffset = true;
  }
  audio.play().then(() => {
    isPlaying = true;
    musicIcon.classList.add('spinning');
    musicBars.classList.add('active');
  }).catch(() => {});
}

function pauseMusic() {
  audio.pause();
  isPlaying = false;
  musicIcon.classList.remove('spinning');
  musicBars.classList.remove('active');
}

musicToggle.addEventListener('click', () => {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

// Try to autoplay immediately on page load (works if browser policy allows it)
playMusic();

// Fallback: start on the very first user interaction of any kind
function autoStartOnce() {
  if (!isPlaying) {
    playMusic();
  }
  window.removeEventListener('click', autoStartOnce);
  window.removeEventListener('scroll', autoStartOnce);
  window.removeEventListener('touchstart', autoStartOnce);
  window.removeEventListener('pointerdown', autoStartOnce);
  window.removeEventListener('keydown', autoStartOnce);
}
window.addEventListener('click', autoStartOnce, { once: true });
window.addEventListener('scroll', autoStartOnce, { once: true, passive: true });
window.addEventListener('touchstart', autoStartOnce, { once: true, passive: true });
window.addEventListener('pointerdown', autoStartOnce, { once: true });
window.addEventListener('keydown', autoStartOnce, { once: true });
