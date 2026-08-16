const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

const toggleMobileNav = () => {
  if (!navToggle || !navLinks) return;
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
};

const closeMobileNav = () => {
  if (!navToggle || !navLinks) return;
  navLinks.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
};

if (navToggle && navLinks) {
  navToggle.addEventListener('click', toggleMobileNav);
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });
}

const updateCartNavCount = () => {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('[data-cart-count]').forEach((countEl) => {
    countEl.textContent = count;
  });
};

const saveNewsletterEmail = (email) => {
  localStorage.setItem('toyHavenNewsletter', email);
};

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem('toyHavenCart')) || [];
  } catch {
    return [];
  }
};

const saveCart = (cart) => {
  localStorage.setItem('toyHavenCart', JSON.stringify(cart));
  updateCartNavCount();
};

const getWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem('toyHavenWishlist')) || {};
  } catch {
    return {};
  }
};

const saveWishlist = (wishlist) => {
  localStorage.setItem('toyHavenWishlist', JSON.stringify(wishlist));
};

const getOrderHistory = () => {
  try {
    return JSON.parse(localStorage.getItem('toyHavenOrders')) || [];
  } catch {
    return [];
  }
};

const saveOrderHistory = (orders) => {
  localStorage.setItem('toyHavenOrders', JSON.stringify(orders));
};

const getFeedback = () => {
  try {
    return JSON.parse(localStorage.getItem('toyHavenFeedback')) || [];
  } catch {
    return [];
  }
};

const saveFeedback = (feedback) => {
  localStorage.setItem('toyHavenFeedback', JSON.stringify(feedback));
};

const formatCurrency = (value) => `RS ${value.toFixed(2)}`;

const products = [
  { id: 1, name: 'Dragon Empress Figurine', category: 'Figurines', price: 1299.99, oldPrice: 1499.99, discount: '10% off', badge: 'Top Choices', image: 'assets/Dragon Empress Figurine.png' },
  { id: 2, name: 'Retro Robot Toy', category: 'Toys', price: 1099.99, oldPrice: 1299.99, discount: '20% off', badge: 'Top Choices', image: 'assets/Retro Robot Toy.png' },
  { id: 3, name: 'Mystery Quest Board Game', category: 'Board Games', price: 1199.99, oldPrice: 1399.99, discount: '10% off', badge: 'Top Choices', image: 'assets/Mystery Quest Board Game.png' },
  { id: 4, name: 'Speedway Diecast Car', category: 'Diecast Cars', price: 1149.99, oldPrice: 1349.99, discount: '10% off', badge: 'Top Choices', image: 'assets/Speedway Diecast Car.png' },
  { id: 5, name: 'Fantasy Knight Figurine', category: 'Figurines', price: 1249.99, oldPrice: 1449.99, discount: '10% off', badge: 'Top Choices', image: 'assets/Fantasy Knight Figurine.png' },
  { id: 6, name: 'Space Explorer Toy', category: 'Toys', price: 1099.99, oldPrice: 1249.99, discount: '10% off', badge: 'Top Choices', image: 'assets/Space Explorer Toy.png' },
  { id: 7, name: 'Strategy Empire Board Game', category: 'Board Games', price: 1349.99, oldPrice: 1549.99, discount: '10% off', badge: 'Top Choices', image: 'assets/Strategy Empire Board Game.jpg' },
  { id: 8, name: 'Classic Racer Diecast', category: 'Diecast Cars', price: 1199.99, oldPrice: 1399.99, discount: '10% off', badge: 'Top Choices', image: 'assets/Classic Racer Diecast.png' }
];

products.forEach((product) => {
  if (!product.features) {
    product.features = ['Collector-grade quality', 'Gift-ready packaging'];
  }
  if (!product.description) {
    product.description = `A premium addition to our ${product.category.toLowerCase()} collection.`;
  }
});

const getFeaturedProductOfDay = () => {
  try {
    const today = new Date().toDateString();
    const cached = localStorage.getItem('toyHavenFeaturedCache');
    
    if (cached) {
      const { date, productId } = JSON.parse(cached);
      if (date === today) return productId;
    }
    
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const featuredId = (dayOfYear % products.length) + 1;
    
    localStorage.setItem('toyHavenFeaturedCache', JSON.stringify({ date: today, productId: featuredId }));
    return featuredId;
  } catch {
    return 1;
  }
};

const displayFeaturedProductOfDay = () => {
  const featuredContainer = document.getElementById('featuredProductOfDay');
  if (!featuredContainer) return;
  
  const featuredId = getFeaturedProductOfDay();
  const product = products.find((p) => p.id === featuredId);
  if (!product) return;
  
  featuredContainer.innerHTML = `
    <div class="featured-product-banner">
      <div class="featured-content">
        <span class="featured-label">🌟 Featured Product of the Day</span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="featured-price-section">
          <span class="current-price">${formatCurrency(product.price)}</span>
          ${product.oldPrice ? `<span class="original-price">${formatCurrency(product.oldPrice)}</span>` : ''}
          ${product.discount ? `<span class="featured-discount">${product.discount}</span>` : ''}
        </div>
        <div class="featured-actions">
          <button class="btn btn-primary" data-featured-add="${product.id}">Add to Cart</button>
          <button class="btn btn-outline" data-featured-wishlist="${product.id}">Save to Wishlist</button>
        </div>
      </div>
      <div class="featured-image">
        <img src="${product.image}" alt="${product.name}" />
        <span class="featured-badge">Today's Pick</span>
      </div>
    </div>
  `;
};

