/* =============================================
   SBV AND SONS – script.js  (v2 – Animated)
   Features:
   - Hero background image slider (auto + manual)
   - Typewriter effect in hero heading
   - Ripple effect on buttons
   - Custom cursor
   - Gallery filter + lightbox
   - Scroll reveal (left/right/up)
   - Counter animation
   - EmailJS contact form
   - Floating label inputs
   - Hamburger menu
   - Scroll-to-top
   - Success popup with SVG checkmark
============================================= */

/* =====================================================
   EMAILJS CONFIG – replace with your credentials
===================================================== */
const EMAILJS_PUBLIC_KEY  = 'hscthvUqBjHEp7M_x';
const EMAILJS_SERVICE_ID  = 'service_16ze5a3';
const EMAILJS_TEMPLATE_ID = 'template_oet9rs8';

(function () {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
})();

/* =====================================================
   DOM REFERENCES
===================================================== */
const navbar       = document.getElementById('navbar');
const hamburger    = document.getElementById('hamburger');
const navLinks     = document.getElementById('navLinks');
const scrollTopBtn = document.getElementById('scrollTop');
const successPopup = document.getElementById('successPopup');
const closePopup   = document.getElementById('closePopup');
const contactForm  = document.getElementById('contactForm');
const submitBtn    = document.getElementById('submitBtn');
const btnText      = document.getElementById('btnText');
const btnLoader    = document.getElementById('btnLoader');
const heroSlider   = document.getElementById('heroSlider');
const sliderDots   = document.getElementById('sliderDots');
const progressBar  = document.getElementById('sliderProgressBar');
const cursorDot    = document.getElementById('cursorDot');
const cursorRing   = document.getElementById('cursorRing');

/* =====================================================
   1. CUSTOM CURSOR
===================================================== */
document.addEventListener('mousemove', (e) => {
  cursorDot.style.transform  = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  cursorRing.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
});

// Expand ring when hovering links/buttons
document.querySelectorAll('a, button, .gallery-item, .service-card, .why-card, .warranty-card, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
});

/* =====================================================
   2. HERO BACKGROUND SLIDER
===================================================== */
const slides       = document.querySelectorAll('.hero-slide');
const SLIDE_TOTAL  = slides.length;
const SLIDE_DELAY  = 3000; // ms per slide
let   currentSlide = 0;
let   slideTimer   = null;
let   progressAnim = null;

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.classList.add('slider-dot');
  dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  sliderDots.appendChild(dot);
});

function goToSlide(index) {
  const allDots = sliderDots.querySelectorAll('.slider-dot');

  // Remove active + add leaving to current
  slides[currentSlide].classList.remove('active');
  slides[currentSlide].classList.add('leaving');
  allDots[currentSlide].classList.remove('active');

  // After transition remove leaving class
  const leavingIdx = currentSlide;
  setTimeout(() => slides[leavingIdx].classList.remove('leaving'), 1400);

  currentSlide = index;

  slides[currentSlide].classList.add('active');
  allDots[currentSlide].classList.add('active');

  // Restart progress bar
  startProgressBar();
}

function nextSlide() {
  goToSlide((currentSlide + 1) % SLIDE_TOTAL);
}

function prevSlide() {
  goToSlide((currentSlide - 1 + SLIDE_TOTAL) % SLIDE_TOTAL);
}

function startProgressBar() {
  // Reset
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
  clearTimeout(slideTimer);

  // Force reflow
  void progressBar.offsetWidth;

  // Animate
  progressBar.style.transition = `width ${SLIDE_DELAY}ms linear`;
  progressBar.style.width = '100%';

  // Auto advance
  slideTimer = setTimeout(nextSlide, SLIDE_DELAY);
}

// Arrow buttons
document.getElementById('sliderPrev').addEventListener('click', prevSlide);
document.getElementById('sliderNext').addEventListener('click', nextSlide);

// Pause on hover
heroSlider.addEventListener('mouseenter', () => {
  clearTimeout(slideTimer);
  progressBar.style.animationPlayState = 'paused';
});
heroSlider.addEventListener('mouseleave', () => startProgressBar());

// Keyboard arrows when hero is focused/visible
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft')  prevSlide();
  if (e.key === 'ArrowRight') nextSlide();
});

// Touch/swipe support
let touchStartX = 0;
document.querySelector('.hero').addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
document.querySelector('.hero').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (dx < -50) nextSlide();
  if (dx > 50)  prevSlide();
});

// Kick off
startProgressBar();

/* =====================================================
   3. TYPEWRITER EFFECT
===================================================== */
const typedEl   = document.getElementById('heroTyped');
const phrases   = ['Solid Foundations.', 'Premium Quality.', 'Expert Craftsmen.', 'Honest Commitment.', 'Lasting Structures.'];
let   typeIndex = 0;
let   charIndex = 0;
let   isDeleting = false;

function typeWriter() {
  const current = phrases[typeIndex];

  if (!isDeleting) {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeWriter, 2000); // pause before deleting
      return;
    }
  } else {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      typeIndex  = (typeIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeWriter, isDeleting ? 60 : 90);
}

// Start after hero animations finish
setTimeout(typeWriter, 1400);

/* =====================================================
   4. RIPPLE EFFECT ON BUTTONS
===================================================== */
document.querySelectorAll('.ripple-btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    const x      = e.clientX - rect.left - size / 2;
    const y      = e.clientY - rect.top  - size / 2;

    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
});

