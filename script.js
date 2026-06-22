'use strict';

const header    = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('open');
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
  });
});

// ACTIVE LINK NO SCROLL
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    const link   = document.querySelector(`.nav__link[href="#${id}"]`);
    if (!link) return;
    if (scrollY >= top && scrollY < top + height) {
      document.querySelectorAll('.nav__link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });

// CONTAGEM ANIMADA
function animateCount(el) {
  const target   = +el.dataset.target;
  const duration = 1800;
  const step     = Math.ceil(target / (duration / 16));
  let current    = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = current;
    }
  }, 16);
}

// Adiciona classe reveal em elementos-alvo
const revealTargets = [
  '.card-servico',
  '.diferencial',
  '.sobre__texto',
  '.sobre__img-wrap',
  '.stat',
  '.galeria__item',
  '.contato__info',
  '.contato__mapa',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('reveal');
  });
});

const observerOpts = {
  root: null,
  rootMargin: '0px',
  threshold: 0.12,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOpts);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Observer separado para contadores
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat__number').forEach(animateCount);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);

// BOTÃO WPP FLOAT
const wppFloat = document.getElementById('wppFloat');

window.addEventListener('scroll', () => {
  if (wppFloat) {
    wppFloat.style.opacity = window.scrollY > 300 ? '1' : '0';
    wppFloat.style.pointerEvents = window.scrollY > 300 ? 'all' : 'none';
  }
}, { passive: true });

// Estado inicial
if (wppFloat) {
  wppFloat.style.opacity = '0';
  wppFloat.style.transition = 'opacity .3s ease, transform .3s ease, box-shadow .3s ease';
}

// SMOOTH SCROLL COM OFFSET
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72; // altura do header
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Verifica se esta dentro do horario de atendimento (seg a sex 8-18, sab 8-12)
function checkBusiness() {
  const now = new Date();
  const day = now.getDay();  
  const h   = now.getHours();
  const m   = now.getMinutes();
  const mins = h * 60 + m;

  let open = false;
  if (day >= 1 && day <= 5 && mins >= 480 && mins < 1080) open = true; // seg-sex 8h-18h
  if (day === 6 && mins >= 480 && mins < 720) open = true;               // sab 8h-12h

  const badge = document.querySelector('.contato__lista .status-badge');
  if (!badge) return;
  badge.textContent = open ? '🟢 Aberto agora' : '🔴 Fechado no momento';
  badge.style.color = open ? '#27ae60' : '#c0392b';
}

// Injeta o badge de status se existir o elemento de horário
const horaLi = document.querySelector('.contato__lista li:last-child div');
if (horaLi) {
  const badge = document.createElement('span');
  badge.className = 'status-badge';
  badge.style.cssText = 'font-size:.78rem;font-weight:600;margin-top:4px;display:block;';
  horaLi.appendChild(badge);
  checkBusiness();
  setInterval(checkBusiness, 60000);
}

// FEEDBACK VISUAL
document.querySelectorAll('.btn--wpp, .wpp-float, .card-servico__link').forEach(el => {
  el.addEventListener('click', () => {
    el.style.transform = 'scale(.96)';
    setTimeout(() => { el.style.transform = ''; }, 150);
  });
});

console.log('🏎️ Auto Escola Ferrari – site carregado com sucesso!');