const addToCart = (productId) => {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    const product = products.find((item) => item.id === productId);
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
};

const updateCartQuantity = (productId, newQuantity) => {
  const cart = getCart().map((item) => {
    if (item.id === productId) {
      return { ...item, quantity: Math.max(1, newQuantity) };
    }
    return item;
  });
  saveCart(cart);
};

const clearCart = () => {
  localStorage.removeItem('toyHavenCart');
  updateCartNavCount();
};

const getCartTotal = () => {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
};

const addToWishlist = (productId) => {
  const wishlist = getWishlist();
  if (!wishlist[productId]) {
    wishlist[productId] = { status: 'Interested', addedAt: new Date().toISOString() };
  }
  saveWishlist(wishlist);
};

const setWishlistStatus = (productId, status) => {
  const wishlist = getWishlist();
  if (!wishlist[productId]) return;

  if (status === 'Not Interested') {
    delete wishlist[productId];
  } else {
    wishlist[productId].status = status;
  }

  saveWishlist(wishlist);
};

const saveOrder = (order) => {
  const orders = getOrderHistory();
  orders.push(order);
  saveOrderHistory(orders);
};

const saveFeedbackEntry = (entry) => {
  const feedback = getFeedback();
  feedback.push(entry);
  saveFeedback(feedback);
};

const initNewsletterForm = () => {
  const form = document.getElementById('newsletterForm');
  const emailInput = document.getElementById('newsletterEmail');
  const statusText = document.getElementById('newsletterStatus');
  if (!form || !emailInput || !statusText) return;

  const savedEmail = localStorage.getItem('toyHavenNewsletter');
  if (savedEmail) {
    emailInput.value = savedEmail;
    statusText.textContent = `Subscribed with ${savedEmail}. Your email is saved locally.`;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!email) {
      statusText.textContent = 'Please enter a valid email address.';
      return;
    }
    saveNewsletterEmail(email);
    statusText.textContent = `Thanks for subscribing! ${email} is saved locally.`;
  });
};

