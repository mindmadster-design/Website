/* ===== SILIQ - Premium Luxury JavaScript ===== */
/* High-End Interactions & Animations */

// ===== PRELOADER & PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
  // Show preloader then fade out
  const preloader = document.querySelector('.preloader');
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.body.classList.add('loaded');
      if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 600);
      }
    }, 800);
  });

  // Fallback: if load event already fired
  if (document.readyState === 'complete') {
    setTimeout(() => {
      document.body.classList.add('loaded');
      if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 600);
      }
    }, 800);
  }

  // Initialize all modules
  initNavigation();
  initHeroSlider();
  initScrollReveal();
  initParallax();
  initCustomCursor();
  initMagneticButtons();
  initImageLazyLoad();
  initDynamicYear();
  updateCartCount();
  initNewsletterForm();
  initContactForm();
  initSmoothScrollLinks();
  initHeaderScroll();
});


// ===== MOBILE NAVIGATION =====
function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      }
    });

    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }
}

// ===== HERO SLIDER =====
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-nav .dot');
  let currentSlide = 0;
  let slideInterval;

  if (slides.length === 0) return;

  function goToSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = index;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopSlider() {
    clearInterval(slideInterval);
  }

  startSlider();
  
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopSlider();
      goToSlide(parseInt(dot.dataset.slide));
      startSlider();
    });
  });

  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mouseenter', stopSlider);
    hero.addEventListener('mouseleave', startSlider);
  }
}


// ===== INTERSECTION OBSERVER SCROLL REVEALS =====
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, [data-reveal]');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Staggered delay based on position
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((el, index) => {
    // Set direction class based on data-reveal attribute
    const direction = el.dataset.reveal;
    if (direction && !el.classList.contains('reveal')) {
      el.classList.add('reveal');
      if (direction === 'up') el.classList.add('reveal-up');
      else if (direction === 'left') el.classList.add('reveal-left');
      else if (direction === 'right') el.classList.add('reveal-right');
      else if (direction === 'scale') el.classList.add('reveal-scale');
      else if (direction === 'stagger') el.classList.add('reveal-stagger');
    }
    
    // Add stagger delay for items in grids
    if (!el.dataset.delay && el.parentElement) {
      const siblings = Array.from(el.parentElement.children);
      const siblingIndex = siblings.indexOf(el);
      if (siblings.length > 1 && el.parentElement.classList.contains('products-grid') || 
          el.parentElement.classList.contains('categories-grid') ||
          el.parentElement.classList.contains('values-grid') ||
          el.parentElement.classList.contains('testimonials-grid')) {
        el.dataset.delay = siblingIndex * 100;
      }
    }
    
    observer.observe(el);
  });

  // Also observe product cards, category cards, etc. automatically
  const autoRevealElements = document.querySelectorAll(
    '.product-card, .category-card, .value-card, .testimonial-card, .section-title'
  );
  
  autoRevealElements.forEach((el, index) => {
    if (!el.classList.contains('reveal') && !el.dataset.reveal) {
      el.classList.add('reveal', 'reveal-up');
      el.dataset.delay = (index % 4) * 100;
      observer.observe(el);
    }
  });
}


// ===== PARALLAX EFFECT =====
function initParallax() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  if (parallaxElements.length === 0) return;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (inView) {
        const offset = (scrollY - el.offsetTop) * speed;
        el.style.transform = `translateY(${offset}px)`;
      }
    });
  }, { passive: true });
}

// ===== CUSTOM CURSOR (Desktop only) =====
function initCustomCursor() {
  if (window.innerWidth < 1025) return;
  
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  const cursorOuter = document.createElement('div');
  cursorOuter.className = 'custom-cursor-outer';
  
  document.body.appendChild(cursor);
  document.body.appendChild(cursorOuter);
  
  let mouseX = 0, mouseY = 0;
  let outerX = 0, outerY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX - 4 + 'px';
    cursor.style.top = mouseY - 4 + 'px';
  });
  
  // Smooth follow for outer cursor
  function animateCursor() {
    outerX += (mouseX - outerX) * 0.15;
    outerY += (mouseY - outerY) * 0.15;
    cursorOuter.style.left = outerX - 17 + 'px';
    cursorOuter.style.top = outerY - 17 + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  
  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .btn, .product-card, input, select, textarea');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursorOuter.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursorOuter.classList.remove('hovering'));
  });
}

// ===== MAGNETIC HOVER EFFECT ON BUTTONS =====
function initMagneticButtons() {
  if (window.innerWidth < 1025) return;
  
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}


