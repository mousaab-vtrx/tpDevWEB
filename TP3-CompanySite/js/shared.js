'use strict';

(function initNavigation() {
  const nav = document.querySelector('.nav') || document.getElementById('nav');
  const burger = document.querySelector('.nav__burger') || document.getElementById('burger');
  const navLinks = document.querySelector('.nav__links') || document.getElementById('navLinks');

  if (nav) {
    const handleNavScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
  }

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
      
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      }
    });
  }
})();

(function initScrollAnimations() {
  const animationSelectors = [
    '[data-animate]',
    '.service-card',
    '.testimonial-card',
    '.team-card',
    '.gallery-item',
    '.card',
    '.product-item'
  ].join(', ');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-up');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll(animationSelectors).forEach(el => {
    if (!el.classList.contains('animate-up')) {
      observer.observe(el);
    }
  });
})();

(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = document.querySelector('.nav')?.clientHeight || 72;
        const targetPosition = target.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();

(function initFormValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.querySelectorAll('input:not([type="hidden"]), textarea, select').forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('change', () => validateField(field));
    });

    form.addEventListener('submit', (e) => {
      let isValid = true;
      
      form.querySelectorAll('input:not([type="hidden"]), textarea, select').forEach(field => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (!isValid) {
        e.preventDefault();
        console.warn('Form validation failed');
      }
    });
  });

  function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    let isValid = true;

    field.classList.remove('input--valid', 'input--error');

    if (field.hasAttribute('required') && !value) {
      isValid = false;
    }

    if (type === 'email' && value) {
      isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    if (type === 'tel' && value) {
      isValid = /^[\d\s\-\+\(\)]{10,}$/.test(value);
    }

    if (type === 'url' && value) {
      try {
        new URL(value);
      } catch {
        isValid = false;
      }
    }

    if (value || field.hasAttribute('required')) {
      field.classList.add(isValid ? 'input--valid' : 'input--error');
    }

    return isValid;
  }
})();

(function initImageGallery() {
  const galleryContainers = document.querySelectorAll('[data-gallery]');
  
  if (galleryContainers.length === 0) return;

  fetch('images/manifest.json')
    .then(res => res.json())
    .then(manifest => {
      galleryContainers.forEach(container => {
        const category = container.getAttribute('data-gallery');
        const images = manifest.categories[category]?.images || [];

        const html = images.map((img, idx) => `
          <div class="gallery-item animate-up" style="animation-delay: ${idx * 0.1}s;">
            <img src="${img.path}" alt="${img.filename}" loading="lazy">
          </div>
        `).join('');

        container.innerHTML = html;
      });
    })
    .catch(err => console.warn('Could not load image gallery:', err));
})();

(function initActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav__link, a[href^="#"]');
  
  if (navLinks.length === 0) return;

  const updateActiveLink = () => {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.scrollY >= sectionTop - 100) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();

window.SehatiUtils = {
  debounce(func, wait) {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  },

  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  storage: {
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }
    },
    get(key) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (e) {
        console.warn('LocalStorage error:', e);
        return null;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }
    }
  },

  showToast(message, type = 'success', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 15px 20px;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1000;
      animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideInRight 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  trackEvent(eventName, eventData = {}) {
    console.log(`📊 Event: ${eventName}`, eventData);
    
    if (window.gtag) {
      gtag('event', eventName, eventData);
    }
  }
};

(function logReady() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      console.log('%c🌿 Sehati shared.js initialized', 'color: #e8621a; font-size: 14px; font-weight: bold;');
    });
  } else {
    console.log('%c🌿 Sehati shared.js initialized', 'color: #e8621a; font-size: 14px; font-weight: bold;');
  }
})();
