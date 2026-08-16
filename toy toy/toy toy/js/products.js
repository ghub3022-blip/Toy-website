const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('productSearch');
const filterButtons = document.querySelectorAll('.filter-btn');

const productToast = document.getElementById('productToast');

const renderProducts = (items) => {
  if (!productGrid) return;
  productGrid.innerHTML = items.map((product) => {
    const wishlist = getWishlist();
    const wishStatus = wishlist[product.id] ? 'Saved' : 'Wishlist';
    return `
    <article class="product-card">
      <div class="product-card-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-badge">${product.badge || 'Top Choices'}</span>
        ${product.discount ? `<span class="product-discount">${product.discount}</span>` : ''}
      </div>
      <div class="product-card-body">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <ul class="product-features">
          ${(product.features || []).slice(0, 2).map((feature) => `<li>${feature}</li>`).join('')}
        </ul>
        <div class="price-row">
          <span class="price">${formatCurrency(product.price)}</span>
          ${product.oldPrice ? `<span class="old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
        </div>
        <div class="product-card-actions">
          <button class="btn btn-primary" data-add="${product.id}">Add to Cart</button>
          <button class="btn btn-outline" data-wishlist="${product.id}">${wishStatus}</button>
        </div>
      </div>
    </article>
  `;
  }).join('');
};

const showToast = (message) => {
  if (!productToast) return;
  productToast.textContent = message;
  productToast.classList.remove('toast-hidden');
  productToast.classList.add('toast-visible');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    productToast.classList.remove('toast-visible');
    productToast.classList.add('toast-hidden');
  }, 1800);
};

const applyFilters = () => {
  const searchTerm = searchInput?.value.trim().toLowerCase() || '';
  const activeCategory = [...filterButtons].find((btn) => btn.classList.contains('active'))?.dataset.category || 'all';
  const filtered = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  renderProducts(filtered);
};

const productModal = document.getElementById('productModal');
const productModalBody = document.getElementById('productModalBody');

const renderProductModal = (product) => {
  if (!productModal || !productModalBody) return;

  productModalBody.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h2>${product.name}</h2>
    <p>${product.category}</p>
    <div class="product-details-row">
      <span>${formatCurrency(product.price)}</span>
      ${product.oldPrice ? `<span class="old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
    </div>
    <p>${product.description || 'A premium pick from our carefully curated collection.'}</p>
    <ul class="product-features product-features-modal">
      ${(product.features || []).slice(0, 3).map((feature) => `<li>${feature}</li>`).join('')}
    </ul>
    <div class="product-actions">
      <button class="btn btn-primary" data-add-modal="${product.id}">Add to Cart</button>
      <button class="btn btn-outline" data-wishlist-modal="${product.id}">Wishlist</button>
    </div>
  `;

  productModal.classList.remove('hidden');
  productModal.setAttribute('aria-hidden', 'false');
};

const closeProductModal = () => {
  if (!productModal) return;
  productModal.classList.add('hidden');
  productModal.setAttribute('aria-hidden', 'true');
};

const handleProductButton = (event) => {
  const target = event.target;
  if (target.matches('[data-add]')) {
    const id = Number(target.dataset.add);
    addToCart(id);
    showToast('Saved to cart');
  }
  if (target.matches('[data-wishlist]')) {
    const id = Number(target.dataset.wishlist);
    addToWishlist(id);
    showToast('Saved to wishlist');
    applyFilters();
  }
  if (target.closest('.product-card') && !target.matches('button')) {
    const productCard = target.closest('.product-card');
    const productId = Number(productCard.querySelector('[data-add]')?.dataset.add || productCard.querySelector('[data-wishlist]')?.dataset.wishlist);
    const product = products.find((product) => product.id === productId);
    if (product) {
      renderProductModal(product);
    }
  }
};

const handleModalClick = (event) => {
  const target = event.target;
  if (target.matches('[data-modal-close]')) {
    closeProductModal();
  }
  if (target.matches('[data-add-modal]')) {
    const id = Number(target.dataset.addModal);
    addToCart(id);
    showToast('Saved to cart');
    closeProductModal();
  }
  if (target.matches('[data-wishlist-modal]')) {
    const id = Number(target.dataset.wishlistModal);
    addToWishlist(id);
    showToast('Saved to wishlist');
    applyFilters();
    closeProductModal();
  }
};

window.addEventListener('DOMContentLoaded', () => {
  applyFilters();
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      applyFilters();
    });
  });

  searchInput?.addEventListener('input', applyFilters);
  productGrid?.addEventListener('click', handleProductButton);
  productModal?.addEventListener('click', handleModalClick);
});
