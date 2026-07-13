document.documentElement.classList.add('js');

const menuToggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    });
  });
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -42px' });

  revealItems.forEach((item) => observer.observe(item));
}

const filterButtons = document.querySelectorAll('[data-filter]');
const galleryItems = document.querySelectorAll('[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    galleryItems.forEach((item) => {
      const categories = item.dataset.category.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      item.classList.toggle('is-hidden', !show);
    });
  });
});

const lightbox = document.querySelector('[data-lightbox]');
const lightboxImage = document.querySelector('[data-lightbox-img]');
const closeLightbox = document.querySelector('[data-close]');
let lastFocused = null;

function openLightbox(item) {
  if (!lightbox || !lightboxImage) return;
  lastFocused = document.activeElement;
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.dataset.alt || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  closeLightbox?.focus();
}

function closeLightboxDialog() {
  if (!lightbox || !lightboxImage) return;
  lightbox.hidden = true;
  lightboxImage.src = '';
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
}

galleryItems.forEach((item) => {
  item.addEventListener('click', () => openLightbox(item));
});

closeLightbox?.addEventListener('click', closeLightboxDialog);

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightboxDialog();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox && !lightbox.hidden) closeLightboxDialog();
});
