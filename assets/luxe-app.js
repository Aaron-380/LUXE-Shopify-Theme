/* =============================================
   HOME AESTHETIC - Main Application
   ============================================= */

// Trending Products - Real AliExpress bestsellers
const trendingProducts = [
  // ===== LED LIGHTS (8 products) =====
  {
    id: 1,
    title: "LED Motion Sensor Light",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 4.99,
    originalPrice: 9.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/Sd8f7421f130b4b79ae9f64dabaaa9faae.png_480x480.png_.avif",
    badge: "bestseller",
    inStock: true,
    description: "Wireless motion sensor light with Type-C rechargeable battery. Perfect for closets, hallways, stairs, and cabinets.",
    rating: 4.5,
    reviews: 52847
  },
  {
    id: 2,
    title: "Solar LED Outdoor Wall Lamp",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 3.99,
    originalPrice: 7.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/Se31879d7332446ad84aa20c1f7221f7cK.jpg_480x480q75.jpg_.avif",
    badge: "trending",
    inStock: true,
    description: "Waterproof solar-powered LED wall lamp for outdoor use. No electricity needed - charges by sunlight.",
    rating: 4.9,
    reviews: 58934
  },
  {
    id: 3,
    title: "Wireless LED Night Light",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 3.99,
    originalPrice: 6.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S548b89048cc140c18d377adf991aaefbH.jpg_480x480q75.jpg_.avif",
    badge: "sale",
    inStock: true,
    description: "Type-C rechargeable motion sensor night light. Features smart PIR detection with 120° sensing angle.",
    rating: 4.5,
    reviews: 51234
  },
  {
    id: 4,
    title: "LED Moon Galaxy Light",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 5.99,
    originalPrice: 12.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S4247b253fe5b4e8a9d1459a538a26f66T.jpg_480x480q75.jpg_.avif",
    badge: "bestseller",
    inStock: true,
    description: "DIY 3D Moon lamp with galaxy projection. Creates stunning cosmic atmosphere in any room.",
    rating: 4.9,
    reviews: 63421
  },
  {
    id: 5,
    title: "RGB LED Strip Lights 10M",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 2.99,
    originalPrice: 8.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S68bc844cef4e43d8aa593135470f1af6x.jpg_480x480q75.jpg_.avif",
    badge: "sale",
    inStock: true,
    description: "10-meter RGB LED strip with smartphone app control. Features music sync mode, 16 million colors.",
    rating: 4.5,
    reviews: 54678
  },
  {
    id: 6,
    title: "Button Style Night Light",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 4.99,
    originalPrice: 8.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/Scd645394815746f0940d9c3cca116810J.png_480x480.png_.avif",
    badge: "trending",
    inStock: true,
    description: "Wireless LED detector lamp with push button control. Portable and battery-powered.",
    rating: 4.9,
    reviews: 50123
  },
  {
    id: 7,
    title: "USB LED Desk Lamp",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 6.99,
    originalPrice: 12.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S62430dc77c8543f8a95f2df2f684dfa2q.jpg_480x480q75.jpg_.avif",
    badge: "sale",
    inStock: true,
    description: "Flexible USB powered LED desk lamp with adjustable brightness. Perfect for reading and working.",
    rating: 4.7,
    reviews: 48234
  },
  {
    id: 8,
    title: "LED String Fairy Lights",
    category: "led-lights",
    categoryName: "LED Lights",
    price: 3.49,
    originalPrice: 6.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/Sbd089c7e56a04b9b8a1c23d7ad9189039.jpg_480x480q75.jpg_.avif",
    badge: "bestseller",
    inStock: true,
    description: "Beautiful fairy string lights for bedroom decoration. USB powered with remote control.",
    rating: 4.8,
    reviews: 67543
  },
  // ===== HOME DECOR (8 products) =====
  {
    id: 9,
    title: "Aesthetic Ceramic Vase",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 4.99,
    originalPrice: 9.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S617baa40fc584f08a3ecf317db168057I.jpg_480x480q75.jpg_.avif",
    badge: "bestseller",
    inStock: true,
    description: "Modern minimalist ceramic vase perfect for dried flowers and pampas grass. Nordic style design.",
    rating: 4.8,
    reviews: 45678
  },
  {
    id: 10,
    title: "Floating Wall Shelf",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 6.99,
    originalPrice: 12.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S0d84f69dc81c464684b9b1b57aa210a1y.jpg_480x480q75.jpg_.avif",
    badge: "sale",
    inStock: true,
    description: "Minimalist floating shelf for wall decoration. Perfect for displaying plants and photos.",
    rating: 4.7,
    reviews: 38921
  },
  {
    id: 11,
    title: "Macrame Wall Hanging",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 3.99,
    originalPrice: 7.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/Sf1abdf8824c94386a77e31045b792d2cW.jpg_480x480q75.jpg_.avif",
    badge: "trending",
    inStock: true,
    description: "Handwoven boho macrame wall hanging tapestry. Beautiful cotton rope design.",
    rating: 4.9,
    reviews: 52341
  },
  {
    id: 12,
    title: "Artificial Plants Set",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 2.99,
    originalPrice: 5.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S77904a33c1774ff894abe3a4ee982657g.jpg_480x480q75.jpg_.avif",
    badge: "sale",
    inStock: true,
    description: "Realistic artificial plants that require no maintenance. Perfect for desks and shelves.",
    rating: 4.6,
    reviews: 67892
  },
  {
    id: 13,
    title: "Glass Candle Holder",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 5.99,
    originalPrice: 10.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S3afa1daa7d6746d591319e819e653868F.jpg_480x480q75.jpg_.avif",
    badge: "bestseller",
    inStock: true,
    description: "Elegant glass candle holder for tea lights and votive candles. Creates ambient lighting.",
    rating: 4.8,
    reviews: 41256
  },
  {
    id: 14,
    title: "Decorative Wall Mirror",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 7.99,
    originalPrice: 14.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S0ba4db36aa5c4d5eb00aa7979a8032287.jpg_480x480q75.jpg_.avif",
    badge: "trending",
    inStock: true,
    description: "Modern decorative wall mirror with unique design. Adds depth and light to any room.",
    rating: 4.7,
    reviews: 35478
  },
  {
    id: 15,
    title: "Glow in Dark Stars",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 2.49,
    originalPrice: 4.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S1ca3cbeb947e4a40ae0763ebeafc6b5f6.jpg_480x480q75.jpg_.avif",
    badge: "sale",
    inStock: true,
    description: "Glow in the dark stars stickers for ceiling. Create a magical starry night in any room.",
    rating: 4.9,
    reviews: 89234
  },
  {
    id: 16,
    title: "Decorative Throw Pillow Cover",
    category: "home-decor",
    categoryName: "Home Decor",
    price: 3.99,
    originalPrice: 7.99,
    image: "https://ae-pic-a1.aliexpress-media.com/kf/S617baa40fc584f08a3ecf317db168057I.jpg_480x480q75.jpg_.avif",
    badge: "bestseller",
    inStock: true,
    description: "Soft linen throw pillow cover with minimalist design. Perfect for sofas and beds.",
    rating: 4.8,
    reviews: 45123
  }
];

