/* ===== SILIQ - Main JavaScript ===== */

// ===== MOBILE NAVIGATION =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (navMenu && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

// Close menu on link click
if (navMenu) {
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
}


// ===== HERO SLIDER =====
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-nav .dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  currentSlide = index;
  if (currentSlide >= slides.length) currentSlide = 0;
  if (currentSlide < 0) currentSlide = slides.length - 1;
  
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

// Auto-advance slider
function startSlider() {
  slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
  clearInterval(slideInterval);
}

if (slides.length > 0) {
  startSlider();
  
  // Dot navigation
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      stopSlider();
      goToSlide(parseInt(dot.dataset.slide));
      startSlider();
    });
  });

  // Pause on hover
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mouseenter', stopSlider);
    hero.addEventListener('mouseleave', startSlider);
  }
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

// ===== PRODUCT TABS (Product Page) =====
function showTab(tabName) {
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
  event.target.style.borderBottom = '2px solid var(--gold)';
  event.target.style.color = 'var(--black)';
  event.target.style.fontWeight = '600';
}


// ===== SHOPPING CART FUNCTIONALITY =====
let cart = JSON.parse(localStorage.getItem('siliq_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('siliq_wishlist')) || [];

function updateCartCount() {
  const badges = document.querySelectorAll('.cart-count');
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  badges.forEach(badge => badge.textContent = count);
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
  // Remove existing notification
  const existing = document.querySelector('.notification-toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = 'notification-toast';
  toast.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <span>${message}</span>
  `;
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: var(--black);
    color: white;
    padding: 15px 25px;
    border-radius: 5px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Montserrat', sans-serif;
    font-size: 0.9rem;
    z-index: 9999;
    animation: fadeInUp 0.3s ease;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.boxShadow = '0 5px 30px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
  }
  
  lastScroll = currentScroll;
});

// ===== SCROLL ANIMATIONS =====
function animateOnScroll() {
  const elements = document.querySelectorAll('.product-card, .category-card, .value-card, .testimonial-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });
}

// ===== NEWSLETTER FORM =====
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

// ===== CONTACT FORM =====
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Message sent successfully!');
    contactForm.reset();
  });
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  animateOnScroll();
});
