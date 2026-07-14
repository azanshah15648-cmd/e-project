// === IMAGE SLIDER ===
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let autoplayTimer;

function showSlide(n) {
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  dots[currentSlide]?.classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide]?.classList.add('active');
}

function changeSlide(dir) {
  showSlide(currentSlide + dir);
  resetAutoplay();
}

function goToSlide(n) {
  showSlide(n);
  resetAutoplay();
}

function startAutoplay() {
  autoplayTimer = setInterval(() => changeSlide(1), 5000);
}

function resetAutoplay() {
  clearInterval(autoplayTimer);
  startAutoplay();
}

// === NAVBAR SCROLL EFFECT ===
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 60
      ? '0 4px 24px rgba(0,0,0,0.4)'
      : 'none';
  });
}

// === MOBILE MENU ===
function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  nav.classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// === MEAL CATEGORY FILTER ===
function filterCategory(cat, btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const cards = document.querySelectorAll('.menu-card');
  cards.forEach(card => {
    if (cat === 'all' || card.dataset.category === cat) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// === FEEDBACK FORM ===
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
  feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const successMsg = document.getElementById('successMsg');
    if (successMsg) {
      successMsg.style.display = 'block';
      feedbackForm.reset();
      setTimeout(() => successMsg.style.display = 'none', 5000);
    }
  });
}

// === SCROLL REVEAL (simple fade-in) ===
const revealElements = document.querySelectorAll('.meal-card, .highlight-card, .award-card, .catering-card, .menu-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  startAutoplay();
});

// Also init if DOM already loaded
if (document.readyState !== 'loading') {
  startAutoplay();
}