// ===== IMAGE LAZY LOADING WITH FADE =====
function initImageLazyLoad() {
  const images = document.querySelectorAll('img[data-src]');
  
  if (images.length === 0) return;
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.6s ease';
        img.onload = () => {
          img.style.opacity = '1';
          img.removeAttribute('data-src');
        };
        imageObserver.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });

  images.forEach(img => imageObserver.observe(img));
}

// ===== SMOOTH COUNTER ANIMATION =====
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeOut * target);
    
    element.textContent = current.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString();
    }
  }
  
  requestAnimationFrame(update);
}

// Initialize counters when they come into view
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  
  if (counters.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// ===== DYNAMIC COPYRIGHT YEAR =====
function initDynamicYear() {
  const currentYear = new Date().getFullYear();
  
  // Update span-based year
  const yearSpans = document.querySelectorAll('.copyright-year');
  yearSpans.forEach(span => {
    span.textContent = currentYear;
  });
  
  // Fallback: update any hardcoded year in footer
  const footerBottom = document.querySelectorAll('.footer-bottom p');
  footerBottom.forEach(p => {
    p.innerHTML = p.innerHTML.replace(/\d{4}/, currentYear);
  });
}


// ===== HEADER SCROLL EFFECT =====
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ===== PRODUCT IMAGE GALLERY (Product Page) =====
function changeImage(thumb) {
  const mainImage = document.getElementById('mainImage');
  if (mainImage && thumb) {
    mainImage.src = thumb.src.replace('w=200', 'w=800');
    document.querySelectorAll('.product-gallery .thumbs img').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
  }
}

// ===== QUANTITY SELECTOR =====
function increaseQty() {
  const qty = document.getElementById('qty');
  if (qty) qty.value = parseInt(qty.value) + 1;
}

function decreaseQty() {
  const qty = document.getElementById('qty');
  if (qty && parseInt(qty.value) > 1) {
    qty.value = parseInt(qty.value) - 1;
  }
}

// ===== PRODUCT TABS - FIXED (accepts event parameter) =====
function showTab(tabName, e) {
  // Use passed event or window.event as fallback
  const evt = e || window.event;
  
  // Hide all tab content
  document.querySelectorAll('.tab-content').forEach(content => {
    content.style.display = 'none';
  });
  
  // Remove active from all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.style.borderBottom = 'none';
    btn.style.color = 'var(--text-light)';
    btn.style.fontWeight = '500';
  });
  
  // Show selected tab
  const targetTab = document.getElementById('tab-' + tabName);
  if (targetTab) {
    targetTab.style.display = 'block';
  }
  
  // Style active button
  if (evt && evt.target) {
    evt.target.style.borderBottom = '2px solid var(--gold)';
    evt.target.style.color = 'var(--black)';
    evt.target.style.fontWeight = '600';
  }
}


// ===== SHOPPING CART FUNCTIONALITY =====
let cart = JSON.parse(localStorage.getItem('siliq_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('siliq_wishlist')) || [];

function updateCartCount() {
  const badges = document.querySelectorAll('.cart-count');
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  badges.forEach(badge => {
    badge.textContent = count;
  });
}

function addToCart() {
  const product = {
    id: Date.now(),
    name: document.querySelector('.product-detail-info h1')?.textContent || 'Product',
    price: parseFloat(document.querySelector('.product-detail-info .price')?.textContent.replace('$', '')) || 0,
    quantity: parseInt(document.getElementById('qty')?.value) || 1,
    image: document.getElementById('mainImage')?.src || ''
  };
  
  cart.push(product);
  localStorage.setItem('siliq_cart', JSON.stringify(cart));
  updateCartCount();
  showNotification('Added to cart!');
}

function addToWishlist() {
  const product = {
    id: Date.now(),
    name: document.querySelector('.product-detail-info h1')?.textContent || 'Product',
    price: parseFloat(document.querySelector('.product-detail-info .price')?.textContent.replace('$', '')) || 0,
    image: document.getElementById('mainImage')?.src || ''
  };
  
  wishlist.push(product);
  localStorage.setItem('siliq_wishlist', JSON.stringify(wishlist));
  showNotification('Added to wishlist!');
}

// ===== NOTIFICATION TOAST =====
function showNotification(message) {
  const existing = document.querySelector('.notification-toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = 'notification-toast';
  toast.innerHTML = `
    <i class="fas fa-check-circle" style="color: var(--gold);"></i>
    <span>${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ===== NEWSLETTER FORM =====
function initNewsletterForm() {
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input').value;
      if (email) {
        showNotification('Thank you for subscribing!');
        newsletterForm.querySelector('input').value = '';
      }
    });
  }
}

// ===== CONTACT FORM =====
function initContactForm() {
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showNotification('Message sent successfully!');
      contactForm.reset();
    });
  }
}
