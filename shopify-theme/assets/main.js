/* ===== SILIQ - Shopify Theme JavaScript ===== */

// ===== MOBILE NAVIGATION =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
}

document.addEventListener('click', (e) => {
  if (navMenu && hamburger && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

if (navMenu) {
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      if (hamburger) hamburger.classList.remove('active');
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

function nextSlide() { goToSlide(currentSlide + 1); }

function startSlider() { slideInterval = setInterval(nextSlide, 5000); }
function stopSlider() { clearInterval(slideInterval); }

if (slides.length > 0) {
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


// ===== PRODUCT IMAGE GALLERY =====
function changeImage(thumb) {
  const mainImage = document.getElementById('mainImage');
  if (mainImage && thumb) {
    const fullUrl = thumb.dataset.full || thumb.src.replace('width=200', 'width=800');
    mainImage.src = fullUrl;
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


// ===== CART FUNCTIONS (Shopify AJAX API) =====
function updateCartQty(key, quantity) {
  fetch('/cart/change.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: key, quantity: quantity })
  })
  .then(res => res.json())
  .then(() => window.location.reload())
  .catch(err => console.error('Cart update error:', err));
}

function addToCartAjax(formData) {
  fetch('/cart/add.js', {
    method: 'POST',
    body: formData
  })
  .then(res => res.json())
  .then(data => {
    updateCartBadge();
    showNotification(data.title + ' added to cart!');
  })
  .catch(err => console.error('Add to cart error:', err));
}

function updateCartBadge() {
  fetch('/cart.js')
    .then(res => res.json())
    .then(data => {
      document.querySelectorAll('.cart-count').forEach(badge => {
        badge.textContent = data.item_count;
      });
    });
}


// ===== PRODUCT FORM AJAX SUBMIT =====
const productForm = document.getElementById('product-form');
if (productForm) {
  productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(productForm);
    addToCartAjax(formData);
  });
}


// ===== VARIANT SELECTOR =====
document.querySelectorAll('[id^="Option-"]').forEach(select => {
  select.addEventListener('change', () => {
    // Basic variant URL update
    const options = [];
    document.querySelectorAll('[id^="Option-"]').forEach(s => options.push(s.value));
    const url = new URL(window.location);
    url.searchParams.set('variant', '');
    // Let Shopify handle variant switching via theme scripts
  });
});


// ===== NOTIFICATION TOAST =====
function showNotification(message) {
  const existing = document.querySelector('.notification-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'notification-toast';
  toast.innerHTML = '<i class="fas fa-check-circle"></i><span>' + message + '</span>';
  toast.style.cssText = 'position:fixed;bottom:30px;right:30px;background:#1a1a1a;color:white;padding:15px 25px;border-radius:5px;display:flex;align-items:center;gap:10px;font-family:Montserrat,sans-serif;font-size:0.9rem;z-index:9999;box-shadow:0 10px 30px rgba(0,0,0,0.2);animation:fadeInUp 0.3s ease;';
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 100) {
    header.style.boxShadow = '0 5px 30px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
  }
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


// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
  animateOnScroll();
});
