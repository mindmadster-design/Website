/* ===== SILIQ - LUXURY DARK THEME JS ===== */
/* Premium Interactions & Animations */

(function() {
  'use strict';

  // ===== PRELOADER =====
  const preloader = document.querySelector('.preloader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('hidden');
      document.body.classList.add('loaded');
    }, 1500);
  });

  // Fallback - hide preloader after 4s max
  setTimeout(() => {
    if (preloader) preloader.classList.add('hidden');
    document.body.classList.add('loaded');
  }, 4000);


  // ===== CUSTOM CURSOR =====
  const cursor = document.querySelector('.cursor-follower');
  if (cursor && window.innerWidth > 1024) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX - 5 + 'px';
      cursor.style.top = e.clientY - 5 + 'px';
    });

    document.addEventListener('mouseenter', () => {
      cursor.classList.remove('hidden');
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.add('hidden');
    });

    // Enlarge cursor on interactive elements
    const interactives = document.querySelectorAll('a, button, .product-card');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2.5)';
        cursor.style.opacity = '0.4';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.opacity = '0.7';
      });
    });
  }

  // ===== HEADER SCROLL EFFECT =====
  const header = document.querySelector('header');

  function handleHeaderScroll() {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();


  // ===== MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileOverlay = document.querySelector('.mobile-menu-overlay');

  if (hamburger && mobileOverlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileOverlay.classList.toggle('active');
      document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    const mobileLinks = mobileOverlay.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== PARALLAX EFFECT =====
  const parallaxElements = document.querySelectorAll('.parallax-bg');

  function handleParallax() {
    parallaxElements.forEach(el => {
      const rect = el.parentElement.getBoundingClientRect();
      const scrolled = rect.top / window.innerHeight;
      el.style.transform = `translateY(${scrolled * 50}px)`;
    });
  }

  window.addEventListener('scroll', handleParallax);

  // ===== VIDEO HERO =====
  const heroVideo = document.querySelector('.hero-video-container video');
  if (heroVideo) {
    heroVideo.play().catch(() => {
      // Autoplay blocked - show poster or fallback
    });
  }


  // ===== COUNTER ANIMATION =====
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(start + (target - start) * eased);
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(updateCounter);
  }

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ===== PRODUCT TABS =====
  const tabNavButtons = document.querySelectorAll('.tab-nav button');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabNavButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabNavButtons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });


  // ===== AUTH TABS (Account Page) =====
  const authTabButtons = document.querySelectorAll('.auth-tabs button');
  const authForms = document.querySelectorAll('.auth-form');

  authTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-form');
      authTabButtons.forEach(b => b.classList.remove('active'));
      authForms.forEach(f => f.classList.remove('active'));
      btn.classList.add('active');
      const form = document.getElementById(target);
      if (form) form.classList.add('active');
    });
  });

  // ===== CART FUNCTIONALITY =====
  const cart = JSON.parse(localStorage.getItem('siliq_cart')) || [];
  const wishlist = JSON.parse(localStorage.getItem('siliq_wishlist')) || [];

  function updateCartCount() {
    const badges = document.querySelectorAll('.cart-count');
    badges.forEach(b => { b.textContent = cart.length; });
  }

  function updateWishlistCount() {
    const badges = document.querySelectorAll('.wishlist-count');
    badges.forEach(b => { b.textContent = wishlist.length; });
  }

  function saveCart() {
    localStorage.setItem('siliq_cart', JSON.stringify(cart));
    updateCartCount();
  }

  function saveWishlist() {
    localStorage.setItem('siliq_wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
  }

  // Add to cart buttons
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = {
        id: Date.now(),
        name: btn.getAttribute('data-name') || 'Siliq Product',
        price: btn.getAttribute('data-price') || '89.00',
        image: btn.getAttribute('data-image') || '',
        qty: 1
      };
      cart.push(product);
      saveCart();
      showNotification('Added to cart');
    });
  });

  // Add to wishlist buttons
  document.querySelectorAll('.add-to-wishlist').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = {
        id: Date.now(),
        name: btn.getAttribute('data-name') || 'Siliq Product',
        price: btn.getAttribute('data-price') || '89.00',
        image: btn.getAttribute('data-image') || ''
      };
      wishlist.push(product);
      saveWishlist();
      showNotification('Added to wishlist');
    });
  });

  updateCartCount();
  updateWishlistCount();


  // ===== NOTIFICATION =====
  function showNotification(message) {
    const notif = document.createElement('div');
    notif.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: rgba(17,17,17,0.95);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(201,169,110,0.3);
      color: #c9a96e;
      padding: 18px 30px;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.75rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      z-index: 99999;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.5s ease;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => {
      notif.style.opacity = '1';
      notif.style.transform = 'translateY(0)';
    }, 10);

    setTimeout(() => {
      notif.style.opacity = '0';
      notif.style.transform = 'translateY(20px)';
      setTimeout(() => notif.remove(), 500);
    }, 3000);
  }

  // ===== NEWSLETTER FORM =====
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]');
      if (email && email.value) {
        showNotification('Thank you for subscribing');
        email.value = '';
      }
    });
  }

  // ===== QUANTITY SELECTOR =====
  const qtyBtns = document.querySelectorAll('.quantity-selector button');
  qtyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      let val = parseInt(input.value) || 1;
      if (btn.classList.contains('qty-minus')) {
        val = Math.max(1, val - 1);
      } else {
        val++;
      }
      input.value = val;
    });
  });

  // ===== COPYRIGHT YEAR =====
  const yearEl = document.querySelector('.copyright-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
