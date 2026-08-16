const checkoutForm = document.getElementById('checkoutForm');
const summaryList = document.getElementById('summaryList');
const finalTotal = document.getElementById('finalTotal');
const orderFeedback = document.getElementById('orderFeedback');

const renderCheckoutSummary = () => {
  const cart = getCart();
  if (!summaryList || !finalTotal) return;
  summaryList.innerHTML = cart.length ? cart.map((item) => `
    <div class="summary-line">
      <span>${item.name} x${item.quantity}</span>
      <span>${formatCurrency(item.price * item.quantity)}</span>
    </div>
  `).join('') : '<p>Your cart is empty. Add items before checking out.</p>';

  const total = getCartTotal() + 5;
  finalTotal.textContent = formatCurrency(total);
};

const showOrderConfirmation = () => {
  if (!orderFeedback) return;
  orderFeedback.hidden = false;
};

const validateField = (field, message) => {
  if (!field || !field.value.trim()) {
    alert(message);
    return false;
  }
  return true;
};

window.addEventListener('DOMContentLoaded', () => {
  renderCheckoutSummary();

  if (!checkoutForm) return;
  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('emailAddress');
    const addressInput = document.getElementById('deliveryAddress');
    const paymentInput = document.querySelector('input[name="paymentMethod"]:checked');

    if (!validateField(nameInput, 'Please enter your full name.')) return;
    if (!validateField(emailInput, 'Please enter your email address.')) return;
    if (!validateField(addressInput, 'Please enter your delivery address.')) return;
    if (!paymentInput) {
      alert('Please choose a payment method.');
      return;
    }

    const order = {
      id: Date.now(),
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      address: addressInput.value.trim(),
      paymentMethod: paymentInput.value,
      total: getCartTotal() + 5,
      items: getCart(),
      createdAt: new Date().toISOString()
    };
    saveOrder(order);
    clearCart();
    renderCheckoutSummary();
    showOrderConfirmation();
  });
});
