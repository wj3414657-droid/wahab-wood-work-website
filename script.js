/* ============================================
   WAHAB WOOD WORK – script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ====== HEADER SCROLL ====== */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ====== HAMBURGER MENU ====== */
  const hamburger = document.getElementById('hamburger');
  const navbar = document.getElementById('navbar');
  hamburger.addEventListener('click', () => {
    navbar.classList.toggle('open');
    hamburger.innerHTML = navbar.classList.contains('open')
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  // Close nav on link click
  navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });

  /* ====== ACTIVE NAV ON SCROLL ====== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navbar a');

  const setActiveNav = () => {
    let scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + id) a.classList.add('active');
        });
      }
    });
  };
  window.addEventListener('scroll', setActiveNav);

  /* ====== HERO SLIDER ====== */
  const slides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;
  let slideInterval;

  const goToSlide = (n) => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  };

  const startSlider = () => {
    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  };

  document.getElementById('nextSlide').addEventListener('click', () => {
    clearInterval(slideInterval);
    goToSlide(currentSlide + 1);
    startSlider();
  });
  document.getElementById('prevSlide').addEventListener('click', () => {
    clearInterval(slideInterval);
    goToSlide(currentSlide - 1);
    startSlider();
  });

  startSlider();

  /* ====== AOS (Animate On Scroll) ====== */
  const aosCandidates = document.querySelectorAll('[data-aos]');

  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on position in parent
        const siblings = [...entry.target.parentElement.children];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 80}ms`;
        entry.target.classList.add('aos-visible');
        aosObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  aosCandidates.forEach(el => aosObserver.observe(el));

  /* ====== COUNTER ANIMATION ====== */
  const counters = document.querySelectorAll('.stat-num');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString();
      }
    }, 16);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => statsObserver.observe(counter));

  /* ====== GALLERY FILTER ====== */
  const filterBtns = document.querySelectorAll('.gf-btn');
  const galleryItems = document.querySelectorAll('.gal-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-cat') === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ====== SMOOTH SCROLL ====== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ====== CONTACT FORM ====== */
  const submitBtn = document.getElementById('submitBtn');
  const toast = document.getElementById('toast');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const inputs = document.querySelectorAll('.contact-form-box input, .contact-form-box textarea');
      let valid = true;
      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = '#e53e3e';
          valid = false;
        } else {
          input.style.borderColor = '';
        }
      });
      if (!valid) {
        showToast('Please fill in all fields.', '#e53e3e');
        return;
      }
      // Clear fields
      inputs.forEach(input => { input.value = ''; });
      showToast('Message sent! We\'ll contact you soon. ✓');
    });
  }

  function showToast(msg, bg = '') {
    toast.textContent = msg;
    if (bg) toast.style.background = bg;
    else toast.style.background = '';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  /* ====== GALLERY LIGHTBOX ====== */
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.9);
        z-index:9999;display:flex;align-items:center;justify-content:center;
        cursor:zoom-out;animation:fadeIn 0.3s ease;
      `;
      const bigImg = document.createElement('img');
      bigImg.src = img.src;
      bigImg.style.cssText = `
        max-width:90vw;max-height:88vh;border-radius:12px;
        box-shadow:0 20px 60px rgba(0,0,0,0.6);
        animation:scaleIn 0.3s ease;
      `;
      const closeBtn = document.createElement('button');
      closeBtn.innerHTML = '&times;';
      closeBtn.style.cssText = `
        position:absolute;top:20px;right:28px;
        background:none;border:none;color:#fff;
        font-size:2.5rem;cursor:pointer;line-height:1;
      `;
      overlay.appendChild(bigImg);
      overlay.appendChild(closeBtn);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      const close = () => {
        document.body.removeChild(overlay);
        document.body.style.overflow = '';
      };
      overlay.addEventListener('click', (e) => { if (e.target !== bigImg) close(); });
      closeBtn.addEventListener('click', close);
    });
  });

  /* ====== ADD KEYFRAMES DYNAMICALLY ====== */
  const styleTag = document.createElement('style');
  styleTag.textContent = `
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes scaleIn { from { transform:scale(0.85); } to { transform:scale(1); } }
  `;
  document.head.appendChild(styleTag);

  /* ====== SERVICE CARD TILT EFFECT ====== */
  document.querySelectorAll('.service-card, .feature-card, .ds-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ====== BACK TO TOP ON LOGO CLICK ====== */
  document.querySelector('.logo').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
