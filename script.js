// ===== THEME TOGGLE FUNCTIONALITY =====
class ThemeManager {
  constructor() {
    this.themeToggle = document.getElementById('themeToggle');
    this.body = document.body;
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.init();
  }

  init() {
    // Apply saved theme
    this.applyTheme(this.currentTheme);
    
    // Add event listener to toggle button
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }
    
    // Update toggle button text/icon based on current theme
    this.updateToggleButton();
  }

  applyTheme(theme) {
    if (theme === 'dark') {
      this.body.classList.add('dark');
    } else {
      this.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
    this.currentTheme = theme;
    this.updateToggleButton();
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(newTheme);
    
    // Add a subtle animation effect when toggling
    this.addToggleAnimation();
  }

  updateToggleButton() {
    if (!this.themeToggle) return;
    
    const iconSpan = this.themeToggle.querySelector('.toggle-icon');
    const textSpan = this.themeToggle.querySelector('.toggle-text');
    
    if (this.currentTheme === 'dark') {
      if (iconSpan) iconSpan.textContent = '☀️';
      if (textSpan) textSpan.textContent = 'Light Mode';
    } else {
      if (iconSpan) iconSpan.textContent = '🌙';
      if (textSpan) textSpan.textContent = 'Dark Mode';
    }
  }

  addToggleAnimation() {
    // Create a ripple effect when toggling theme
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.top = '0';
    ripple.style.left = '0';
    ripple.style.width = '100%';
    ripple.style.height = '100%';
    ripple.style.backgroundColor = this.currentTheme === 'dark' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '9999';
    ripple.style.animation = 'fadeOut 0.5s ease-out';
    document.body.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 500);
  }
}

// ===== CARD INTERACTIONS =====
class CardInteractions {
  constructor() {
    this.initializeQuickViewButtons();
    this.initializeAddToCartButtons();
    this.addScrollReveal();
  }

  initializeQuickViewButtons() {
    const quickViewBtns = document.querySelectorAll('.quick-view');
    
    quickViewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const productName = card.querySelector('.product-title').textContent;
        this.showNotification(`Quick view: ${productName}`);
      });
    });
  }

  initializeAddToCartButtons() {
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    
    addToCartBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const productName = card.querySelector('.product-title').textContent;
        const productPrice = card.querySelector('.product-price').textContent;
        
        // Animate button click
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
          btn.style.transform = '';
        }, 200);
        
        this.showNotification(`Added ${productName} (${productPrice}) to cart! 🎉`);
        
        // Optional: Add to localStorage cart
        this.addToCart(productName, productPrice);
      });
    });
  }

  showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: var(--accent);
      color: white;
      padding: 12px 24px;
      border-radius: 12px;
      font-weight: 600;
      z-index: 10000;
      animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s;
      box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  addToCart(productName, productPrice) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart') || '[]');
    cart.push({
      name: productName,
      price: productPrice,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    console.log('Cart updated:', cart);
  }

  addScrollReveal() {
    // Add intersection observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    // Observe all product cards for scroll animation
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  }
}

// ===== ADD CSS ANIMATIONS DYNAMICALLY =====
const addAnimationStyles = () => {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes fadeOut {
      from {
        opacity: 1;
      }
      to {
        opacity: 0;
        visibility: hidden;
      }
    }
    
    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.05);
      }
    }
    
    .notification-toast {
      animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    }
  `;
  document.head.appendChild(styleSheet);
};

// ===== PRELOAD IMAGES FOR SMOOTH HOVER =====
const preloadImages = () => {
  const images = document.querySelectorAll('.card-image img');
  images.forEach(img => {
    const src = img.getAttribute('src');
    if (src) {
      const preloadLink = document.createElement('link');
      preloadLink.rel = 'preload';
      preloadLink.as = 'image';
      preloadLink.href = src;
      document.head.appendChild(preloadLink);
    }
  });
};

// ===== TRACK THEME PREFERENCE FROM SYSTEM =====
const detectSystemTheme = () => {
  if (!localStorage.getItem('theme')) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  }
};

// ===== INITIALIZE EVERYTHING WHEN DOM LOADS =====
document.addEventListener('DOMContentLoaded', () => {
  // Detect system theme preference first
  detectSystemTheme();
  
  // Initialize theme manager
  const themeManager = new ThemeManager();
  
  // Initialize card interactions
  const cardInteractions = new CardInteractions();
  
  // Add animation styles
  addAnimationStyles();
  
  // Preload images for better performance
  preloadImages();
  
  // Log successful initialization
  console.log('Product Gallery initialized with theme:', themeManager.currentTheme);
});

// ===== ADD KEYBOARD NAVIGATION SUPPORT =====
document.addEventListener('keydown', (e) => {
  // Toggle theme with 'T' key
  if (e.key === 't' || e.key === 'T') {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.click();
    }
  }
});

// ===== OPTIMIZE SCROLL PERFORMANCE =====
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (scrollTimeout) {
    window.cancelAnimationFrame(scrollTimeout);
  }
  scrollTimeout = window.requestAnimationFrame(() => {
    // Throttle scroll events for better performance
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight - 100 && rect.bottom > 100;
      if (isVisible && !card.classList.contains('visible')) {
        card.classList.add('visible');
      }
    });
  });
});