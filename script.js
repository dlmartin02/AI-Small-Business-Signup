// ============================================
// Precision Auto Body — Website Scripts
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar scroll effect ---
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --- Mobile navigation toggle ---
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --- Success Modal ---
  const modal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = modal.querySelector('.modal-backdrop');

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function openModal() {
    modal.classList.remove('hidden');
    modalClose.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // --- Estimate Form Handling ---
  const estimateForm = document.getElementById('estimate-form');
  const formStatus = document.getElementById('form-status');

  if (estimateForm) {
    estimateForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Clear status
      formStatus.classList.add('hidden');
      formStatus.textContent = '';
      formStatus.className = 'form-status hidden';

      const submitBtn = estimateForm.querySelector('.btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');

      // Basic validation
      const name = estimateForm.querySelector('#est-name').value.trim();
      const phone = estimateForm.querySelector('#est-phone').value.trim();
      const email = estimateForm.querySelector('#est-email').value.trim();
      const service = estimateForm.querySelector('#est-service').value;

      // Validate required fields
      let hasError = false;
      estimateForm.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));

      if (!name) {
        estimateForm.querySelector('#est-name').classList.add('input-error');
        hasError = true;
      }
      if (!phone) {
        estimateForm.querySelector('#est-phone').classList.add('input-error');
        hasError = true;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        estimateForm.querySelector('#est-email').classList.add('input-error');
        hasError = true;
      }
      if (!service) {
        estimateForm.querySelector('#est-service').classList.add('input-error');
        hasError = true;
      }

      if (hasError) {
        formStatus.textContent = 'Please fill in all required fields correctly.';
        formStatus.className = 'form-status error';
        formStatus.classList.remove('hidden');
        return;
      }

      // Show loading
      submitBtn.disabled = true;
      if (btnText) btnText.classList.add('hidden');
      if (btnLoading) btnLoading.classList.remove('hidden');

      // Simulate form submission (replace with actual endpoint)
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success
        estimateForm.reset();
        openModal();
      } catch (err) {
        formStatus.textContent = 'Something went wrong. Please try again or call us directly.';
        formStatus.className = 'form-status error';
        formStatus.classList.remove('hidden');
      } finally {
        submitBtn.disabled = false;
        if (btnText) btnText.classList.remove('hidden');
        if (btnLoading) {
          btnLoading.classList.add('hidden');
          btnLoading.setAttribute('aria-hidden', 'true');
        }
      }
    });

    // Clear error styling on input
    estimateForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('input-error');
      });
      field.addEventListener('change', () => {
        field.classList.remove('input-error');
      });
    });
  }

  // --- Scroll-triggered animations ---
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        animateOnScroll.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animateElements = document.querySelectorAll(
    '.service-card, .testimonial-card, .process-step, .gallery-item, .about-feature, .contact-item'
  );

  animateElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${index % 3 * 0.1}s, transform 0.5s ease ${index % 3 * 0.1}s`;
    animateOnScroll.observe(el);
  });

  // Add CSS for animation
  const style = document.createElement('style');
  style.textContent = `
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  // --- Active nav link highlighting ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.btn-nav)');

  function highlightNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
});
