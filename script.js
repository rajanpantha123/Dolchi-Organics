// Product data
const products = [
  {
    name: "Himalayan Red Rice",
    price: "रु 3,300",
    originalPrice: "रु 3,950",
    rating: 4.9,
    description: "Ancient variety grown at 3000m altitude. Rich in antioxidants and minerals.",
    badges: ["Organic", "Gluten-Free", "High Protein"],
    image: "redrice.png"
  },
  {
    name: "Wild Mountain Honey",
    price: "रु 1,800",
    originalPrice: "रु 2,100",
    rating: 4.8,
    description: "Raw, unprocessed honey from high-altitude Rhododendron flowers.",
    badges: ["Raw", "Unfiltered", "Single Origin"],
    image: "honey.png"
  },
  {
    name: "Traditional Gundruk",
    price: "रु 950",
    originalPrice: "रु 1,200",
    rating: 4.7,
    description: "Fermented leafy greens, a traditional Nepali superfood packed with probiotics.",
    badges: ["Probiotic", "Traditional", "Low Sodium"],
    image: "Gundruk_Achar_02.jpg"
  },
  {
    name: "Mustard Oil Cold-Pressed",
    price: "रु 1,950",
    originalPrice: "रु 2,250",
    rating: 4.9,
    description: "Pure mustard oil extracted using traditional wooden presses.",
    badges: ["Cold-Pressed", "Pure", "Traditional"],
    image: "mustardoil.png"
  },
  {
    name: "Buckwheat Flour",
    price: "रु 1,100",
    originalPrice: "रु 1,350",
    rating: 4.6,
    description: "Stone-ground buckwheat from high-altitude farms. Perfect for traditional dhido.",
    badges: ["Stone-Ground", "Gluten-Free", "High Fiber"],
    image: "flour.png"
  },
  {
    name: "Cardamom Black",
    price: "रु 4,200",
    originalPrice: "रु 4,800",
    rating: 5.0,
    description: "Premium large black cardamom pods with intense, smoky flavor.",
    badges: ["Premium", "Hand-Picked", "Aromatic"],
    image: "cardamom.png"
  }
];

// DOM content loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  renderProducts();
  initializeContactForm();
  initializeNewsletterForm();
  initializeSmoothScroll();
  handleHeaderScroll();
  initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('active');
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
        navMenu.classList.remove('active');
      }
    });
  }
}

// Render products
// Render products
function renderProducts() {
  const productsGrid = document.getElementById('productsGrid');
  if (!productsGrid) return;
  
  productsGrid.innerHTML = products.map((product, index) => `
    <div class="product-card" style="animation-delay: ${index * 100}ms;">
      <div class="product-image">
  <img src="${product.image}" alt="${product.name}" />
  ${product.originalPrice ? '<div class="sale-badge">Sale</div>' : ''}
</div>

      
      <div class="product-info">
        <div>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-description">${product.description}</p>
        </div>
        
        <div class="product-badges">
          ${product.badges.map(badge => `<span class="product-badge">${badge}</span>`).join('')}
        </div>
        
        <div class="product-rating">
          <div class="stars">
            ${generateStars(product.rating)}
          </div>
          <span class="rating-text">${product.rating} (${Math.floor(Math.random() * 100) + 20} reviews)</span>
        </div>
        
        <div class="product-footer">
          <div class="product-price">
            <span class="current-price">${product.price}</span>
            ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="addToCart('${product.name}')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="8" cy="21" r="1"/>
              <circle cx="19" cy="21" r="1"/>
              <path d="m2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Generate star rating
function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let starsHTML = '';
  
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      starsHTML += '<svg class="star filled" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>';
    } else {
      starsHTML += '<svg class="star" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>';
    }
  }
  
  return starsHTML;
}

// Add to cart functionality
function addToCart(productName) {
  // Simple alert for demo purposes
  alert(`Added "${productName}" to cart!`);
  
  // In a real application, you would:
  // - Add the product to a cart array/object
  // - Update cart UI
  // - Store in localStorage
  // - Send to server/database
}

// Contact form handling
function initializeContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const formData = new FormData(contactForm);
    const formValues = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };
    
    // Validate required fields
    if (!formValues.firstName || !formValues.lastName || !formValues.email || !formValues.message) {
      alert('Please fill in all required fields.');
      return;
    }
    
    // Validate email
    if (!isValidEmail(formValues.email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // Submit form (demo)
    alert('Thank you for your message! We will get back to you within 24 hours.');
    contactForm.reset();
    
    // In a real application, you would send this data to a server
    console.log('Contact form submitted:', formValues);
  });
}

// Newsletter form handling
function initializeNewsletterForm() {
  const newsletterEmail = document.getElementById('newsletterEmail');
  const subscribeBtn = document.querySelector('.newsletter-form .btn-accent');
  
  if (newsletterEmail && subscribeBtn) {
    subscribeBtn.addEventListener('click', function() {
      const email = newsletterEmail.value.trim();
      
      if (!email) {
        alert('Please enter your email address.');
        return;
      }
      
      if (!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      
      alert('Thank you for subscribing to our newsletter!');
      newsletterEmail.value = '';
      
      // In a real application, you would send this to a server
      console.log('Newsletter subscription:', email);
    });
    
    // Allow Enter key to subscribe
    newsletterEmail.addEventListener('keypress', function(event) {
      if (event.key === 'Enter') {
        subscribeBtn.click();
      }
    });
  }
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Smooth scrolling for navigation links
function initializeSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Header scroll effect
function handleHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      header.style.backgroundColor = 'hsl(var(--background))';
      header.style.boxShadow = 'var(--shadow-organic)';
    } else {
      header.style.backgroundColor = 'hsl(var(--background) / 0.95)';
      header.style.boxShadow = 'none';
    }
  });
}

// Initialize scroll animations
function initializeAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe elements for animation
  const animateElements = document.querySelectorAll('.value-card, .product-card, .contact-card');
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
}

// Add click handlers for contact cards
document.addEventListener('DOMContentLoaded', function() {
  const contactCards = document.querySelectorAll('.contact-card');
  contactCards.forEach(card => {
    card.addEventListener('click', function() {
      const link = this.querySelector('.contact-link');
      if (link) {
        // Handle different types of contact actions
        const linkText = link.textContent.toLowerCase();
        
        if (linkText.includes('directions')) {
          alert('Opening directions to our farm location...');
        } else if (linkText.includes('call')) {
          alert('Opening phone dialer...');
        } else if (linkText.includes('email')) {
          window.location.href = 'mailto:hello@dolchiorganics.com';
        } else if (linkText.includes('calendar')) {
          alert('Opening business hours calendar...');
        }
      }
    });
  });
});

// Add keyboard navigation for accessibility
document.addEventListener('keydown', function(event) {
  // Escape key closes mobile menu
  if (event.key === 'Escape') {
    const navMenu = document.getElementById('navMenu');
    if (navMenu && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
    }
  }
});

// Initialize page with scroll to top
window.addEventListener('load', function() {
  window.scrollTo(0, 0);
});