/* ============================================
   SAVANNAH BITES - script.js
   Features:
   1. Reservation Form Validation
   2. Bootstrap Modal (Reserve a Table)
   3. Dark Mode Toggle
   4. Lightbox Gallery
   5. Scroll Reveal Animations
   6. Alert after form submission
   7. Menu category show/hide
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ──────────────────────────────────────
     DARK MODE TOGGLE
  ────────────────────────────────────── */
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) {
    // Restore saved preference
    if (localStorage.getItem('darkMode') === 'true') {
      document.body.classList.add('dark-mode');
      darkToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    }

    darkToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('darkMode', isDark);
      this.innerHTML = isDark
        ? '<i class="bi bi-sun-fill"></i>'
        : '<i class="bi bi-moon-stars-fill"></i>';
    });
  }

  /* ──────────────────────────────────────
     SCROLL REVEAL ANIMATIONS
  ────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, 100);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );
    reveals.forEach(el => revealObserver.observe(el));
  }

  /* ──────────────────────────────────────
     STAT COUNTER ANIMATION
  ────────────────────────────────────── */
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNumbers.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 16);
  }

  /* ──────────────────────────────────────
     RESERVATION FORM VALIDATION (Modal)
  ────────────────────────────────────── */
  const reserveForm = document.getElementById('reserveForm');
  if (reserveForm) {
    reserveForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let valid = true;

      // Clear previous states
      reserveForm.querySelectorAll('.form-control, .form-select')
        .forEach(el => el.classList.remove('is-invalid', 'is-valid'));

      // Name
      const name = document.getElementById('rName');
      if (!name || name.value.trim().length < 2) {
        showError(name, 'Please enter your full name (at least 2 characters).');
        valid = false;
      } else {
        showValid(name);
      }

      // Email
      const email = document.getElementById('rEmail');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        valid = false;
      } else {
        showValid(email);
      }

      // Phone
      const phone = document.getElementById('rPhone');
      if (phone && phone.value.trim().length < 7) {
        showError(phone, 'Please enter a valid phone number.');
        valid = false;
      } else if (phone) {
        showValid(phone);
      }

      // Date
      const date = document.getElementById('rDate');
      if (!date || !date.value) {
        showError(date, 'Please select a reservation date.');
        valid = false;
      } else {
        const selected = new Date(date.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
          showError(date, 'Date cannot be in the past.');
          valid = false;
        } else {
          showValid(date);
        }
      }

      // Time
      const time = document.getElementById('rTime');
      if (!time || !time.value) {
        showError(time, 'Please select a time.');
        valid = false;
      } else {
        showValid(time);
      }

      // Guests
      const guests = document.getElementById('rGuests');
      if (!guests || parseInt(guests.value) < 1 || parseInt(guests.value) > 20) {
        showError(guests, 'Please enter a valid number of guests (1–20).');
        valid = false;
      } else {
        showValid(guests);
      }

      if (valid) {
        submitReservation();
      }
    });
  }

  /* ──────────────────────────────────────
     CONTACT FORM VALIDATION (contact.html)
  ────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let valid = true;

      contactForm.querySelectorAll('.form-control, .form-select')
        .forEach(el => el.classList.remove('is-invalid', 'is-valid'));

      const cName = document.getElementById('cName');
      if (!cName || cName.value.trim().length < 2) {
        showError(cName, 'Name is required.');
        valid = false;
      } else { showValid(cName); }

      const cEmail = document.getElementById('cEmail');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!cEmail || !emailRegex.test(cEmail.value.trim())) {
        showError(cEmail, 'A valid email is required.');
        valid = false;
      } else { showValid(cEmail); }

      const cPhone = document.getElementById('cPhone');
      if (cPhone && cPhone.value.trim().length > 0 && cPhone.value.trim().length < 7) {
        showError(cPhone, 'Enter a valid phone number.');
        valid = false;
      } else if (cPhone) { showValid(cPhone); }

      const cDate = document.getElementById('cDate');
      if (cDate && cDate.value) {
        const sel = new Date(cDate.value);
        const tod = new Date(); tod.setHours(0,0,0,0);
        if (sel < tod) {
          showError(cDate, 'Reservation date cannot be in the past.');
          valid = false;
        } else { showValid(cDate); }
      }

      const cPeople = document.getElementById('cPeople');
      if (!cPeople || parseInt(cPeople.value) < 1) {
        showError(cPeople, 'Enter number of guests.');
        valid = false;
      } else { showValid(cPeople); }

      if (valid) {
        const successMsg = document.getElementById('formSuccess');
        if (successMsg) {
          contactForm.style.display = 'none';
          successMsg.style.display = 'block';
        } else {
          showToast('✅ Reservation confirmed! We\'ll see you soon at Savannah Bites.', 'success');
          contactForm.reset();
          contactForm.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
        }
      }
    });
  }

  /* ──────────────────────────────────────
     MODAL SUBMIT
  ────────────────────────────────────── */
  function submitReservation() {
    const modal = document.getElementById('reserveModal');
    const form  = document.getElementById('reserveForm');

    // Show success inside modal
    const successDiv = document.getElementById('modalSuccess');
    if (successDiv) {
      form.style.display = 'none';
      successDiv.style.display = 'block';
    } else {
      // Close modal and show toast
      const bsModal = bootstrap.Modal.getInstance(modal);
      if (bsModal) bsModal.hide();
      showToast('🎉 Reservation request sent! We\'ll confirm shortly.', 'success');
    }
  }

  /* ──────────────────────────────────────
     TOAST NOTIFICATION
  ────────────────────────────────────── */
  function showToast(message, type = 'success') {
    const existing = document.getElementById('savannahToast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'savannahToast';
    toast.style.cssText = `
      position: fixed; bottom: 90px; right: 30px; z-index: 9999;
      background: ${type === 'success' ? 'var(--green, #2D5016)' : '#8B1A0A'};
      color: #FDF6E3; padding: 16px 24px; border-radius: 12px;
      font-family: 'Nunito', sans-serif; font-size: 0.95rem;
      box-shadow: 0 8px 32px rgba(0,0,0,0.25);
      max-width: 360px; line-height: 1.5;
      transform: translateY(20px); opacity: 0;
      transition: all 0.4s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });

    setTimeout(() => {
      toast.style.transform = 'translateY(20px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  }

  /* ──────────────────────────────────────
     FORM HELPERS
  ────────────────────────────────────── */
  function showError(el, message) {
    if (!el) return;
    el.classList.add('is-invalid');
    el.classList.remove('is-valid');
    let fb = el.parentElement.querySelector('.invalid-feedback');
    if (!fb) {
      fb = document.createElement('div');
      fb.className = 'invalid-feedback';
      el.parentElement.appendChild(fb);
    }
    fb.textContent = message;
  }

  function showValid(el) {
    if (!el) return;
    el.classList.add('is-valid');
    el.classList.remove('is-invalid');
  }

  /* ──────────────────────────────────────
     LIGHTBOX (Gallery)
  ────────────────────────────────────── */
  const lightbox       = document.getElementById('lightbox');
  const lightboxImg    = document.getElementById('lightboxImg');
  const lightboxCaption= document.getElementById('lightboxCaption');
  const lightboxClose  = document.getElementById('lightboxClose');

  if (lightbox) {
    document.querySelectorAll('[data-lightbox]').forEach(item => {
      item.addEventListener('click', function () {
        const src     = this.getAttribute('data-lightbox');
        const caption = this.getAttribute('data-caption') || '';
        lightboxImg.src = src;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      lightboxImg.src = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ──────────────────────────────────────
     GALLERY FILTER
  ────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.gallery-filter .btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');
        const items  = document.querySelectorAll('.gallery-item-wrapper');

        items.forEach(item => {
          const cat = item.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            item.style.display = 'block';
            item.style.animation = 'fadeSlideUp 0.4s ease';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ──────────────────────────────────────
     MENU TABS SHOW/HIDE
  ────────────────────────────────────── */
  const menuTabs = document.querySelectorAll('.menu-tabs .nav-link');
  if (menuTabs.length) {
    menuTabs.forEach(tab => {
      tab.addEventListener('click', function () {
        menuTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }

  /* ──────────────────────────────────────
     NAVBAR ACTIVE LINK
  ────────────────────────────────────── */
  const navLinks = document.querySelectorAll('.navbar-savannah .nav-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ──────────────────────────────────────
     RESET MODAL FORM on hide
  ────────────────────────────────────── */
  const reserveModal = document.getElementById('reserveModal');
  if (reserveModal) {
    reserveModal.addEventListener('hidden.bs.modal', function () {
      const form     = document.getElementById('reserveForm');
      const success  = document.getElementById('modalSuccess');
      if (form)    { form.style.display = 'block'; form.reset(); }
      if (success) { success.style.display = 'none'; }
      if (form) {
        form.querySelectorAll('.is-valid, .is-invalid')
          .forEach(el => el.classList.remove('is-valid', 'is-invalid'));
      }
    });
  }

  /* ──────────────────────────────────────
     SET MIN DATE on date inputs
  ────────────────────────────────────── */
  const dateInputs = document.querySelectorAll('input[type="date"]');
  const today = new Date().toISOString().split('T')[0];
  dateInputs.forEach(input => {
    input.setAttribute('min', today);
  });

});
