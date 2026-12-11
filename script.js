// CommonGround interactions: accessible navigation, search, motion and demo form.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

// Live progress indicator gives a subtle sense of page position.
const progress = document.getElementById('scrollProgress');
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Reveal content as it enters the viewport. Reduced-motion users see content immediately.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Service directory keyword filter.
const serviceSearch = document.getElementById('serviceSearch');
const serviceCards = [...document.querySelectorAll('.service-card')];
const searchStatus = document.getElementById('searchStatus');
serviceSearch.addEventListener('input', () => {
  const query = serviceSearch.value.trim().toLowerCase();
  let count = 0;
  serviceCards.forEach(card => {
    const match = `${card.dataset.search} ${card.innerText}`.toLowerCase().includes(query);
    card.hidden = !match;
    if (match) count++;
  });
  searchStatus.textContent = query
    ? `${count} ${count === 1 ? 'support area' : 'support areas'} found.`
    : `Showing all ${count} support areas.`;
});

// Demonstration only: no information is sent, saved or booked.
document.getElementById('bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById('formStatus').textContent =
    'Thanks — your demo registration is complete. No data has been sent or stored.';
  form.reset();
});

// Gentle pointer tilt on larger screens; disabled for touch and reduced-motion settings.
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (finePointer.matches && !reduceMotion.matches) {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-10px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}
