/* ==========================================================================
   POINT CYBER — script.js
   Vanilla JS only. Organised by feature so each block can be edited on its own.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------
     0. WHATSAPP NUMBER (edit this once, it updates every WhatsApp link)
  ------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = '254746313972'; // Point Cyber — Diberias Momanyi

  document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  });

  /* ------------------------------------------------------------------
     1. LOADING ANIMATION
     Hides the loader once the page (and fonts) are ready.
  ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  const hideLoader = () => {
    if (!loader) return;
    loader.classList.add('loaded');
    setTimeout(() => loader.remove(), 600);
  };
  // Small minimum delay so the animation is actually visible, then hide.
  window.addEventListener('load', () => setTimeout(hideLoader, 450));
  // Safety net in case 'load' is delayed by slow assets.
  setTimeout(hideLoader, 2500);

  /* ------------------------------------------------------------------
     2. STICKY NAVBAR (adds a background once the user scrolls)
  ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const onScrollNavbar = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  onScrollNavbar();
  window.addEventListener('scroll', onScrollNavbar, { passive: true });

  /* ------------------------------------------------------------------
     3. MOBILE NAVIGATION MENU
  ------------------------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navLinksWrap = document.getElementById('navLinks');

  const closeMobileMenu = () => {
    hamburger.classList.remove('open');
    navLinksWrap.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navLinksWrap.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu whenever a link is tapped.
  navLinksWrap.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ------------------------------------------------------------------
     4. SMOOTH SCROLL (native CSS scroll-behavior already helps; this
     adds fallback support + keeps focus for accessibility)
  ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ------------------------------------------------------------------
     5. ACTIVE NAVIGATION HIGHLIGHTING
     Uses IntersectionObserver to mark the nav link for the section
     currently in view.
  ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id]');
  const navLinkFor = id => document.querySelector(`.nav-link[href="#${id}"]`);

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = navLinkFor(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
        link.classList.add('active-link');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => navObserver.observe(section));

  /* ------------------------------------------------------------------
     6. SCROLL / FADE-IN ANIMATIONS FOR SECTION CONTENT
     Any element with class="reveal" fades + slides up into view once.
  ------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ------------------------------------------------------------------
     7. BACK TO TOP BUTTON
  ------------------------------------------------------------------ */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 480);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------
     8. SERVICES — data-driven so new services are a one-line edit
  ------------------------------------------------------------------ */
  const SERVICES = [
    { icon: '🖨️', title: 'Printing', desc: 'Fast black & white and colour printing while you wait.' },
    { icon: '📄', title: 'Photocopying', desc: 'Clear, affordable copies of any document, any quantity.' },
    { icon: '🖥️', title: 'Scanning', desc: 'Scan documents to PDF or image, sent straight to your email.' },
    { icon: '⌨️', title: 'Typing', desc: 'Professional typing and formatting for reports and letters.' },
    { icon: '📚', title: 'Binding', desc: 'Spiral and comb binding for projects, reports and CVs.' },
    { icon: '🧾', title: 'Lamination', desc: 'Protect certificates, IDs and cards with clean lamination.' },
    { icon: '🪪', title: 'Passport Photos', desc: 'Instant, compliant passport and ID photos.' },
    { icon: '🏛️', title: 'KRA Services', desc: 'PIN registration, returns filing and KRA support.' },
    { icon: '🌐', title: 'eCitizen Services', desc: 'Applications and payments through the eCitizen portal.' },
    { icon: '🎓', title: 'HELB Applications', desc: 'New applications, subsequent loans and HELB portal help.' },
    { icon: '🏫', title: 'KUCCPS Applications', desc: 'Course placement, revision and KUCCPS portal support.' },
    { icon: '🩺', title: 'NHIF / SHA Registration', desc: 'Registration and updates for national health cover.' },
    { icon: '🛡️', title: 'NSSF Registration', desc: 'Member registration and NSSF statement assistance.' },
    { icon: '💼', title: 'Online Job Applications', desc: 'Complete online applications accurately and on time.' },
    { icon: '📝', title: 'CV Writing', desc: 'Clean, professional CVs and cover letters that stand out.' },
    { icon: '📧', title: 'Email Creation', desc: 'Set up a professional email address, ready to use.' },
    { icon: '🧑‍💻', title: 'Online Exams', desc: 'A quiet, reliable station to sit online tests and exams.' },
    { icon: '✏️', title: 'Document Editing', desc: 'Formatting, proofreading and editing for any document.' },
    { icon: '🎨', title: 'Graphic Design', desc: 'Flyers, banners and social media designs that pop.' },
    { icon: '🔷', title: 'Logo Design', desc: 'Simple, memorable logos for your business or brand.' },
    { icon: '🗂️', title: 'Business Cards', desc: 'Sharp, professional business card design and printing.' },
    { icon: '📢', title: 'Posters', desc: 'Eye-catching posters for events, promos and announcements.' },
    { icon: '🏅', title: 'Certificates', desc: 'Design and printing of certificates and awards.' },
    { icon: '📖', title: 'Academic Research Assistance', desc: 'Support with proposals, references and formatting.' },
    { icon: '📊', title: 'SPSS Data Analysis', desc: 'Data entry, cleaning and analysis for academic work.' },
    { icon: '🌍', title: 'Website Development', desc: 'Simple, modern websites for individuals and businesses.' },
    { icon: '🧑‍🏫', title: 'Computer Training', desc: 'Beginner-friendly computer and internet skills training.' },
    { icon: '🔎', title: 'Internet Browsing', desc: 'Comfortable, reliable internet access by the hour.' },
  ];

  const serviceGrid = document.getElementById('serviceGrid');
  if (serviceGrid) {
    serviceGrid.innerHTML = SERVICES.map(s => `
      <div class="service-card reveal">
        <div class="service-icon" aria-hidden="true">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    `).join('');
    // Newly injected .reveal cards need to be observed too.
    serviceGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     9. GALLERY — placeholder tiles, easy to swap for real <img> tags
     To replace a tile with a real photo, swap the <div class="gallery-item">
     block for: <div class="gallery-item"><img src="your-photo.jpg" alt="..."></div>
  ------------------------------------------------------------------ */
  const GALLERY_LABELS = [
    'Front Desk', 'Printing Station', 'Customer at Work',
    'Design Corner', 'Scanning Area', 'Our Team'
  ];

  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY_LABELS.map(label => `
      <div class="gallery-item reveal">
        <span>Replace with photo:<br><strong>${label}</strong></span>
      </div>
    `).join('');
    galleryGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  // Mark existing static sections for reveal-on-scroll too.
  document.querySelectorAll('.about-grid, .receipt, .owner-inner, .contact-grid').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------
     10. CONTACT FORM VALIDATION
  ------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  const validators = {
    fullName: value => value.trim().length >= 2 || 'Please enter your full name.',
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || 'Please enter a valid email address.',
    phone: value => /^(\+?254|0)[17]\d{8}$/.test(value.replace(/\s/g, '')) || 'Please enter a valid Kenyan phone number.',
    message: value => value.trim().length >= 10 || 'Message should be at least 10 characters.',
  };

  const showFieldError = (field, message) => {
    const row = document.getElementById(field).closest('.form-row');
    const errorEl = document.getElementById(`err-${field}`);
    row.classList.toggle('invalid', Boolean(message));
    errorEl.textContent = message || '';
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      Object.keys(validators).forEach(field => {
        const input = document.getElementById(field);
        const result = validators[field](input.value);
        if (result !== true) {
          showFieldError(field, result);
          isValid = false;
        } else {
          showFieldError(field, '');
        }
      });

      if (!isValid) {
        status.textContent = 'Please fix the highlighted fields.';
        status.className = 'form-status error';
        return;
      }

      // Front-end only: no backend wired up yet. Swap this block for a
      // fetch() call to your server or form service when ready.
      status.textContent = `Thanks! We'll get back to you shortly.`;
      status.className = 'form-status success';
      form.reset();
      Object.keys(validators).forEach(field => showFieldError(field, ''));
    });

    // Clear a field's error as soon as the user starts fixing it.
    Object.keys(validators).forEach(field => {
      document.getElementById(field).addEventListener('input', (e) => {
        const row = e.target.closest('.form-row');
        if (row.classList.contains('invalid')) {
          const result = validators[field](e.target.value);
          if (result === true) showFieldError(field, '');
        }
      });
    });
  }

});
