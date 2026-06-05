// ============================================
// PMB Central SDA Church - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // === Mobile Hamburger Menu ===
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // === Scroll to Top Button ===
  const scrollTopBtn = document.querySelector('.scroll-top');

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // === Scroll Animations ===
  const animateElements = document.querySelectorAll('.animate-in');

  if (animateElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => observer.observe(el));
  }

  // === Active Nav Link Highlighting ===
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // === Header Background on Scroll ===
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.style.background = 'rgba(18, 40, 64, 0.98)';
      } else {
        header.style.background = 'rgba(27, 58, 92, 0.97)';
      }
    });
  }

  // === Contact Form Handling ===
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      
      // Show success message
      const successMsg = document.createElement('div');
      successMsg.className = 'form-success';
      successMsg.innerHTML = `
        <div style="
          background: #27AE60;
          color: #fff;
          padding: 16px 24px;
          border-radius: 8px;
          margin-top: 16px;
          text-align: center;
          font-weight: 600;
        ">
          ✅ Thank you, ${name}! Your message has been sent. We'll get back to you soon.
        </div>
      `;
      
      contactForm.appendChild(successMsg);
      contactForm.reset();
      
      // Remove message after 5 seconds
      setTimeout(() => {
        successMsg.remove();
      }, 5000);
    });
  }
});
