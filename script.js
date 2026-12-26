/* =========================================================
   Harshali Nehte — Personal Portfolio JavaScript
   Pure Vanilla JS (No frameworks or libraries)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');
  const currentYear = document.getElementById('currentYear');
  const particlesContainer = document.getElementById('particles');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  /* ---------- 1. Dynamic Footer Year ---------- */
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* ---------- 2. Subtle Background Particles ---------- */
  if (particlesContainer) {
    const particleCount = 18;
    for (let i = 0; i < particleCount; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'particle';

      const size = (i % 3) + 2; // 2px to 4px
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${(i * 19 + 7) % 96}%`;
      dot.style.top = `${(i * 29 + 11) % 94}%`;
      dot.style.animationDuration = `${10 + (i % 7) * 2}s`;
      dot.style.animationDelay = `${-(i * 1.1)}s`;

      particlesContainer.appendChild(dot);
    }
  }

  /* ---------- 3. Mobile Navigation Toggle ---------- */
  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });
  }

  /* ---------- 4. Sticky Navbar Glow & Active Link Highlight ---------- */
  const trackedSections = ['home', 'about', 'skills', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    }

    const scrollPosition = window.scrollY + 150;
    let activeId = 'home';

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    if (nearBottom) {
      activeId = 'contact';
    } else {
      trackedSections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          activeId = section.id;
        }
      });
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', targetId === activeId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- 5. Scroll Reveal Animations ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  /* ---------- 6. Copy Email Button ---------- */
  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailText.textContent.trim();

      try {
        await navigator.clipboard.writeText(email);
      } catch (error) {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      copyEmailBtn.textContent = 'Copied!';
      copyEmailBtn.classList.add('copied');

      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
        copyEmailBtn.classList.remove('copied');
      }, 2000);
    });
  }

  /* ---------- 7. Contact Form Validation & Mailto Action ---------- */
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        formStatus.className = 'form-status error';
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.className = 'form-status error';
        return;
      }

      const recipient = emailText ? emailText.textContent.trim() : 'harshali.nehte@example.com';
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

      formStatus.textContent =
        'Thank you! Opening your email app with your message ready to send.';
      formStatus.className = 'form-status success';

      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }
});
