/* ============================================================
   Summit Resources – Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  // ── Sticky Header ──────────────────────────────────────────
  const header = document.querySelector('.site-header');
  const topBar = document.querySelector('.top-bar');
  const SCROLL_THRESHOLD = 80;

  function onScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      if (header) header.classList.add('scrolled');
      if (topBar) topBar.classList.add('scrolled');
    } else {
      if (header) header.classList.remove('scrolled');
      if (topBar) topBar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile Nav ─────────────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  function getScrollbarWidth() {
    return window.innerWidth - document.documentElement.clientWidth;
  }

  function openNav() {
    const scrollbarWidth = getScrollbarWidth();
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = scrollbarWidth + 'px';
    if(header) header.style.paddingRight = scrollbarWidth + 'px';
  }

  function closeNav() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    if(header) header.style.paddingRight = '';
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.contains('open') ? closeNav() : openNav();
    });

    mobileNav.querySelectorAll('a:not(#mobile-services-toggle)').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  const mobileServicesToggle = document.getElementById('mobile-services-toggle');
  const mobileDropdownContent = document.getElementById('mobile-dropdown-content');

  if (mobileServicesToggle && mobileDropdownContent) {
    mobileServicesToggle.addEventListener('click', function(e) {
      e.preventDefault();
      mobileDropdownContent.classList.toggle('open');
      const icon = mobileServicesToggle.querySelector('i');
      if(icon) {
        if(mobileDropdownContent.classList.contains('open')) {
          icon.classList.remove('fa-chevron-down');
          icon.classList.add('fa-chevron-up');
        } else {
          icon.classList.remove('fa-chevron-up');
          icon.classList.add('fa-chevron-down');
        }
      }
    });
  }

  // ── Active Nav Link ────────────────────────────────────────
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Hero Parallax ──────────────────────────────────────────
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      heroBg.style.transform = 'translateY(' + scrolled * 0.35 + 'px)';
    }, { passive: true });
  }

  // ── 2D Excavator Scroll Animation ──────────────────────────
  const excavatorAnim = document.getElementById('hero-excavator-anim');
  if (excavatorAnim) {
    window.addEventListener('scroll', function () {
      const scrolled = window.scrollY;
      const translateX = scrolled * 1.5;
      const translateY = Math.sin(scrolled * 0.05) * 6; // Bumpy drive effect
      excavatorAnim.style.transform = `translate(${translateX}px, ${translateY}px)`;
    }, { passive: true });
  }

  // ── IntersectionObserver – Fade Up ─────────────────────────
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window && fadeEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // ── Scroll Indicator Click ─────────────────────────────────
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function () {
      const target = document.querySelector('.stats-bar') || document.querySelector('.section');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ── Counter Animation ──────────────────────────────────────
  function animateCounter(el, target, suffix) {
    const duration = 1800;
    const start = performance.now();
    const isNumber = !isNaN(parseInt(target));
    const numericTarget = parseInt(target);

    if (!isNumber) return;

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * numericTarget);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const statNumbers = document.querySelectorAll('[data-count]');
  if (statNumbers.length && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = el.getAttribute('data-count');
          const suffix = el.getAttribute('data-suffix') || '';
          animateCounter(el, target, suffix);
          statObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(function (el) { statObserver.observe(el); });
  }

  // ── Testimonials Slider ────────────────────────────────────
  const slider = document.getElementById('testimonialSlider');
  const sliderNav = document.getElementById('testimonialNav');

  if (slider && sliderNav) {
    const cards = slider.querySelectorAll('.testimonial-card');
    let isDown = false;
    let startX;
    let scrollLeft;
    let autoplayInterval;

    function getCardWidthAndGap() {
      const cardWidth = cards[0].offsetWidth;
      const gap = parseFloat(window.getComputedStyle(slider).gap) || 0;
      return cardWidth + gap;
    }

    function updateSliderState() {
      const sliderCenter = slider.scrollLeft + slider.clientWidth / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(sliderCenter - cardCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
      });

      cards.forEach((card, i) => {
        if (i === closestIndex) {
          card.classList.add('center-card');
        } else {
          card.classList.remove('center-card');
        }
      });

      const dots = sliderNav.querySelectorAll('.slider-dot');
      dots.forEach((dot, i) => {
        if (i === closestIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
      
      return closestIndex;
    }

    function startAutoplay() {
      if (autoplayInterval) clearInterval(autoplayInterval);
      autoplayInterval = setInterval(() => {
        let currentIndex = updateSliderState();
        let nextIndex = currentIndex + 1;
        if (nextIndex >= cards.length) nextIndex = 0;
        
        const targetCard = cards[nextIndex];
        const scrollTarget = targetCard.offsetLeft - (slider.clientWidth / 2) + (targetCard.offsetWidth / 2);
        
        slider.scrollTo({
          left: scrollTarget,
          behavior: 'smooth'
        });
      }, 5000);
    }

    function stopAutoplay() {
      if (autoplayInterval) clearInterval(autoplayInterval);
    }

    // Create dots
    cards.forEach(function (_, index) {
      const dot = document.createElement('button');
      dot.className = index === 0 ? 'slider-dot active' : 'slider-dot';
      dot.setAttribute('aria-label', 'Go to slide ' + (index + 1));
      dot.addEventListener('click', function () {
        const targetCard = cards[index];
        const scrollTarget = targetCard.offsetLeft - (slider.clientWidth / 2) + (targetCard.offsetWidth / 2);
        slider.scrollTo({
          left: scrollTarget,
          behavior: 'smooth'
        });
      });
      sliderNav.appendChild(dot);
    });

    slider.addEventListener('scroll', updateSliderState, { passive: true });
    
    // Initial Setup
    setTimeout(() => {
      // initial centering of the first slide just to be safe
      const targetCard = cards[0];
      const scrollTarget = targetCard.offsetLeft - (slider.clientWidth / 2) + (targetCard.offsetWidth / 2);
      slider.scrollLeft = scrollTarget;
      updateSliderState();
      startAutoplay();
    }, 100);

    // Mouse Drag Flow
    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      slider.classList.add('is-dragging');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      stopAutoplay();
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.classList.remove('is-dragging');
      startAutoplay();
    });

    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      slider.classList.remove('is-dragging');
      startAutoplay();
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5; // drag speed
      slider.scrollLeft = scrollLeft - walk;
    });

    // Touch controls pause autoplay
    slider.addEventListener('touchstart', stopAutoplay, { passive: true });
    slider.addEventListener('touchend', startAutoplay, { passive: true });
  }

  // ── Contact Form ───────────────────────────────────────────
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Check honeypot
      const hp = contactForm.querySelector('.hp-field input');
      if (hp && hp.value) return;

      const submitBtn = contactForm.querySelector('[type="submit"]');
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      const data = new FormData(contactForm);

      try {
        // Formspree endpoint – replace YOUR_FORM_ID with actual ID
        const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          contactForm.reset();
          if (formSuccess) {
            formSuccess.style.display = 'block';
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        } else {
          // Fallback: open mailto
          const name    = data.get('name') || '';
          const email   = data.get('email') || '';
          const message = data.get('message') || '';
          const subject = encodeURIComponent('Website Inquiry from ' + name);
          const body    = encodeURIComponent('From: ' + name + '\nEmail: ' + email + '\n\n' + message);
          window.location.href = 'mailto:Info@SummitHDD.com?subject=' + subject + '&body=' + body;
        }
      } catch (err) {
        // Network error fallback
        const name    = data.get('name') || '';
        const message = data.get('message') || '';
        const subject = encodeURIComponent('Website Inquiry from ' + name);
        const body    = encodeURIComponent(message);
        window.location.href = 'mailto:Info@SummitHDD.com?subject=' + subject + '&body=' + body;
      } finally {
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
      }
    });
  }

})();
