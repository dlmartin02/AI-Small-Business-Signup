// ============================================
// Newsletter Signup — Form Handling
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.signup-form');
  const modal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = modal.querySelector('.modal-backdrop');

  forms.forEach(initForm);

  // Close modal
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function initForm(form) {
    const nameInput = form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[type="email"]');
    const submitBtn = form.querySelector('.btn-signup');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const errorEl = form.querySelector('.form-error');

    // Clear error styling on input
    [nameInput, emailInput].forEach((input) => {
      input.addEventListener('input', () => {
        input.classList.remove('input-error');
        errorEl.classList.add('hidden');
        errorEl.textContent = '';
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Reset errors
      errorEl.classList.add('hidden');
      errorEl.textContent = '';
      nameInput.classList.remove('input-error');
      emailInput.classList.remove('input-error');

      const firstName = nameInput.value.trim();
      const email = emailInput.value.trim();

      // Validate name
      if (!firstName) {
        showError(errorEl, nameInput, 'Please enter your first name.');
        return;
      }

      // Validate email
      if (!email) {
        showError(errorEl, emailInput, 'Please enter your email address.');
        return;
      }

      if (!isValidEmail(email)) {
        showError(errorEl, emailInput, 'Please enter a valid email address.');
        return;
      }

      // Show loading state
      submitBtn.disabled = true;
      btnText.classList.add('hidden');
      btnLoading.classList.remove('hidden');
      btnLoading.setAttribute('aria-hidden', 'false');

      try {
        // Simulate API call (replace with your newsletter service endpoint)
        await simulateSignup(firstName, email);

        // Success
        nameInput.value = '';
        emailInput.value = '';
        openModal();
      } catch (err) {
        showError(errorEl, null, 'Something went wrong. Please try again.');
      } finally {
        submitBtn.disabled = false;
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        btnLoading.setAttribute('aria-hidden', 'true');
      }
    });
  }

  function showError(errorEl, input, message) {
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
    if (input) {
      input.classList.add('input-error');
      input.focus();
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function openModal() {
    modal.classList.remove('hidden');
    modalClose.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // Placeholder — replace with a real API call to your newsletter provider
  // (e.g., Mailchimp, ConvertKit, Buttondown, Resend, etc.)
  function simulateSignup(name, email) {
    return new Promise((resolve) => {
      setTimeout(resolve, 800);
    });

    // Example real integration (uncomment and adapt):
    // return fetch('https://your-api.com/subscribe', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ first_name: name, email: email }),
    // }).then((res) => {
    //   if (!res.ok) throw new Error('Signup failed');
    //   return res.json();
    // });
  }
});
