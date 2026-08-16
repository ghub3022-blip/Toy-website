const cartItemsContainer = document.getElementById('cartItems');
const itemsTotal = document.getElementById('itemsTotal');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCartBtn');

const renderCart = () => {
  const cart = getCart();
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = cart.length ? cart.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-details">
        <div class="cart-meta">
          <div>
            <h3>${item.name}</h3>
            <p>${item.category}</p>
          </div>
          <span class="price">${formatCurrency(item.price)}</span>
        </div>
        <div class="cart-meta">
          <div class="quantity-controls" data-id="${item.id}">
            <button data-action="decrease">-</button>
            <span>${item.quantity}</span>
            <button data-action="increase">+</button>
          </div>
          <span>Subtotal: ${formatCurrency(item.price * item.quantity)}</span>
        </div>
      </div>
    </article>
  `).join('') : '<p>Your cart is empty. Explore products to add items.</p>';

  const total = getCartTotal();
  itemsTotal.textContent = formatCurrency(total);
  cartTotal.textContent = formatCurrency(total + 5);
};

const handleCartAction = (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const productId = Number(button.closest('.quantity-controls')?.dataset.id);
  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  if (action === 'increase') {
    updateCartQuantity(productId, item.quantity + 1);
  } else if (action === 'decrease') {
    if (item.quantity > 1) {
      updateCartQuantity(productId, item.quantity - 1);
    }
  }
  renderCart();
};

if (clearCartBtn) {
  clearCartBtn.addEventListener('click', () => {
    clearCart();
    renderCart();
  });
}

window.addEventListener('DOMContentLoaded', () => {
  renderCart();
  cartItemsContainer?.addEventListener('click', handleCartAction);
});
