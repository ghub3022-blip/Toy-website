const wishlistList = document.getElementById('wishlistList');

const renderWishlist = () => {
  const data = getWishlist();
  const entries = Object.entries(data);
  if (!wishlistList) return;
  wishlistList.innerHTML = entries.length ? entries.map(([id, item]) => {
    const product = products.find((product) => product.id === Number(id));
    if (!product) return '';
    return `
      <article class="wishlist-card">
        <img src="${product.image}" alt="${product.name}" />
        <div>
          <div class="wishlist-meta">
            <div>
              <h3>${product.name}</h3>
              <p>${product.category}</p>
            </div>
            <span>${item.status}</span>
          </div>
          <p class="price">${formatCurrency(product.price)}</p>
          <div class="tag-group">
            <button class="wishlist-tag ${item.status === 'Interested' ? 'active' : ''}" data-id="${id}" data-status="Interested">Interested</button>
            <button class="wishlist-tag ${item.status === 'Owned' ? 'active' : ''}" data-id="${id}" data-status="Owned">Owned</button>
            <button class="wishlist-tag ${item.status === 'Not Interested' ? 'active' : ''}" data-id="${id}" data-status="Not Interested">Not Interested</button>
          </div>
        </div>
      </article>
    `;
  }).join('') : '<p>No wishlist items yet. Use the products page to save favorites.</p>';
};

window.addEventListener('DOMContentLoaded', () => {
  renderWishlist();
  wishlistList?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-id]');
    if (!button) return;
    const productId = Number(button.dataset.id);
    const status = button.dataset.status;
    setWishlistStatus(productId, status);
    renderWishlist();
  });
});