/* =====================================================
   5. NAVBAR – sticky shadow + active link on scroll
===================================================== */
window.addEventListener('scroll', () => {
  // Shadow
  navbar.style.boxShadow = window.scrollY > 60
    ? '0 4px 24px rgba(15,42,68,0.15)'
    : '0 2px 16px rgba(15,42,68,0.1)';

  // Active nav link
  const sections = ['home','about','services','projects','contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.scrollY >= el.offsetTop - 110) current = id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});

/* =====================================================
   6. HAMBURGER MENU
===================================================== */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

/* =====================================================
   7. SCROLL-TO-TOP
===================================================== */
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('show', window.scrollY > 420);
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =====================================================
   8. SCROLL REVEAL (up / left / right)
===================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

/* =====================================================
   9. COUNTER ANIMATION
===================================================== */
function animateCounter(el) {
  const target    = parseInt(el.getAttribute('data-target'), 10);
  const duration  = 1800;
  const stepTime  = 18;
  const steps     = duration / stepTime;
  const increment = target / steps;
  let current     = 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current);
  }, stepTime);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* =====================================================
   10. GALLERY FILTER
===================================================== */
const filterBtns   = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');

    const filter = this.getAttribute('data-filter');

    galleryItems.forEach(item => {
      const cat = item.getAttribute('data-cat');
      const match = filter === 'all' || cat === filter;

      if (match) {
        item.style.display = '';
        item.classList.add('fade-in');
        setTimeout(() => item.classList.remove('fade-in'), 500);
      } else {
        item.style.display = 'none';
      }
    });
  });
});

/* =====================================================
   11. LIGHTBOX
===================================================== */
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose= document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.querySelector('img').src;
    const alt = item.querySelector('img').alt;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('show');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxImg.src = ''; }, 300);
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    if (successPopup.classList.contains('show')) hidePopup();
  }
});

/* =====================================================
   12. SMOOTH ANCHOR SCROLL
===================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 10;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

/* =====================================================
   13. FORM VALIDATION
===================================================== */
function setError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  err.textContent = msg;
  input.style.borderColor = msg ? '#ef4444' : '#e2e8f0';
  return !!msg;
}

function validateForm() {
  let invalid = false;

  // Name
  const name = document.getElementById('name').value.trim();
  if (setError('name', 'nameErr', name.length < 2 ? 'Please enter your full name.' : '')) invalid = true;

  // Phone
  const phone = document.getElementById('phone').value.replace(/\s+/g,'');
  if (setError('phone', 'phoneErr', !/^\+?[0-9]{10,15}$/.test(phone) ? 'Enter a valid phone number.' : '')) invalid = true;

  // Email
  const email = document.getElementById('email').value.trim();
  if (setError('email', 'emailErr', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Enter a valid email address.' : '')) invalid = true;

  // Message
  const msg = document.getElementById('message').value.trim();
  if (setError('message', 'msgErr', msg.length < 10 ? 'Message must be at least 10 characters.' : '')) invalid = true;

  return !invalid;
}

// Clear error on input
['name','phone','email','message'].forEach(id => {
  document.getElementById(id).addEventListener('input', function () {
    this.style.borderColor = '#e2e8f0';
    const errId = id === 'message' ? 'msgErr' : id + 'Err';
    document.getElementById(errId).textContent = '';
  });
});

/* =====================================================
   14. CONTACT FORM – EMAILJS
===================================================== */
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validateForm()) return;

  btnText.classList.add('hidden');
  btnLoader.classList.remove('hidden');
  submitBtn.disabled = true;

  const params = {
    from_name  : document.getElementById('name').value.trim(),
    from_phone : document.getElementById('phone').value.trim(),
    from_email : document.getElementById('email').value.trim(),
    message    : document.getElementById('message').value.trim(),
    to_name    : 'SBV and Sons Team',
    reply_to   : document.getElementById('email').value.trim(),
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
    .then(() => {
      contactForm.reset();
      ['name','phone','email','message'].forEach(id => {
        document.getElementById(id).style.borderColor = '#e2e8f0';
      });
      showPopup();
    })
    .catch(err => {
      console.error('EmailJS error:', err);
      alert('Something went wrong. Please try again or call us directly.');
    })
    .finally(() => {
      btnText.classList.remove('hidden');
      btnLoader.classList.add('hidden');
      submitBtn.disabled = false;
    });
});

/* =====================================================
   15. SUCCESS POPUP
===================================================== */
function showPopup() {
  successPopup.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function hidePopup() {
  successPopup.classList.remove('show');
  document.body.style.overflow = '';
}
closePopup.addEventListener('click', hidePopup);
successPopup.addEventListener('click', e => { if (e.target === successPopup) hidePopup(); });

/* =====================================================
   16. SERVICE CARD – 3D TILT on mouse move
===================================================== */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
    const y      = ((e.clientY - rect.top)  / rect.height - 0.5) * 14;
    card.style.transform = `translateY(-8px) rotateY(${x}deg) rotateX(${-y}deg) scale(1.01)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s ease';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

/* =====================================================
   17. WHY CARD hover – number count up effect
===================================================== */
document.querySelectorAll('.why-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.querySelector('.why-icon').style.transform = 'scale(1.2)';
  });
  card.addEventListener('mouseleave', () => {
    card.querySelector('.why-icon').style.transform = '';
  });
});

/*
 =====================================================
 DEVELOPER NOTES
 =====================================================
 EMAILJS SETUP:
   1. Sign up at https://emailjs.com (free: 200 emails/mo)
   2. Connect an email service (Gmail, etc.)
   3. Create a template with these variables:
      {{from_name}}, {{from_email}}, {{from_phone}}, {{message}}
   4. Replace the 3 constants at the top of this file.

 WHATSAPP:
   In index.html, replace '91XXXXXXXXXX' in the wa.me link
   with your real number e.g. 919876543210
 =====================================================
*/
