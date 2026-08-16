const supportForm = document.getElementById('supportForm');
const supportStatus = document.getElementById('supportStatus');
let supportDisplay = null;

const validateSupportForm = () => {
  const nameInput = document.getElementById('supportName');
  const emailInput = document.getElementById('supportEmail');
  const messageInput = document.getElementById('supportMessage');

  if (!nameInput.value.trim()) {
    supportStatus.textContent = 'Please enter your name.';
    return false;
  }
  if (!emailInput.value.trim()) {
    supportStatus.textContent = 'Please enter your email.';
    return false;
  }
  if (!messageInput.value.trim()) {
    supportStatus.textContent = 'Please enter a message.';
    return false;
  }
  return true;
};

const displayFeedback = (entry) => {
  if (!supportDisplay) return;
  supportDisplay.innerHTML = `
    <div class="feedback-summary">
      <h3>Submitted feedback</h3>
      <p><strong>Name:</strong> ${entry.name}</p>
      <p><strong>Email:</strong> ${entry.email}</p>
      <p><strong>Message:</strong> ${entry.message}</p>
    </div>
  `;
};

window.addEventListener('DOMContentLoaded', () => {
  if (!supportForm) return;
  supportDisplay = document.getElementById('supportDisplay');

  supportForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateSupportForm()) return;

    const entry = {
      name: document.getElementById('supportName').value.trim(),
      email: document.getElementById('supportEmail').value.trim(),
      message: document.getElementById('supportMessage').value.trim(),
      createdAt: new Date().toISOString()
    };

    saveFeedbackEntry(entry);
    supportStatus.textContent = 'Thank you! Your message has been saved locally.';
    supportStatus.classList.add('status-success');
    displayFeedback(entry);
    supportForm.reset();
  });
});