const initQRCode = () => {
  const qrImg = document.getElementById('siteQrCode');
  if (!qrImg) return;
  const url = window.location.href;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(url)}`;
  qrImg.src = qrUrl;
  qrImg.alt = `QR code for ${url}`;
};

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem('toyHavenUsers')) || {};
  } catch {
    return {};
  }
};

const saveUsers = (users) => {
  localStorage.setItem('toyHavenUsers', JSON.stringify(users));
};

const setAuthenticatedUser = (email) => {
  localStorage.setItem('toyHavenAuth', email);
};

const getAuthenticatedUser = () => localStorage.getItem('toyHavenAuth');

const openAuthModal = (mode = 'login') => {
  const modal = document.getElementById('authModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  switchAuthTab(mode);
};

const closeAuthModal = () => {
  const modal = document.getElementById('authModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
};

const switchAuthTab = (mode) => {
  const switches = document.querySelectorAll('[data-auth-switch]');
  const forms = document.querySelectorAll('[data-auth-form]');
  switches.forEach((button) => {
    button.classList.toggle('active', button.dataset.authSwitch === mode);
  });
  forms.forEach((form) => {
    form.classList.toggle('hidden', form.dataset.authForm !== mode);
  });
};

const updateAuthStatusMessage = (message) => {
  const status = document.getElementById('authStatus');
  if (status) status.textContent = message;
};

const handleAuthSubmit = (event) => {
  event.preventDefault();
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  const mode = form.dataset.authForm;
  const email = form.querySelector('input[type="email"]')?.value.trim();
  const password = form.querySelector('input[type="password"]')?.value.trim();
  if (!email || !password) {
    updateAuthStatusMessage('Please fill both your Gmail and password.');
    return;
  }

  const users = getUsers();
  if (mode === 'signup') {
    if (users[email]) {
      updateAuthStatusMessage('This Gmail is already registered.');
      return;
    }
    if (password.length < 6) {
      updateAuthStatusMessage('Password must be at least 6 characters.');
      return;
    }
    users[email] = { password };
    saveUsers(users);
    setAuthenticatedUser(email);
    updateAuthStatusMessage(`Welcome! ${email} is now signed up and logged in.`);
    form.reset();
    return;
  }

  if (mode === 'login') {
    const user = users[email];
    if (!user || user.password !== password) {
      updateAuthStatusMessage('Gmail or password is incorrect.');
      return;
    }
    setAuthenticatedUser(email);
    updateAuthStatusMessage(`Logged in as ${email}.`);
    form.reset();
    return;
  }
};

const createWhatsAppWidget = () => {
  if (document.getElementById('whatsappWidget')) return;
  const widget = document.createElement('div');
  widget.id = 'whatsappWidget';
  widget.className = 'whatsapp-chat-widget';
  widget.innerHTML = `
    <a class="whatsapp-chat-link" href="https://wa.me/1234567890" target="_blank" rel="noreferrer noopener">
      <span class="whatsapp-chat-bubble">Message us</span>
      <span class="whatsapp-icon" aria-hidden="true">\n        <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.52 3.49A11.82 11.82 0 0 0 12.05.05C6.18.05 1.38 4.85 1.38 10.72c0 1.92.49 3.79 1.42 5.44L.01 24l7.03-2.33a11.76 11.76 0 0 0 5.99 1.54h.02c5.87 0 10.68-4.8 10.68-10.68 0-2.86-1.11-5.54-3.1-7.54Zm-8.47 16.1h-.01a10.02 10.02 0 0 1-5.12-1.41l-.37-.22-4.17 1.39 1.39-4.06-.24-.41A9.9 9.9 0 0 1 2.1 10.7c0-5.31 4.33-9.64 9.65-9.64 2.58 0 5 .99 6.82 2.8a9.62 9.62 0 0 1 2.82 6.84c0 5.31-4.33 9.64-9.65 9.64Zm5.5-7.58c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.8.97-.98 1.17-.18.2-.36.22-.67.07-.3-.15-1.27-.47-2.42-1.48-.9-.8-1.5-1.79-1.68-2.09-.18-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.51-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5-.17 0-.37 0-.57 0-.2 0-.52.07-.79.37-.27.3-1.02 1-1.02 2.44 0 1.43 1.05 2.81 1.2 3 .15.17 2.08 3.2 5.05 4.49.71.31 1.26.5 1.69.64.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.08-.12-.3-.18-.62-.33Z"/>
        </svg>
      </span>
    </a>
  `;
  document.body.appendChild(widget);
};

const initAuthModal = () => {
  document.querySelectorAll('[data-auth-open]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      openAuthModal(link.dataset.authOpen || 'login');
    });
  });

  document.querySelectorAll('[data-auth-close]').forEach((button) => {
    button.addEventListener('click', () => closeAuthModal());
  });

  document.querySelectorAll('[data-auth-switch]').forEach((button) => {
    button.addEventListener('click', () => switchAuthTab(button.dataset.authSwitch || 'login'));
  });

  document.querySelectorAll('[data-auth-form]').forEach((form) => {
    form.addEventListener('submit', handleAuthSubmit);
  });
};

const startHeroCarousel = () => {
  const slides = [...document.querySelectorAll('.hero-carousel .slide')];
  const heroTitle = document.getElementById('heroSlideTitle');
  const heroCopy = document.getElementById('heroSlideCopy');
  if (!slides.length) return;

  const updateHeroDetails = (index) => {
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('active', slideIndex === index);
    });

    const activeSlide = slides[index];
    if (heroTitle && activeSlide) {
      heroTitle.textContent = activeSlide.dataset.title || 'Featured collection';
    }
    if (heroCopy && activeSlide) {
      heroCopy.textContent = activeSlide.dataset.copy || 'Explore premium picks for every kind of collector.';
    }
  };

  let activeIndex = 0;
  updateHeroDetails(activeIndex);
  setInterval(() => {
    activeIndex = (activeIndex + 1) % slides.length;
    updateHeroDetails(activeIndex);
  }, 4500);
};

const initAccordion = () => {
  const buttons = document.querySelectorAll('.accordion-button');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const panel = button.nextElementSibling;
      const expanded = panel.style.maxHeight && panel.style.maxHeight !== '0px';
      document.querySelectorAll('.accordion-panel').forEach((otherPanel) => {
        otherPanel.style.maxHeight = null;
      });
      if (!expanded) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
};

window.addEventListener('DOMContentLoaded', () => {
  updateCartNavCount();
  initNewsletterForm();
  initAuthModal();
  initQRCode();
  createWhatsAppWidget();
  startHeroCarousel();
  initAccordion();
  displayFeaturedProductOfDay();

  document.addEventListener('click', (event) => {
    if (event.target.matches('[data-featured-add]')) {
      const id = Number(event.target.dataset.featuredAdd);
      addToCart(id);
      document.getElementById('productToast')?.classList.remove('toast-hidden');
      document.getElementById('productToast')?.classList.add('toast-visible');
      document.getElementById('productToast').textContent = 'Saved to cart';
    }
    if (event.target.matches('[data-featured-wishlist]')) {
      const id = Number(event.target.dataset.featuredWishlist);
      addToWishlist(id);
      document.getElementById('productToast')?.classList.remove('toast-hidden');
      document.getElementById('productToast')?.classList.add('toast-visible');
      document.getElementById('productToast').textContent = 'Saved to wishlist';
    }
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch((error) => {
      console.warn('Service worker registration failed:', error);
    });
  }
});
