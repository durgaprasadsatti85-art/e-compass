/**
 * E COMPASS - High-Precision Navigation E-Commerce Engine
 * Complete State Management, Rendering & Interactive Features
 */

class ECompassApp {
  constructor() {
    this.cart = this.loadFromStorage('ecompass_cart', [
      { id: 'p-1', quantity: 1 } // pre-populate with 1 antique compass for immediate interactive feel
    ]);
    this.wishlist = this.loadFromStorage('ecompass_wishlist', ['p-2']);
    this.appliedPromo = null;
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.currentSort = 'featured';
    this.selectedShippingFee = 5.99;
    this.currentView = 'home';
    this.selectedProduct = PRODUCTS[0];
    this.reviews = [...REVIEWS_DATA];

    this.init();
  }

  init() {
    this.renderCategories();
    this.renderFeaturedProducts();
    this.renderShopCatalog();
    this.renderBlogPosts();
    this.renderFAQs();
    this.updateCartUI();
    this.updateWishlistUI();
    this.bindGlobalEvents();

    // Check URL hash for routing
    window.addEventListener('hashchange', () => this.handleRouting());
    this.handleRouting();
  }

  // --- LocalStorage Helpers ---
  loadFromStorage(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      console.warn('Storage error:', e);
      return fallback;
    }
  }

  saveToStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('Storage save error:', e);
    }
  }

  // --- Global Event Listeners ---
  bindGlobalEvents() {
    // Close search dropdown when clicking outside
    document.addEventListener('click', (e) => {
      const searchWrap = document.getElementById('headerSearchWrap');
      const dropdown = document.getElementById('searchResultsDropdown');
      if (searchWrap && dropdown && !searchWrap.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });

    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAllModals();
      }
    });
  }

  // --- Routing & Navigation ---
  handleRouting() {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (hash.startsWith('product/')) {
      const prodSlug = hash.replace('product/', '');
      const prod = PRODUCTS.find(p => p.slug === prodSlug || p.id === prodSlug);
      if (prod) {
        this.openProductDetailPage(prod.id);
        return;
      }
    }

    if (['home', 'shop', 'about', 'blog', 'contact', 'checkout'].includes(hash)) {
      this.navigateTo(hash, null, false);
    }
  }

  navigateTo(viewName, categoryFilter = null, updateHash = true) {
    this.currentView = viewName;
    const views = ['homeView', 'shopView', 'productDetailView', 'checkoutView', 'aboutView', 'blogView', 'contactView'];
    
    views.forEach(vId => {
      const el = document.getElementById(vId);
      if (el) el.classList.remove('active');
    });

    const targetEl = document.getElementById(`${viewName}View`);
    if (targetEl) {
      targetEl.classList.add('active');
    }

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${viewName}`) {
        link.classList.add('active');
      }
    });

    if (categoryFilter) {
      this.setShopCategory(categoryFilter);
    }

    if (updateHash) {
      window.location.hash = viewName;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'checkout') {
      this.renderCheckoutSummary();
    }
  }

  scrollToSection(sectionId) {
    if (this.currentView !== 'home') {
      this.navigateTo('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // --- Render Categories ---
  renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map(cat => `
      <div class="category-card" onclick="app.navigateTo('shop', '${cat.id}')">
        <img src="${cat.image}" alt="${cat.name}" class="category-card-img" loading="lazy">
        <div class="category-card-overlay">
          <span class="category-item-count"><i class="fa-solid fa-compass text-gold"></i> ${cat.count} Precision Models</span>
          <h3 class="category-card-title">${cat.name}</h3>
          <p class="category-card-tagline">${cat.tagline}</p>
          <span class="category-explore-link">
            Explore Category <i class="fa-solid fa-arrow-right"></i>
          </span>
        </div>
      </div>
    `).join('');
  }

  // --- Render Featured Products ---
  renderFeaturedProducts(category = 'all') {
    const grid = document.getElementById('featuredProductsGrid');
    if (!grid) return;

    const filtered = category === 'all' 
      ? PRODUCTS 
      : PRODUCTS.filter(p => p.category === category);

    grid.innerHTML = filtered.map(p => this.createProductCardHTML(p)).join('');
  }

  filterByTab(catId, btn) {
    document.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.renderFeaturedProducts(catId);
  }

  // --- Render Shop Catalog ---
  renderShopCatalog() {
    const grid = document.getElementById('shopProductsGrid');
    const countEl = document.getElementById('shopResultsCount');
    if (!grid) return;

    let list = [...PRODUCTS];

    // Filter Category
    if (this.activeCategory !== 'all') {
      list = list.filter(p => p.category === this.activeCategory);
    }

    // Filter Search
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.shortDescription.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (this.currentSort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (this.currentSort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (this.currentSort === 'rating-desc') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (this.currentSort === 'reviews-desc') {
      list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${list.length}</strong> instruments in catalog`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1;" class="empty-state-wrap">
          <i class="fa-solid fa-compass-drafting"></i>
          <h3>No Navigational Instruments Found</h3>
          <p>Try refining your search terms or choosing a different instrument category.</p>
          <button class="btn btn-gold" style="margin-top: 1rem;" onclick="app.setShopCategory('all')">Reset All Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(p => this.createProductCardHTML(p)).join('');
  }

  setShopCategory(catId, btn = null) {
    this.activeCategory = catId;
    
    // Update shop filter buttons
    const pills = document.querySelectorAll('#shopFilterPills .filter-tab-btn');
    pills.forEach(b => {
      b.classList.remove('active');
      if (b.innerText.toLowerCase().includes(catId) || (catId === 'all' && b.innerText.includes('All'))) {
        b.classList.add('active');
      }
    });

    this.renderShopCatalog();
  }

  handleSortChange(sortVal) {
    this.currentSort = sortVal;
    this.renderShopCatalog();
  }

  // --- Product Card Component HTML ---
  createProductCardHTML(p) {
    const isWishlisted = this.wishlist.includes(p.id);
    const badgeColorClass = p.badgeType === 'gold' ? 'badge-gold' : 
                            p.badgeType === 'green' ? 'badge-green' : 
                            p.badgeType === 'red' ? 'badge-red' : 'badge-blue';

    return `
      <div class="product-card" data-product-id="${p.id}">
        <div class="product-image-container">
          ${p.badge ? `<span class="product-badge ${badgeColorClass}">${p.badge}</span>` : ''}
          
          <div class="card-floating-actions">
            <button class="card-action-btn ${isWishlisted ? 'active' : ''}" onclick="app.toggleWishlist('${p.id}', this)" title="Save to Wishlist" aria-label="Wishlist">
              <i class="${isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
            </button>
          </div>

          <img src="${p.image}" alt="${p.name}" class="product-card-img" onclick="app.openProductDetailPage('${p.id}')" loading="lazy">
          
          <button class="quick-view-overlay-btn" onclick="app.openQuickViewModal('${p.id}')">
            <i class="fa-solid fa-eye"></i> Quick View
          </button>
        </div>

        <div class="product-card-body">
          <span class="product-card-category">${p.categoryName}</span>
          <h3 class="product-card-title" onclick="app.openProductDetailPage('${p.id}')">${p.name}</h3>
          
          <div class="product-rating">
            <div class="stars-wrap">
              ${this.generateStarRatingHTML(p.rating)}
            </div>
            <span class="review-count">(${p.reviewsCount})</span>
          </div>

          <div class="product-card-footer">
            <div class="price-wrap">
              <span class="current-price">$${p.price.toFixed(2)}</span>
              ${p.originalPrice ? `<span class="old-price">$${p.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            <button class="add-to-cart-btn" onclick="app.addToCart('${p.id}', 1)" aria-label="Add ${p.name} to Cart">
              <i class="fa-solid fa-bag-shopping"></i> Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  }

  generateStarRatingHTML(rating) {
    let stars = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;

    for (let i = 0; i < full; i++) {
      stars += '<i class="fa-solid fa-star"></i>';
    }
    if (half) {
      stars += '<i class="fa-solid fa-star-half-stroke"></i>';
    }
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < empty; i++) {
      stars += '<i class="fa-regular fa-star"></i>';
    }
    return stars;
  }

  // --- Live Search & Autocomplete ---
  handleSearchInput(query) {
    this.searchQuery = query;
    const dropdown = document.getElementById('searchResultsDropdown');
    if (!dropdown) return;

    if (!query.trim()) {
      dropdown.classList.remove('active');
      return;
    }

    const q = query.toLowerCase();
    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.categoryName.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      dropdown.innerHTML = `
        <div style="padding: 1rem; text-align: center; color: var(--slate-400); font-size: 0.85rem;">
          No matching navigational compasses found
        </div>
      `;
      dropdown.classList.add('active');
      return;
    }

    dropdown.innerHTML = matches.map(p => `
      <div class="search-item" onclick="app.openProductDetailPage('${p.id}'); document.getElementById('searchResultsDropdown').classList.remove('active');">
        <img src="${p.image}" alt="${p.name}" class="search-item-img">
        <div class="search-item-info">
          <div class="search-item-title">${p.name}</div>
          <div class="search-item-category">${p.categoryName}</div>
        </div>
        <div class="search-item-price">$${p.price.toFixed(2)}</div>
      </div>
    `).join('');

    dropdown.classList.add('active');
  }

  handleSearchSubmit(e) {
    e.preventDefault();
    const dropdown = document.getElementById('searchResultsDropdown');
    if (dropdown) dropdown.classList.remove('active');
    this.navigateTo('shop');
    this.renderShopCatalog();
  }

  handleCategorySelect(catVal) {
    this.activeCategory = catVal;
    this.navigateTo('shop', catVal);
  }

  // --- Product Detail View / Page ---
  openProductDetailPage(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    this.selectedProduct = prod;
    window.location.hash = `product/${prod.slug}`;

    const breadcrumbCurrent = document.getElementById('detailBreadcrumbCurrent');
    if (breadcrumbCurrent) breadcrumbCurrent.innerText = prod.name;

    const mainContainer = document.getElementById('productDetailMain');
    if (!mainContainer) return;

    const isWishlisted = this.wishlist.includes(prod.id);
    const savePercent = prod.originalPrice ? Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100) : 0;

    // Filter reviews for this product
    const prodReviews = this.reviews.filter(r => r.productId === prod.id);

    mainContainer.innerHTML = `
      <!-- Gallery Column -->
      <div class="detail-gallery">
        <div class="main-image-wrap">
          <img src="${prod.image}" alt="${prod.name}" class="main-detail-img" id="detailMainImg">
        </div>
        <div class="thumbnail-row">
          ${prod.gallery.map((imgSrc, idx) => `
            <button class="thumbnail-btn ${idx === 0 ? 'active' : ''}" onclick="app.switchDetailImage('${imgSrc}', this)">
              <img src="${imgSrc}" alt="${prod.name} view ${idx + 1}">
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Information Column -->
      <div class="detail-info-wrap">
        <div class="detail-badge-row">
          <span class="product-badge badge-gold">${prod.categoryName}</span>
          <span class="detail-sku">SKU: ${prod.sku}</span>
        </div>

        <h1 class="detail-title">${prod.name}</h1>

        <div class="product-rating">
          <div class="stars-wrap">
            ${this.generateStarRatingHTML(prod.rating)}
          </div>
          <span class="review-count"><strong>${prod.rating.toFixed(1)}</strong> (${prod.reviewsCount} verified explorer ratings)</span>
        </div>

        <div class="detail-price-row">
          <span class="detail-current-price">$${prod.price.toFixed(2)}</span>
          ${prod.originalPrice ? `<span class="detail-old-price">$${prod.originalPrice.toFixed(2)}</span>` : ''}
          ${savePercent > 0 ? `<span class="save-badge">Save ${savePercent}%</span>` : ''}
        </div>

        <div class="stock-status-tag">
          <i class="fa-solid fa-circle-check"></i>
          <span>In Stock — Ready for Immediate Worldwide Dispatch (${prod.stockCount} left)</span>
        </div>

        <p class="detail-description">${prod.description}</p>

        <!-- Quantity & Buy Action -->
        <div class="quantity-cta-wrap">
          <div class="quantity-control">
            <button class="qty-btn" onclick="app.adjustDetailQty(-1)"><i class="fa-solid fa-minus"></i></button>
            <input type="text" id="detailQtyInput" class="qty-input" value="1" readonly>
            <button class="qty-btn" onclick="app.adjustDetailQty(1)"><i class="fa-solid fa-plus"></i></button>
          </div>

          <button class="btn btn-gold" onclick="app.addCurrentDetailToCart()" style="flex: 1; padding: 0.95rem 1.5rem;">
            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
          </button>

          <button class="btn btn-outline-gold" onclick="app.buyNowDetail()" style="flex: 1; padding: 0.95rem 1.5rem;">
            <i class="fa-solid fa-bolt"></i> Buy Now
          </button>

          <button class="btn btn-navy btn-icon" onclick="app.toggleWishlist('${prod.id}', this)" title="Add to Wishlist">
            <i class="${isWishlisted ? 'fa-solid fa-heart text-danger' : 'fa-regular fa-heart'}"></i>
          </button>
        </div>

        <!-- Tabs Container -->
        <div style="margin-top: 2rem;">
          <div class="product-tabs-header">
            <button class="p-tab-btn active" onclick="app.switchTab('specsTab', this)">Specifications</button>
            <button class="p-tab-btn" onclick="app.switchTab('featuresTab', this)">Key Features</button>
            <button class="p-tab-btn" onclick="app.switchTab('shippingTab', this)">Delivery & Warranty</button>
            <button class="p-tab-btn" onclick="app.switchTab('reviewsTab', this)">Reviews (${prodReviews.length})</button>
          </div>

          <!-- Specs Tab -->
          <div id="specsTab" class="p-tab-pane active">
            <table class="specs-table">
              <tbody>
                ${Object.entries(prod.specs).map(([key, val]) => `
                  <tr>
                    <td>${key}</td>
                    <td>${val}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Features Tab -->
          <div id="featuresTab" class="p-tab-pane">
            <ul style="display: flex; flex-direction: column; gap: 0.75rem; padding-left: 1rem;">
              ${prod.features.map(f => `
                <li style="list-style-type: square; color: var(--slate-300);"><strong style="color: var(--gold-bright);">${f.split(':')[0] || f}</strong>${f.includes(':') ? ': ' + f.split(':').slice(1).join(':') : ''}</li>
              `).join('')}
            </ul>
          </div>

          <!-- Shipping Tab -->
          <div id="shippingTab" class="p-tab-pane">
            <div style="font-size: 0.9rem; color: var(--slate-300); line-height: 1.6;">
              <p style="margin-bottom: 0.75rem;"><strong class="text-gold"><i class="fa-solid fa-truck-fast"></i> Complimentary Expedited Shipping:</strong> Free for all orders over $50. Tracked courier service with 3-5 business days transit time.</p>
              <p style="margin-bottom: 0.75rem;"><strong class="text-gold"><i class="fa-solid fa-shield-halved"></i> 2-Year Navigational Warranty:</strong> Guaranteed against damping leakage, needle demagnetization, and mechanical failure.</p>
              <p><strong class="text-gold"><i class="fa-solid fa-rotate-left"></i> 30-Day Hassle-Free Returns:</strong> Return in original condition for a full 100% refund.</p>
            </div>
          </div>

          <!-- Reviews Tab -->
          <div id="reviewsTab" class="p-tab-pane">
            <div style="margin-bottom: 1.5rem;">
              ${prodReviews.map(r => `
                <div style="background: var(--navy-mid); padding: 1.2rem; border-radius: var(--radius-md); margin-bottom: 1rem; border: 1px solid rgba(212,175,55,0.15);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                    <strong>${r.author} <span style="font-size: 0.75rem; color: var(--success);"><i class="fa-solid fa-circle-check"></i> Verified Owner</span></strong>
                    <span style="font-size: 0.78rem; color: var(--slate-400);">${r.date}</span>
                  </div>
                  <div class="stars-wrap" style="margin-bottom: 0.4rem;">
                    ${this.generateStarRatingHTML(r.rating)}
                  </div>
                  <div style="font-weight: 600; color: var(--white); margin-bottom: 0.35rem;">${r.title}</div>
                  <p style="font-size: 0.88rem; color: var(--slate-300);">${r.comment}</p>
                </div>
              `).join('')}

              <!-- Write a review form -->
              <form style="background: var(--navy-dark); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--navy-card-border);" onsubmit="app.submitProductReview(event, '${prod.id}')">
                <h4 style="font-family: var(--font-serif); font-size: 1rem; color: var(--white); margin-bottom: 0.75rem;">Submit an Explorer Field Review</h4>
                <div class="form-row">
                  <div class="form-group">
                    <input type="text" id="reviewAuthor" class="form-control" placeholder="Your Name" required>
                  </div>
                  <div class="form-group">
                    <input type="text" id="reviewTitle" class="form-control" placeholder="Review Headline" required>
                  </div>
                </div>
                <div class="form-group">
                  <textarea id="reviewComment" class="form-control" placeholder="Share your experience navigating with this instrument..." required></textarea>
                </div>
                <button type="submit" class="btn btn-gold" style="padding: 0.55rem 1.2rem; font-size: 0.85rem;">Submit Review</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;

    // Render Related Products
    const relatedContainer = document.getElementById('relatedProductsGrid');
    if (relatedContainer) {
      const related = PRODUCTS.filter(p => p.id !== prod.id).slice(0, 3);
      relatedContainer.innerHTML = related.map(p => this.createProductCardHTML(p)).join('');
    }

    this.navigateTo('productDetail', null, false);
  }

  switchDetailImage(imgSrc, btn) {
    const mainImg = document.getElementById('detailMainImg');
    if (mainImg) mainImg.src = imgSrc;

    document.querySelectorAll('.thumbnail-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }

  adjustDetailQty(delta) {
    const input = document.getElementById('detailQtyInput');
    if (!input) return;
    let val = parseInt(input.value, 10) || 1;
    val = Math.max(1, Math.min(20, val + delta));
    input.value = val;
  }

  addCurrentDetailToCart() {
    const qtyInput = document.getElementById('detailQtyInput');
    const qty = qtyInput ? parseInt(qtyInput.value, 10) : 1;
    this.addToCart(this.selectedProduct.id, qty);
  }

  buyNowDetail() {
    const qtyInput = document.getElementById('detailQtyInput');
    const qty = qtyInput ? parseInt(qtyInput.value, 10) : 1;
    this.addToCart(this.selectedProduct.id, qty, false);
    this.proceedToCheckout();
  }

  switchTab(tabId, btn) {
    document.querySelectorAll('.p-tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.p-tab-pane').forEach(p => p.classList.remove('active'));

    if (btn) btn.classList.add('active');
    const pane = document.getElementById(tabId);
    if (pane) pane.classList.add('active');
  }

  submitProductReview(e, prodId) {
    e.preventDefault();
    const name = document.getElementById('reviewAuthor').value;
    const title = document.getElementById('reviewTitle').value;
    const comment = document.getElementById('reviewComment').value;

    const newRev = {
      id: `rev-${Date.now()}`,
      productId: prodId,
      author: name,
      title: title,
      rating: 5,
      date: 'Just now',
      verified: true,
      comment: comment
    };

    this.reviews.unshift(newRev);
    this.showToast('Thank you! Your field review has been published.', 'success');
    this.openProductDetailPage(prodId);
  }

  // --- Quick View Modal ---
  openQuickViewModal(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');
    if (!modal || !content) return;

    content.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; align-items: center;">
        <div style="border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--navy-card-border);">
          <img src="${prod.image}" alt="${prod.name}" style="width: 100%; height: 350px; object-fit: cover;">
        </div>
        <div>
          <span class="product-badge badge-gold" style="position: static; margin-bottom: 0.5rem; display: inline-block;">${prod.categoryName}</span>
          <h2 style="font-family: var(--font-serif); font-size: 1.75rem; color: var(--white); margin-bottom: 0.5rem;">${prod.name}</h2>
          <div class="product-rating">
            <div class="stars-wrap">${this.generateStarRatingHTML(prod.rating)}</div>
            <span class="review-count">(${prod.reviewsCount} reviews)</span>
          </div>
          <div style="font-family: var(--font-serif); font-size: 1.75rem; color: var(--gold-bright); font-weight: 700; margin: 0.75rem 0;">
            $${prod.price.toFixed(2)}
            ${prod.originalPrice ? `<span style="font-size: 1rem; color: var(--slate-400); text-decoration: line-through; margin-left: 0.5rem;">$${prod.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          <p style="font-size: 0.88rem; color: var(--slate-300); line-height: 1.6; margin-bottom: 1.5rem;">${prod.shortDescription}</p>
          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-gold" onclick="app.addToCart('${prod.id}', 1); app.closeQuickViewModal();" style="flex: 1;">
              <i class="fa-solid fa-bag-shopping"></i> Add to Cart
            </button>
            <button class="btn btn-outline-gold" onclick="app.openProductDetailPage('${prod.id}'); app.closeQuickViewModal();">
              Full Details
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('active');
  }

  closeQuickViewModal() {
    const modal = document.getElementById('quickViewModal');
    if (modal) modal.classList.remove('active');
  }

  // --- Cart State Management ---
  addToCart(productId, qty = 1, showFeedback = true) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    const existingIndex = this.cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += qty;
    } else {
      this.cart.push({ id: productId, quantity: qty });
    }

    this.saveToStorage('ecompass_cart', this.cart);
    this.updateCartUI();

    if (showFeedback) {
      this.showToast(`Added "${prod.name}" (${qty}) to your expedition cart.`, 'success');
      this.openCartDrawer();
    }
  }

  updateCartQuantity(productId, delta) {
    const item = this.cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      this.cart = this.cart.filter(i => i.id !== productId);
      this.showToast('Item removed from cart.', 'info');
    }

    this.saveToStorage('ecompass_cart', this.cart);
    this.updateCartUI();
    if (this.currentView === 'checkout') {
      this.renderCheckoutSummary();
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(i => i.id !== productId);
    this.saveToStorage('ecompass_cart', this.cart);
    this.updateCartUI();
    this.showToast('Item removed from cart.', 'info');
    if (this.currentView === 'checkout') {
      this.renderCheckoutSummary();
    }
  }

  calculateCartTotals() {
    let subtotal = 0;
    let totalItems = 0;

    this.cart.forEach(item => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      if (prod) {
        subtotal += prod.price * item.quantity;
        totalItems += item.quantity;
      }
    });

    let discount = 0;
    let promoLabel = '';

    if (this.appliedPromo) {
      promoLabel = this.appliedPromo.label;
      if (this.appliedPromo.type === 'percent') {
        discount = subtotal * this.appliedPromo.discount;
      } else if (this.appliedPromo.type === 'fixed') {
        discount = Math.min(subtotal, this.appliedPromo.discount);
      }
    }

    const freeShipping = subtotal >= STORE_CONFIG.freeShippingThreshold || (this.appliedPromo && this.appliedPromo.type === 'shipping');
    const shippingFee = freeShipping ? 0 : this.selectedShippingFee;
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = taxableAmount * STORE_CONFIG.taxRate;
    const grandTotal = taxableAmount + shippingFee + tax;

    return {
      subtotal,
      discount,
      promoLabel,
      shippingFee,
      freeShipping,
      tax,
      grandTotal,
      totalItems
    };
  }

  updateCartUI() {
    const totals = this.calculateCartTotals();

    // Update Badges
    const badge = document.getElementById('cartCountBadge');
    if (badge) badge.innerText = totals.totalItems;

    const drawerCount = document.getElementById('cartDrawerItemCount');
    if (drawerCount) drawerCount.innerText = totals.totalItems;

    const drawerSubtotal = document.getElementById('cartDrawerSubtotal');
    if (drawerSubtotal) drawerSubtotal.innerText = `$${totals.subtotal.toFixed(2)}`;

    // Free Shipping Progress Fill
    const fill = document.getElementById('freeShippingProgressFill');
    const statusText = document.getElementById('freeShippingStatusText');
    if (fill && statusText) {
      const needed = STORE_CONFIG.freeShippingThreshold - totals.subtotal;
      if (needed <= 0 || totals.freeShipping) {
        fill.style.width = '100%';
        fill.style.background = 'var(--success)';
        statusText.innerHTML = '<i class="fa-solid fa-circle-check text-success"></i> You unlocked <strong>Complimentary Free Shipping!</strong>';
      } else {
        const pct = Math.min(100, (totals.subtotal / STORE_CONFIG.freeShippingThreshold) * 100);
        fill.style.width = `${pct}%`;
        fill.style.background = 'var(--gold-gradient)';
        statusText.innerHTML = `<i class="fa-solid fa-truck-fast text-gold"></i> Add <strong>$${needed.toFixed(2)}</strong> more to unlock Free Shipping`;
      }
    }

    // Render Drawer Items
    const container = document.getElementById('cartDrawerItems');
    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = `
        <div class="empty-state-wrap">
          <i class="fa-solid fa-bag-shopping"></i>
          <h3>Your Expedition Cart is Empty</h3>
          <p>Equip yourself with handcrafted compasses for your upcoming journey.</p>
          <button class="btn btn-gold" style="margin-top: 1rem;" onclick="app.toggleCartDrawer(); app.navigateTo('shop');">
            Browse Navigational Gear
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = this.cart.map(item => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      if (!prod) return '';
      return `
        <div class="cart-item">
          <img src="${prod.image}" alt="${prod.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${prod.name}</h4>
            <div class="cart-item-price">$${prod.price.toFixed(2)}</div>
            <div class="cart-item-actions">
              <div class="cart-qty-ctrl">
                <button class="cart-qty-btn" onclick="app.updateCartQuantity('${prod.id}', -1)">-</button>
                <span class="cart-qty-val">${item.quantity}</span>
                <button class="cart-qty-btn" onclick="app.updateCartQuantity('${prod.id}', 1)">+</button>
              </div>
              <button class="cart-item-remove-btn" onclick="app.removeFromCart('${prod.id}')" title="Remove">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  toggleCartDrawer() {
    const backdrop = document.getElementById('cartDrawerBackdrop');
    const drawer = document.getElementById('cartDrawer');
    if (!backdrop || !drawer) return;

    const isActive = drawer.classList.contains('active');
    if (isActive) {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
    } else {
      this.closeWishlistDrawer();
      drawer.classList.add('active');
      backdrop.classList.add('active');
    }
  }

  openCartDrawer() {
    const backdrop = document.getElementById('cartDrawerBackdrop');
    const drawer = document.getElementById('cartDrawer');
    if (backdrop && drawer) {
      this.closeWishlistDrawer();
      drawer.classList.add('active');
      backdrop.classList.add('active');
    }
  }

  // --- Promo Code Application ---
  applyPromoCode(codeStr) {
    if (!codeStr || !codeStr.trim()) {
      this.showToast('Please enter a promotional code.', 'danger');
      return;
    }

    const clean = codeStr.trim().toUpperCase();
    if (STORE_CONFIG.promoCodes[clean]) {
      this.appliedPromo = STORE_CONFIG.promoCodes[clean];
      this.showToast(`Coupon "${clean}" applied: ${this.appliedPromo.label}`, 'success');
      this.updateCartUI();
      if (this.currentView === 'checkout') {
        this.renderCheckoutSummary();
      }
    } else {
      this.showToast('Invalid coupon code. Try "NAVIGATE10" or "COMPASS20".', 'danger');
    }
  }

  // --- Wishlist Management ---
  toggleWishlist(productId, btn = null) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    const idx = this.wishlist.indexOf(productId);
    if (idx > -1) {
      this.wishlist.splice(idx, 1);
      this.showToast(`Removed "${prod.name}" from your wishlist.`, 'info');
    } else {
      this.wishlist.push(productId);
      this.showToast(`Saved "${prod.name}" to your wishlist.`, 'success');
    }

    this.saveToStorage('ecompass_wishlist', this.wishlist);
    this.updateWishlistUI();
    this.renderShopCatalog();
    this.renderFeaturedProducts(this.activeCategory);
  }

  updateWishlistUI() {
    const badge = document.getElementById('wishlistCountBadge');
    if (badge) badge.innerText = this.wishlist.length;

    const countLabel = document.getElementById('wishlistDrawerItemCount');
    if (countLabel) countLabel.innerText = this.wishlist.length;

    const container = document.getElementById('wishlistDrawerItems');
    if (!container) return;

    if (this.wishlist.length === 0) {
      container.innerHTML = `
        <div class="empty-state-wrap">
          <i class="fa-regular fa-heart"></i>
          <h3>Your Wishlist is Empty</h3>
          <p>Click the heart icon on any compass to save it for your next expedition.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.wishlist.map(id => {
      const prod = PRODUCTS.find(p => p.id === id);
      if (!prod) return '';
      return `
        <div class="cart-item">
          <img src="${prod.image}" alt="${prod.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${prod.name}</h4>
            <div class="cart-item-price">$${prod.price.toFixed(2)}</div>
            <div style="display: flex; gap: 0.5rem; margin-top: 0.4rem;">
              <button class="btn btn-gold" style="padding: 0.35rem 0.75rem; font-size: 0.78rem;" onclick="app.addToCart('${prod.id}', 1); app.toggleWishlist('${prod.id}')">
                Move to Cart
              </button>
              <button class="cart-item-remove-btn" onclick="app.toggleWishlist('${prod.id}')">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  toggleWishlistDrawer() {
    const backdrop = document.getElementById('wishlistDrawerBackdrop');
    const drawer = document.getElementById('wishlistDrawer');
    if (!backdrop || !drawer) return;

    const isActive = drawer.classList.contains('active');
    if (isActive) {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
    } else {
      this.closeCartDrawer();
      drawer.classList.add('active');
      backdrop.classList.add('active');
    }
  }

  closeWishlistDrawer() {
    const backdrop = document.getElementById('wishlistDrawerBackdrop');
    const drawer = document.getElementById('wishlistDrawer');
    if (backdrop && drawer) {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
    }
  }

  closeCartDrawer() {
    const backdrop = document.getElementById('cartDrawerBackdrop');
    const drawer = document.getElementById('cartDrawer');
    if (backdrop && drawer) {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
    }
  }

  // --- Checkout Page Execution ---
  proceedToCheckout() {
    this.closeCartDrawer();
    this.navigateTo('checkout');
  }

  updateShippingOption(fee) {
    this.selectedShippingFee = fee;
    this.renderCheckoutSummary();
  }

  renderCheckoutSummary() {
    const totals = this.calculateCartTotals();
    const itemsList = document.getElementById('checkoutItemsList');
    if (!itemsList) return;

    itemsList.innerHTML = this.cart.map(item => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      if (!prod) return '';
      return `
        <div class="summary-item-row">
          <img src="${prod.image}" alt="${prod.name}" class="summary-item-img">
          <div style="flex: 1;">
            <div style="font-size: 0.88rem; font-weight: 600; color: var(--white);">${prod.name}</div>
            <div style="font-size: 0.78rem; color: var(--slate-400);">Qty: ${item.quantity} × $${prod.price.toFixed(2)}</div>
          </div>
          <div style="font-weight: 700; color: var(--gold-bright); font-size: 0.95rem;">
            $${(prod.price * item.quantity).toFixed(2)}
          </div>
        </div>
      `;
    }).join('');

    // Summary calculations
    document.getElementById('checkoutSubtotal').innerText = `$${totals.subtotal.toFixed(2)}`;
    
    const discRow = document.getElementById('checkoutDiscountRow');
    if (totals.discount > 0) {
      discRow.style.display = 'flex';
      document.getElementById('checkoutDiscountLabel').innerText = totals.promoLabel;
      document.getElementById('checkoutDiscountAmount').innerText = `-$${totals.discount.toFixed(2)}`;
    } else {
      discRow.style.display = 'none';
    }

    const shipPriceLabel = document.getElementById('standardShippingPriceLabel');
    if (shipPriceLabel) {
      shipPriceLabel.innerText = totals.freeShipping ? 'FREE' : '$5.99';
    }

    document.getElementById('checkoutShipping').innerText = totals.shippingFee === 0 ? 'FREE' : `$${totals.shippingFee.toFixed(2)}`;
    document.getElementById('checkoutTax').innerText = `$${totals.tax.toFixed(2)}`;
    document.getElementById('checkoutGrandTotal').innerText = `$${totals.grandTotal.toFixed(2)}`;
    document.getElementById('checkoutSubmitTotal').innerText = `$${totals.grandTotal.toFixed(2)}`;
  }

  // Interactive Card Simulator Handlers
  updateSimCardNumber(val) {
    const el = document.getElementById('simCardNumber');
    if (!el) return;
    el.innerText = val.trim() || '•••• •••• •••• 4242';
  }

  updateSimCardExpiry(val) {
    const el = document.getElementById('simCardExpiry');
    if (!el) return;
    el.innerText = val.trim() || '08/28';
  }

  selectPaymentMethod(method, cardEl) {
    document.querySelectorAll('.payment-option-card').forEach(c => c.classList.remove('active'));
    if (cardEl) cardEl.classList.add('active');

    const cardFields = document.getElementById('creditCardInputFields');
    const sim = document.getElementById('creditCardSimulator');
    if (method === 'card') {
      if (cardFields) cardFields.style.display = 'block';
      if (sim) sim.style.display = 'flex';
    } else {
      if (cardFields) cardFields.style.display = 'none';
      if (sim) sim.style.display = 'none';
      this.showToast(`Selected ${method.toUpperCase()} secure gateway.`, 'info');
    }
  }

  processCheckout(e) {
    e.preventDefault();
    const totals = this.calculateCartTotals();
    if (this.cart.length === 0) {
      this.showToast('Your cart is empty! Add an instrument before checkout.', 'danger');
      return;
    }

    const orderId = `EC-${Math.floor(100000 + Math.random() * 900000)}`;
    const firstName = document.getElementById('checkoutFirstName').value;
    const email = document.getElementById('checkoutEmail').value;

    const modal = document.getElementById('orderConfirmModal');
    const content = document.getElementById('orderConfirmContent');

    content.innerHTML = `
      <div class="order-success-icon"><i class="fa-solid fa-check"></i></div>
      <div class="section-tag"><i class="fa-solid fa-anchor"></i> Order Placed Successfully</div>
      <h2 style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--white); margin-bottom: 0.5rem;">Expedition Package Confirmed!</h2>
      <p style="font-size: 0.9rem; color: var(--slate-300);">Thank you, <strong>${firstName}</strong>. Your compass instrument has been allocated and is undergoing final magnetic calibration.</p>
      
      <div style="background: var(--navy-mid); border: 1px solid var(--navy-card-border); border-radius: var(--radius-md); padding: 1.25rem; margin: 1.5rem 0; text-align: left;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
          <span style="color: var(--slate-400); font-size: 0.85rem;">Order Identification:</span>
          <strong style="color: var(--gold-bright); font-family: var(--font-serif);">${orderId}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
          <span style="color: var(--slate-400); font-size: 0.85rem;">Confirmation Sent To:</span>
          <strong style="color: var(--white); font-size: 0.85rem;">${email}</strong>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: var(--slate-400); font-size: 0.85rem;">Total Authorized:</span>
          <strong style="color: var(--gold-bright); font-size: 1.1rem; font-family: var(--font-serif);">$${totals.grandTotal.toFixed(2)}</strong>
        </div>
      </div>

      <!-- Tracking Timeline -->
      <div class="tracking-timeline">
        <div class="timeline-step completed">
          <div class="step-bullet"><i class="fa-solid fa-check"></i></div>
          <span class="step-label">Order Placed</span>
        </div>
        <div class="timeline-step completed">
          <div class="step-bullet"><i class="fa-solid fa-compass"></i></div>
          <span class="step-label">Magnetic Calibrated</span>
        </div>
        <div class="timeline-step">
          <div class="step-bullet"><i class="fa-solid fa-box"></i></div>
          <span class="step-label">Dispatched</span>
        </div>
        <div class="timeline-step">
          <div class="step-bullet"><i class="fa-solid fa-flag-checkered"></i></div>
          <span class="step-label">Delivered</span>
        </div>
      </div>

      <button class="btn btn-gold" style="width: 100%;" onclick="app.finishCheckout()">
        <i class="fa-solid fa-compass"></i> Continue Exploring Gear
      </button>
    `;

    modal.classList.add('active');
  }

  finishCheckout() {
    this.cart = [];
    this.saveToStorage('ecompass_cart', this.cart);
    this.updateCartUI();
    this.closeOrderConfirmModal();
    this.navigateTo('home');
    this.showToast('Expedition order placed! Safe travels on your upcoming journeys.', 'success');
  }

  closeOrderConfirmModal() {
    const modal = document.getElementById('orderConfirmModal');
    if (modal) modal.classList.remove('active');
  }

  // --- Blog & Field Guides ---
  renderBlogPosts() {
    const homeGrid = document.getElementById('homeBlogGrid');
    const fullGrid = document.getElementById('fullBlogGrid');

    const html = BLOG_POSTS.map(post => `
      <div class="blog-card">
        <img src="${post.image}" alt="${post.title}" class="blog-card-img" loading="lazy">
        <div class="blog-card-body">
          <div class="blog-meta">
            <span class="blog-category-tag">${post.category}</span>
            <span><i class="fa-regular fa-clock"></i> ${post.readTime}</span>
          </div>
          <h3 class="blog-title">${post.title}</h3>
          <p class="blog-excerpt">${post.excerpt}</p>
          <a href="#blog" class="blog-read-more" onclick="app.showToast('Opening full field guide article...', 'info')">
            Read Field Guide <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    `).join('');

    if (homeGrid) homeGrid.innerHTML = html;
    if (fullGrid) fullGrid.innerHTML = html;
  }

  // --- FAQ Accordion ---
  renderFAQs() {
    const container = document.getElementById('faqAccordion');
    if (!container) return;

    container.innerHTML = FAQS.map((faq, idx) => `
      <div class="faq-item ${idx === 0 ? 'active' : ''}">
        <div class="faq-header" onclick="this.parentElement.classList.toggle('active')">
          <span>${faq.q}</span>
          <i class="fa-solid fa-chevron-down faq-icon"></i>
        </div>
        <div class="faq-body">
          ${faq.a}
        </div>
      </div>
    `).join('');
  }

  // --- Contact & Newsletter Submissions ---
  handleContactSubmit(e) {
    e.preventDefault();
    this.showToast('Your message was transmitted to our master navigators. Expect a response within 12 hours.', 'success');
    document.getElementById('contactForm').reset();
  }

  handleNewsletterSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    if (input && input.value) {
      this.showToast(`Welcome aboard! Use code "NAVIGATE10" for 10% off your first order.`, 'success');
      input.value = '';
    }
  }

  // --- Account Modal ---
  openAccountModal() {
    const modal = document.getElementById('accountModal');
    if (modal) modal.classList.add('active');
  }

  closeAccountModal() {
    const modal = document.getElementById('accountModal');
    if (modal) modal.classList.remove('active');
  }

  handleLoginSubmit(e) {
    e.preventDefault();
    this.closeAccountModal();
    this.showToast('Welcome back, Captain Alexander! All explorer privileges unlocked.', 'success');
  }

  // --- Mobile Navigation ---
  toggleMobileNav() {
    const bar = document.getElementById('navMenuBar');
    if (!bar) return;
    const isVisible = window.getComputedStyle(bar).display !== 'none';
    bar.style.display = isVisible ? 'none' : 'block';
  }

  closeAllModals() {
    this.closeQuickViewModal();
    this.closeAccountModal();
    this.closeOrderConfirmModal();
    this.closeCartDrawer();
    this.closeWishlistDrawer();
  }

  // --- Toast Alert Notifications ---
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' ? 'fa-circle-check' :
                 type === 'danger' ? 'fa-triangle-exclamation' : 'fa-compass';

    toast.innerHTML = `
      <i class="fa-solid ${icon} toast-icon"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastSlideOut 0.3s forwards';
      setTimeout(() => toast.remove(), 300);
    }, 3800);
  }
}

// Initialize Application once DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new ECompassApp();
});
