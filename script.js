const prefersFinePointer = window.matchMedia('(pointer:fine)').matches;

const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
const typed = document.getElementById('typed');

const words = ['Move Faster', 'Look Sharper', 'Feel 3D', 'Stay Private', 'Scale Easy'];

function buildTicker() {
  const items = [
    '3D ANIMATED UI',
    'BLACK + WHITE BRAND',
    'LIGHTWEIGHT APPS',
    'PRIVATE PORTALS',
    'MOBILE FIRST',
    'FUTURISTIC MOTION',
    'ANDROID BUILDS',
    'AI ASSISTANT CONCEPTS'
  ];
  const track = document.getElementById('tickerTrack');
  const doubled = [...items, ...items];
  doubled.forEach((txt) => {
    const node = document.createElement('div');
    node.textContent = txt;
    track.appendChild(node);
  });
}

function toast(message) {
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>✓</span><span>${message}</span>`;
  wrap.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

function openDrawer() {
  drawer.classList.add('open');
  overlay.classList.add('open');
  burger.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  drawer.classList.remove('open');
  overlay.classList.remove('open');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

burger?.addEventListener('click', () => {
  drawer.classList.contains('open') ? closeDrawer() : openDrawer();
});

overlay?.addEventListener('click', closeDrawer);
drawer?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));

function typeLoop() {
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = words[wordIndex];
    typed.textContent = deleting ? word.slice(0, charIndex--) : word.slice(0, charIndex++);
    if (!deleting && charIndex === word.length) {
      deleting = true;
      return setTimeout(tick, 1300);
    }
    if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(tick, deleting ? 48 : 86);
  };

  tick();
}

function countUp(el) {
  const target = Number(el.dataset.count || 0);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current.toLocaleString();
  }, 18);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      countUp(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

function applyTilt(el, clientX, clientY) {
  const rect = el.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width - 0.5) * 10;
  const y = ((clientY - rect.top) / rect.height - 0.5) * -10;
  el.style.transform = `perspective(1100px) rotateX(${y}deg) rotateY(${x}deg) translateZ(0)`;
}

function resetTilt(el) {
  el.style.transform = '';
}

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
document.querySelectorAll('[data-count]').forEach((el) => countObserver.observe(el));

document.querySelectorAll('.tilt').forEach((el) => {
  el.addEventListener('mousemove', (e) => applyTilt(el, e.clientX, e.clientY));
  el.addEventListener('mouseleave', () => resetTilt(el));
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    toast('Please fill in the required fields.');
    return;
  }

  e.target.reset();
  toast(`Message sent for ${name}.`);
});

if (prefersFinePointer) {
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let rx = x;
  let ry = y;

  document.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
  });

  const loop = () => {
    rx += (x - rx) * 0.14;
    ry += (y - ry) * 0.14;
    cursorRing.style.left = `${rx}px`;
    cursorRing.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  };
  loop();

  document.querySelectorAll('a, button, .tilt, input, textarea, select').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('big');
      cursorRing.classList.add('big');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('big');
      cursorRing.classList.remove('big');
    });
  });
}

buildTicker();
typeLoop();
toast('0xAILab 3D page loaded.');