// Cart State
let cart = [];
let currentFilter = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const header = document.getElementById('header');
const newsletterForm = document.getElementById('newsletterForm');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(trendingProducts);
  initCart();
  initScrollEffects();
  initEventListeners();
  initCategoryFilters();
  initSearch();
  createProductModal();
});

// Render Products with optional filter
function renderProducts(products, filter = 'all') {
  const filteredProducts = filter === 'all'
    ? products
    : products.filter(p => p.category === filter);

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
      <div class="no-products">
        <p>No products found in this category.</p>
        <button class="btn btn-primary" onclick="filterProducts('all')">View All Products</button>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-image" onclick="showProductDetails(${product.id})">
        <img src="${product.image}" alt="${product.title}" loading="lazy">
        ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
        <div class="product-actions">
          <button class="product-action-btn" title="Add to Wishlist" onclick="event.stopPropagation(); addToWishlist(${product.id})">♡</button>
          <button class="product-action-btn" title="Quick View" onclick="event.stopPropagation(); showProductDetails(${product.id})">👁</button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.categoryName}</span>
        <h3 class="product-title" onclick="showProductDetails(${product.id})">${product.title}</h3>
        <div class="product-rating">
          ${renderStars(product.rating)}
          <span class="rating-count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price">
          <span class="product-price-current">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="product-price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>
        <button class="product-add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </article>
  `).join('');

  // Add animation to product cards
  document.querySelectorAll('.product-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add('fade-in');
  });
}

// Render star rating
function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let stars = '';

  for (let i = 0; i < fullStars; i++) {
    stars += '★';
  }
  if (hasHalfStar) {
    stars += '☆';
  }

  return `<span class="stars">${stars}</span><span class="rating-value">${rating}</span>`;
}

// Filter products by category
function filterProducts(category) {
  currentFilter = category;
  renderProducts(trendingProducts, category);

  // Update active category
  document.querySelectorAll('.category-card').forEach(card => {
    card.classList.remove('active');
    if (card.dataset.category === category) {
      card.classList.add('active');
    }
  });

  // Scroll to products
  document.getElementById('trending').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialize category filters
function initCategoryFilters() {
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      filterProducts(category);
      showNotification(`Showing ${card.querySelector('.category-title').textContent}`, 'info');
    });
  });
}

// Create Product Modal
function createProductModal() {
  const modal = document.createElement('div');
  modal.id = 'productModal';
  modal.className = 'product-modal';
  modal.innerHTML = `
    <div class="product-modal-overlay" onclick="closeProductModal()"></div>
    <div class="product-modal-content">
      <button class="product-modal-close" onclick="closeProductModal()">✕</button>
      <div class="product-modal-body" id="productModalBody">
        <!-- Product details will be loaded here -->
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// Show Product Details Modal
function showProductDetails(productId) {
  const product = trendingProducts.find(p => p.id === productId);
  if (!product) return;

  const modalBody = document.getElementById('productModalBody');
  modalBody.innerHTML = `
    <div class="product-modal-grid">
      <div class="product-modal-image">
        <img src="${product.image}" alt="${product.title}">
        ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
      </div>
      <div class="product-modal-info">
        <span class="product-category">${product.categoryName}</span>
        <h2 class="product-modal-title">${product.title}</h2>
        <div class="product-rating large">
          ${renderStars(product.rating)}
          <span class="rating-count">(${product.reviews.toLocaleString()} reviews)</span>
        </div>
        <div class="product-price large">
          <span class="product-price-current">$${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="product-price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
          ${product.originalPrice ? `<span class="product-discount">Save $${(product.originalPrice - product.price).toFixed(2)}</span>` : ''}
        </div>
        <p class="product-description">${product.description}</p>
        <div class="product-modal-actions">
          <div class="quantity-selector">
            <button onclick="updateModalQuantity(-1)">−</button>
            <span id="modalQuantity">1</span>
            <button onclick="updateModalQuantity(1)">+</button>
          </div>
          <button class="btn btn-primary add-to-cart-modal" onclick="addToCartFromModal(${product.id})">
            Add to Cart - $${product.price.toFixed(2)}
          </button>
        </div>
        <div class="product-features">
          <div class="feature-item">
            <span>🚚</span>
            <span>Free Shipping over $50</span>
          </div>
          <div class="feature-item">
            <span>↩️</span>
            <span>30-Day Returns</span>
          </div>
          <div class="feature-item">
            <span>✓</span>
            <span>${product.inStock ? 'In Stock - Ships Today' : 'Out of Stock'}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('productModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

let modalQuantity = 1;

function updateModalQuantity(change) {
  modalQuantity = Math.max(1, modalQuantity + change);
  document.getElementById('modalQuantity').textContent = modalQuantity;
}

function addToCartFromModal(productId) {
  for (let i = 0; i < modalQuantity; i++) {
    addToCart(productId, false);
  }
  showNotification(`Added ${modalQuantity} item(s) to cart!`, 'success');
  closeProductModal();
  openCart();
  modalQuantity = 1;
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('active');
  document.body.style.overflow = '';
  modalQuantity = 1;
}

// Wishlist
let wishlist = [];

function addToWishlist(productId) {
  const product = trendingProducts.find(p => p.id === productId);
  if (!product) return;

  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
    showNotification(`${product.title} removed from wishlist`, 'info');
  } else {
    wishlist.push(productId);
    showNotification(`${product.title} added to wishlist! ♡`, 'success');
  }
}

// Cart Functions
function initCart() {
  const savedCart = localStorage.getItem('homeAestheticCart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartUI();
  }
}

function saveCart() {
  localStorage.setItem('homeAestheticCart', JSON.stringify(cart));
}

function addToCart(productId, showSidebar = true) {
  const product = trendingProducts.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();

  if (showSidebar) {
    openCart();
    showNotification(`${product.title} added to cart!`);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    updateCartUI();
  }
}

function updateCartUI() {
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Update cart items
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🛒</span>
        <p>Your cart is empty</p>
        <button class="btn btn-secondary" onclick="closeCart(); document.getElementById('trending').scrollIntoView({behavior: 'smooth'})">Start Shopping</button>
      </div>
    `;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.title}">
        </div>
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.title}</h4>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
          <div class="cart-item-controls">
            <div class="quantity-control">
              <button onclick="updateQuantity(${item.id}, -1)">−</button>
              <span>${item.quantity}</span>
              <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
        <div class="cart-item-total">
          $${(item.price * item.quantity).toFixed(2)}
        </div>
      </div>
    `).join('');
  }

  // Update total
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Cart Sidebar Toggle
function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Search Functionality
function initSearch() {
  const searchBtn = document.getElementById('searchBtn');

  // Create search modal
  const searchModal = document.createElement('div');
  searchModal.id = 'searchModal';
  searchModal.className = 'search-modal';
  searchModal.innerHTML = `
    <div class="search-modal-overlay" onclick="closeSearch()"></div>
    <div class="search-modal-content">
      <input type="text" id="searchInput" placeholder="Search products..." autofocus>
      <div id="searchResults" class="search-results"></div>
    </div>
  `;
  document.body.appendChild(searchModal);

  searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    document.getElementById('searchInput').focus();
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const results = trendingProducts.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.categoryName.toLowerCase().includes(query)
    );

    const resultsContainer = document.getElementById('searchResults');

    if (query.length === 0) {
      resultsContainer.innerHTML = '<p class="search-hint">Start typing to search...</p>';
    } else if (results.length === 0) {
      resultsContainer.innerHTML = '<p class="search-hint">No products found</p>';
    } else {
      resultsContainer.innerHTML = results.map(p => `
        <div class="search-result-item" onclick="closeSearch(); showProductDetails(${p.id})">
          <img src="${p.image}" alt="${p.title}">
          <div>
            <h4>${p.title}</h4>
            <p>$${p.price.toFixed(2)}</p>
          </div>
        </div>
      `).join('');
    }
  });
}

function closeSearch() {
  document.getElementById('searchModal').classList.remove('active');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';
}

// Scroll Effects
function initScrollEffects() {
  window.addEventListener('scroll', () => {
    // Header background on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Event Listeners
function initEventListeners() {
  // Cart toggle
  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Checkout button
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showNotification('Your cart is empty!', 'warning');
      return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    showNotification('Processing checkout...', 'success');

    // Simulate checkout
    setTimeout(() => {
      alert(`🎉 Order Confirmed!\n\n${itemCount} item(s)\nTotal: $${total.toFixed(2)}\n\nThank you for your purchase! You'll receive a confirmation email shortly.`);
      cart = [];
      saveCart();
      updateCartUI();
      closeCart();
    }, 1000);
  });

  // Newsletter form
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    showNotification(`Thanks for subscribing with ${email}!`, 'success');
    e.target.reset();
  });

  // Escape key to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeProductModal();
      closeSearch();
    }
  });
}

// Notification System
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <span class="notification-icon">${type === 'success' ? '✓' : type === 'warning' ? '⚠' : 'ℹ'}</span>
    <span class="notification-message">${message}</span>
  `;

  document.body.appendChild(notification);

  // Trigger animation
  requestAnimationFrame(() => {
    notification.classList.add('show');
  });

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Expose functions to window for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.filterProducts = filterProducts;
window.showProductDetails = showProductDetails;
window.closeProductModal = closeProductModal;
window.updateModalQuantity = updateModalQuantity;
window.addToCartFromModal = addToCartFromModal;
window.addToWishlist = addToWishlist;
window.closeCart = closeCart;
window.closeSearch = closeSearch;
