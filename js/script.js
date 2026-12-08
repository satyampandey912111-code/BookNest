'use strict';

/* ==========================================================================
   BookNest — Editorial Online Bookstore Application
   Vanilla JavaScript | Safe DOM Rendering | LocalStorage Persistence
   ========================================================================== */

(() => {
  const FREE_SHIPPING_THRESHOLD = 40;
  const STANDARD_SHIPPING_FEE = 4.99;

  const STORAGE_KEYS = {
    CART: 'booknest_cart',
    WISHLIST: 'booknest_wishlist',
    THEME: 'booknest_theme',
    ANNOUNCEMENT: 'booknest_announcement_dismissed'
  };

  const CATEGORIES = [
    { name: 'Programming', icon: 'code' },
    { name: 'Technology', icon: 'cpu' },
    { name: 'Fiction', icon: 'feather' },
    { name: 'Business', icon: 'briefcase' },
    { name: 'Self Development', icon: 'compass' },
    { name: 'Mystery', icon: 'key' },
    { name: 'Science', icon: 'atom' }
  ];

  const BOOKS = [
    {
      id: 'book-01',
      title: 'Clean Architecture Patterns',
      author: 'Elena Vance',
      category: 'Programming',
      originalPrice: 38.0,
      price: 29.0,
      rating: 4.9,
      reviewsCount: 312,
      description:
        'A clear, field-tested guide to modular boundaries, dependency inversion, and maintainable software systems that stay nimble as teams grow.',
      cover: 'assets/images/cover-01.svg',
      isBestseller: true,
      isNew: false,
      publishedYear: 2025,
      pages: 368,
      isbn: '978-1-95401-011-4'
    },
    {
      id: 'book-02',
      title: 'The Pragmatic Systems Engineer',
      author: 'Marcus Chen',
      category: 'Programming',
      originalPrice: 44.0,
      price: 34.5,
      rating: 4.8,
      reviewsCount: 184,
      description:
        'From memory layouts and backpressure to resilient distributed queues, learn how production systems behave under real-world load.',
      cover: 'assets/images/cover-02.svg',
      isBestseller: false,
      isNew: true,
      publishedYear: 2026,
      pages: 424,
      isbn: '978-1-95401-012-1'
    },
    {
      id: 'book-03',
      title: 'JavaScript Under the Hood',
      author: 'Aria Lindqvist',
      category: 'Programming',
      originalPrice: 36.0,
      price: 27.0,
      rating: 4.7,
      reviewsCount: 249,
      description:
        'Demystifies closures, prototypes, the event loop, and modern V8 optimization techniques through crisp diagrams and real code.',
      cover: 'assets/images/cover-03.svg',
      isBestseller: false,
      isNew: false,
      publishedYear: 2024,
      pages: 312,
      isbn: '978-1-95401-013-8'
    },
    {
      id: 'book-04',
      title: 'Silicon & Sovereignty',
      author: 'Julian Thorne',
      category: 'Technology',
      originalPrice: 34.0,
      price: 26.0,
      rating: 4.8,
      reviewsCount: 276,
      description:
        'An absorbing chronicle of the global semiconductor supply chain, cleanroom physics, and how tiny wafers reshape geopolitics.',
      cover: 'assets/images/cover-04.svg',
      isBestseller: true,
      isNew: false,
      publishedYear: 2025,
      pages: 356,
      isbn: '978-1-95401-014-5'
    },
    {
      id: 'book-05',
      title: 'Designing Humane Interfaces',
      author: 'Clara Moreau',
      category: 'Technology',
      originalPrice: 42.0,
      price: 32.0,
      rating: 4.9,
      reviewsCount: 195,
      description:
        'A manifesto for calm software, typographic clarity, and accessible digital products that respect human attention.',
      cover: 'assets/images/cover-05.svg',
      isBestseller: false,
      isNew: true,
      publishedYear: 2026,
      pages: 296,
      isbn: '978-1-95401-015-2'
    },
    {
      id: 'book-06',
      title: 'The Quiet Algorithm',
      author: 'Devon Patel',
      category: 'Technology',
      originalPrice: 30.0,
      price: 22.5,
      rating: 4.6,
      reviewsCount: 142,
      description:
        'Explores how predictive models shape everyday decisions in hospitals, cities, and classrooms—and how we keep them accountable.',
      cover: 'assets/images/cover-06.svg',
      isBestseller: false,
      isNew: false,
      publishedYear: 2024,
      pages: 280,
      isbn: '978-1-95401-016-9'
    },
    {
      id: 'book-07',
      title: 'The Glass Cartographer',
      author: 'Naomi Ishiguro',
      category: 'Fiction',
      originalPrice: 28.0,
      price: 21.0,
      rating: 4.9,
      reviewsCount: 418,
      description:
        'In a coastal town where tides redraw the shoreline every winter, an apprentice mapmaker uncovers a forgotten archive of glass charts.',
      cover: 'assets/images/cover-07.svg',
      isBestseller: true,
      isNew: false,
      publishedYear: 2025,
      pages: 334,
      isbn: '978-1-95401-017-6'
    },
    {
      id: 'book-08',
      title: 'Letters from Lisbon',
      author: 'Mateo Alvarez',
      category: 'Fiction',
      originalPrice: 26.0,
      price: 19.5,
      rating: 4.7,
      reviewsCount: 163,
      description:
        'Spanning three decades between sunlit Alfama bookshops and rainy Atlantic crossings, a luminous novel of memory and second chances.',
      cover: 'assets/images/cover-08.svg',
      isBestseller: false,
      isNew: true,
      publishedYear: 2026,
      pages: 288,
      isbn: '978-1-95401-018-3'
    },
    {
      id: 'book-09',
      title: 'Winter at the Observatory',
      author: 'Hannah Lindholm',
      category: 'Fiction',
      originalPrice: 29.0,
      price: 22.0,
      rating: 4.8,
      reviewsCount: 204,
      description:
        'High above a snowbound Nordic valley, two astronomers spend a polar winter charting comets and untangling an old family silence.',
      cover: 'assets/images/cover-09.svg',
      isBestseller: false,
      isNew: false,
      publishedYear: 2025,
      pages: 310,
      isbn: '978-1-95401-019-0'
    },
    {
      id: 'book-10',
      title: 'Compounding Trust',
      author: 'Henrik Solberg',
      category: 'Business',
      originalPrice: 35.0,
      price: 26.5,
      rating: 4.8,
      reviewsCount: 267,
      description:
        'Lessons from enduring multi-decade companies that prioritized product integrity, transparent governance, and patient capital.',
      cover: 'assets/images/cover-10.svg',
      isBestseller: true,
      isNew: false,
      publishedYear: 2025,
      pages: 304,
      isbn: '978-1-95401-020-6'
    },
    {
      id: 'book-11',
      title: 'Quiet Capital',
      author: 'Priya Natarajan',
      category: 'Business',
      originalPrice: 38.0,
      price: 28.0,
      rating: 4.7,
      reviewsCount: 129,
      description:
        'Why disciplined, bootstrapped, and calm-growth enterprises consistently outlast hyper-leveraged competitors.',
      cover: 'assets/images/cover-11.svg',
      isBestseller: false,
      isNew: true,
      publishedYear: 2026,
      pages: 272,
      isbn: '978-1-95401-021-3'
    },
    {
      id: 'book-12',
      title: 'The Craft of Strategy',
      author: 'Arthur Pendelton',
      category: 'Business',
      originalPrice: 32.0,
      price: 24.0,
      rating: 4.6,
      reviewsCount: 158,
      description:
        'A sharp, jargon-free toolkit for separating genuine strategic trade-offs from wishful corporate slide decks.',
      cover: 'assets/images/cover-12.svg',
      isBestseller: false,
      isNew: false,
      publishedYear: 2024,
      pages: 264,
      isbn: '978-1-95401-022-0'
    },
    {
      id: 'book-13',
      title: 'Deep Attention',
      author: 'Dr. Linnea Berg',
      category: 'Self Development',
      originalPrice: 27.0,
      price: 20.0,
      rating: 4.9,
      reviewsCount: 389,
      description:
        'Neuroscience-backed habits for reclaiming sustained concentration, creative stillness, and deliberate daily rhythms.',
      cover: 'assets/images/cover-13.svg',
      isBestseller: true,
      isNew: false,
      publishedYear: 2025,
      pages: 256,
      isbn: '978-1-95401-023-7'
    },
    {
      id: 'book-14',
      title: 'Slow Mornings, Clear Mind',
      author: 'Oliver Sato',
      category: 'Self Development',
      originalPrice: 25.0,
      price: 18.5,
      rating: 4.7,
      reviewsCount: 174,
      description:
        'Practical essays on unhurried rituals, analog notebooks, and designing evenings that set up calmer, clearer days.',
      cover: 'assets/images/cover-14.svg',
      isBestseller: false,
      isNew: true,
      publishedYear: 2026,
      pages: 228,
      isbn: '978-1-95401-024-4'
    },
    {
      id: 'book-15',
      title: "The Archivist's Alibi",
      author: 'Evelyn Cross',
      category: 'Mystery',
      originalPrice: 28.0,
      price: 21.5,
      rating: 4.8,
      reviewsCount: 298,
      description:
        'When a rare 17th-century folio vanishes from a locked Oxford vault, a meticulous archivist must decode margins left in invisible ink.',
      cover: 'assets/images/cover-15.svg',
      isBestseller: true,
      isNew: false,
      publishedYear: 2025,
      pages: 342,
      isbn: '978-1-95401-025-1'
    },
    {
      id: 'book-16',
      title: 'Shadows of Saint-Malo',
      author: 'Lucian Vance',
      category: 'Mystery',
      originalPrice: 26.0,
      price: 19.0,
      rating: 4.6,
      reviewsCount: 136,
      description:
        'A fog-bound Brittany port, an abandoned lighthouse keeper’s logbook, and a detective racing the incoming Atlantic tide.',
      cover: 'assets/images/cover-16.svg',
      isBestseller: false,
      isNew: false,
      publishedYear: 2024,
      pages: 318,
      isbn: '978-1-95401-026-8'
    },
    {
      id: 'book-17',
      title: 'Elegance of Entropy',
      author: 'Dr. Camille Laurent',
      category: 'Science',
      originalPrice: 36.0,
      price: 27.5,
      rating: 4.9,
      reviewsCount: 215,
      description:
        'Turns thermodynamics and information theory into a captivating story of how order, life, and stars emerge against cosmic drift.',
      cover: 'assets/images/cover-17.svg',
      isBestseller: false,
      isNew: true,
      publishedYear: 2026,
      pages: 340,
      isbn: '978-1-95401-027-5'
    },
    {
      id: 'book-18',
      title: 'Botany of Ancient Worlds',
      author: 'Prof. Samuel Reid',
      category: 'Science',
      originalPrice: 40.0,
      price: 31.0,
      rating: 4.8,
      reviewsCount: 168,
      description:
        'Traces fossilized ferns, seed vaults, and prehistoric canopies to reveal how plants sculpted Earth’s atmosphere.',
      cover: 'assets/images/cover-18.svg',
      isBestseller: false,
      isNew: false,
      publishedYear: 2025,
      pages: 384,
      isbn: '978-1-95401-028-2'
    }
  ];

  const BOOK_MAP = new Map(BOOKS.map((book) => [book.id, book]));

  /* ------------------------------------------------------------------------
     Safe LocalStorage Wrapper
     ------------------------------------------------------------------------ */
  const storage = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Ignore storage quota or private-mode errors gracefully
      }
    }
  };

  function loadValidatedCart() {
    const raw = storage.get(STORAGE_KEYS.CART, []);
    if (!Array.isArray(raw)) return [];
    const merged = new Map();
    for (const item of raw) {
      if (
        item &&
        typeof item.bookId === 'string' &&
        BOOK_MAP.has(item.bookId) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      ) {
        merged.set(item.bookId, (merged.get(item.bookId) || 0) + item.quantity);
      }
    }
    return Array.from(merged.entries()).map(([bookId, quantity]) => ({ bookId, quantity }));
  }

  function loadValidatedWishlist() {
    const raw = storage.get(STORAGE_KEYS.WISHLIST, []);
    if (!Array.isArray(raw)) return [];
    const unique = new Set();
    for (const id of raw) {
      if (typeof id === 'string' && BOOK_MAP.has(id)) {
        unique.add(id);
      }
    }
    return Array.from(unique);
  }

  function resolveInitialTheme() {
    const saved = storage.get(STORAGE_KEYS.THEME, null);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'light';
  }

  const state = {
    cart: loadValidatedCart(),
    wishlist: loadValidatedWishlist(),
    theme: resolveInitialTheme(),
    selectedCategory: 'All',
    searchQuery: '',
    sortBy: 'popular',
    activeModalBookId: null,
    lastFocusedElement: null,
    filterTimerId: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const els = {
    announcementBar: document.getElementById('announcement-bar'),
    dismissAnnouncementBtn: document.getElementById('dismiss-announcement'),
    siteHeader: document.getElementById('site-header'),
    themeToggle: document.getElementById('theme-toggle'),
    headerSearchBtn: document.getElementById('header-search-btn'),
    headerSearchPanel: document.getElementById('header-search-panel'),
    headerSearchForm: document.getElementById('header-search-form'),
    headerSearchInput: document.getElementById('header-search-input'),
    closeHeaderSearch: document.getElementById('close-header-search'),

    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
    mobileNavBackdrop: document.getElementById('mobile-nav-backdrop'),
    closeMobileMenu: document.getElementById('close-mobile-menu'),

    heroFeaturedBtn: document.getElementById('hero-featured-btn'),
    bestsellersGrid: document.getElementById('bestsellers-grid'),
    categoriesGrid: document.getElementById('categories-grid'),
    newArrivalsGrid: document.getElementById('new-arrivals-grid'),

    catalogSearch: document.getElementById('catalog-search'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    catalogSort: document.getElementById('catalog-sort'),
    categoryFilters: document.getElementById('category-filters'),
    resultsCount: document.getElementById('results-count'),
    catalogSkeleton: document.getElementById('catalog-skeleton'),
    catalogGrid: document.getElementById('catalog-grid'),
    emptySearchState: document.getElementById('empty-search-state'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),

    wishlistCount: document.getElementById('wishlist-count'),
    wishlistSummaryPill: document.getElementById('wishlist-summary-pill'),
    clearWishlistBtn: document.getElementById('clear-wishlist-btn'),
    wishlistGrid: document.getElementById('wishlist-grid'),
    emptyWishlistState: document.getElementById('empty-wishlist-state'),

    cartCount: document.getElementById('cart-count'),
    headerCartBtn: document.getElementById('header-cart-btn'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    closeCartBtn: document.getElementById('close-cart-btn'),
    cartItemsLabel: document.getElementById('cart-items-label'),
    cartShippingBar: document.getElementById('cart-shipping-bar'),
    cartShippingText: document.getElementById('cart-shipping-text'),
    shippingProgressFill: document.getElementById('shipping-progress-fill'),
    cartItemsList: document.getElementById('cart-items-list'),
    emptyCartState: document.getElementById('empty-cart-state'),
    emptyCartExploreBtn: document.getElementById('empty-cart-explore-btn'),
    cartDrawerFooter: document.getElementById('cart-drawer-footer'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartShipping: document.getElementById('cart-shipping'),
    cartTotal: document.getElementById('cart-total'),
    proceedCheckoutBtn: document.getElementById('proceed-checkout-btn'),
    clearCartBtn: document.getElementById('clear-cart-btn'),

    bookModal: document.getElementById('book-modal'),
    closeBookModal: document.getElementById('close-book-modal'),
    modalBookContent: document.getElementById('modal-book-content'),

    checkoutModal: document.getElementById('checkout-modal'),
    closeCheckoutModal: document.getElementById('close-checkout-modal'),
    checkoutFormView: document.getElementById('checkout-form-view'),
    checkoutForm: document.getElementById('checkout-form'),
    checkoutName: document.getElementById('checkout-name'),
    checkoutEmail: document.getElementById('checkout-email'),
    checkoutPhone: document.getElementById('checkout-phone'),
    checkoutAddress: document.getElementById('checkout-address'),
    checkoutSummaryList: document.getElementById('checkout-summary-list'),
    checkoutSubtotal: document.getElementById('checkout-subtotal'),
    checkoutShipping: document.getElementById('checkout-shipping'),
    checkoutTotal: document.getElementById('checkout-total'),
    checkoutSuccessView: document.getElementById('checkout-success-view'),
    confirmedOrderId: document.getElementById('confirmed-order-id'),
    confirmationDetails: document.getElementById('confirmation-details'),
    continueShoppingBtn: document.getElementById('continue-shopping-btn'),

    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    newsletterError: document.getElementById('newsletter-error'),
    newsletterFeedback: document.getElementById('newsletter-feedback'),

    toastContainer: document.getElementById('toast-container'),
    backToTop: document.getElementById('back-to-top'),
    footerYear: document.getElementById('footer-year')
  };

  /* ------------------------------------------------------------------------
     Safe DOM & Formatting Utilities
     ------------------------------------------------------------------------ */
  function formatPrice(value) {
    return `$${Number(value).toFixed(2)}`;
  }

  function createEl(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val === undefined || val === null) continue;
      if (key === 'className') {
        node.className = val;
      } else if (key === 'textContent') {
        node.textContent = val;
      } else if (key === 'dataset') {
        for (const [dKey, dVal] of Object.entries(val)) {
          node.dataset[dKey] = dVal;
        }
      } else if (key.startsWith('on') && typeof val === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else {
        node.setAttribute(key, String(val));
      }
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined) continue;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  function createSvg(type, size = 18) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('aria-hidden', 'true');

    const addPath = (d, extra = {}) => {
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('stroke-linejoin', 'round');
      for (const [k, v] of Object.entries(extra)) p.setAttribute(k, v);
      svg.appendChild(p);
    };

    const addCircle = (cx, cy, r) => {
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', String(cx));
      c.setAttribute('cy', String(cy));
      c.setAttribute('r', String(r));
      svg.appendChild(c);
    };

    switch (type) {
      case 'heart':
        addPath(
          'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
        );
        break;
      case 'star':
        addPath(
          'M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z'
        );
        break;
      case 'code':
        addPath('M16 18l6-6-6-6M8 6l-6 6 6 6');
        break;
      case 'cpu':
        addPath('M9 2v2m6-2v2M9 20v2m6-2v2M2 9h2m-2 6h2m16-6h2m-2 6h2M6 6h12v12H6z');
        break;
      case 'feather':
        addPath('M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5zM16 8L2 22M17.5 15H9');
        break;
      case 'briefcase':
        addPath('M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M2 7h20v13H2z');
        break;
      case 'compass':
        addCircle(12, 12, 10);
        addPath('M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z');
        break;
      case 'key':
        addCircle(7.5, 15.5, 4.5);
        addPath('M21 2l-9.6 9.6M15.5 7.5l3 3L22 7l-3-3');
        break;
      case 'atom':
        addCircle(12, 12, 2);
        addPath(
          'M12 2c3.5 0 6 4.5 6 10s-2.5 10-6 10-6-4.5-6-10 2.5-10 6-10zM2.5 7c2.2-2.8 7.5-1.6 11.9 2.7 4.4 4.3 6.2 9.6 4 12.4-2.2 2.8-7.5 1.6-11.9-2.7C2.1 15.1.3 9.8 2.5 7z'
        );
        break;
      case 'cart':
        addPath('M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18');
        break;
      case 'eye':
        addPath('M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z');
        addCircle(12, 12, 3);
        break;
      default:
        break;
    }

    return svg;
  }

  function showToast(message) {
    const toast = createEl('div', { className: 'toast', role: 'status' }, [
      createEl('span', { className: 'toast-dot', 'aria-hidden': 'true' }),
      createEl('span', { textContent: message })
    ]);
    els.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      window.setTimeout(() => toast.remove(), 200);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Theme Handling
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    els.themeToggle.setAttribute('aria-pressed', String(isDark));
    els.themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
    storage.set(STORAGE_KEYS.THEME, theme);
  }

  /* ------------------------------------------------------------------------
     Book Card Component
     ------------------------------------------------------------------------ */
  function isWishlisted(bookId) {
    return state.wishlist.includes(bookId);
  }

  function getDiscountPercent(book) {
    if (!book.originalPrice || book.originalPrice <= book.price) return 0;
    return Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);
  }

  function createBookCard(book) {
    const wishlisted = isWishlisted(book.id);
    const discountPct = getDiscountPercent(book);

    const card = createEl('article', {
      className: 'book-card',
      dataset: { bookId: book.id }
    });

    const coverWrap = createEl('div', { className: 'book-cover-wrap' });

    if (book.isBestseller) {
      coverWrap.appendChild(
        createEl('span', { className: 'book-badge', textContent: 'Bestseller' })
      );
    } else if (book.isNew) {
      coverWrap.appendChild(
        createEl('span', { className: 'book-badge book-badge-new', textContent: 'New Arrival' })
      );
    }

    const wishlistBtn = createEl(
      'button',
      {
        type: 'button',
        className: `wishlist-toggle-btn${wishlisted ? ' is-active' : ''}`,
        'aria-label': wishlisted
          ? `Remove ${book.title} from wishlist`
          : `Add ${book.title} to wishlist`,
        'aria-pressed': String(wishlisted),
        dataset: { wishlistBtn: book.id },
        onClick: () => toggleWishlist(book.id)
      },
      createSvg('heart', 17)
    );
    coverWrap.appendChild(wishlistBtn);

    const coverBtn = createEl(
      'button',
      {
        type: 'button',
        className: 'book-cover-btn',
        'aria-label': `View details for ${book.title}`,
        onClick: () => openBookModal(book.id)
      },
      createEl('img', {
        src: book.cover,
        alt: `${book.title} by ${book.author} book cover`,
        className: 'book-cover-img',
        loading: 'lazy',
        width: 300,
        height: 420
      })
    );
    coverWrap.appendChild(coverBtn);
    card.appendChild(coverWrap);

    const body = createEl('div', { className: 'book-card-body' });

    const metaTop = createEl('div', { className: 'book-meta-top' }, [
      createEl('span', { className: 'book-category-tag', textContent: book.category }),
      createEl('span', { className: 'book-rating', 'aria-label': `Rated ${book.rating} out of 5` }, [
        createSvg('star', 13),
        createEl('span', { textContent: book.rating.toFixed(1) })
      ])
    ]);

    const titleEl = createEl(
      'h3',
      { className: 'book-title' },
      createEl('button', {
        type: 'button',
        className: 'book-title-btn',
        textContent: book.title,
        onClick: () => openBookModal(book.id)
      })
    );

    const authorEl = createEl('p', {
      className: 'book-author',
      textContent: `by ${book.author}`
    });

    const descEl = createEl('p', {
      className: 'book-desc-clamp',
      textContent: book.description
    });

    const priceRow = createEl('div', { className: 'book-price-row' }, [
      createEl('span', { className: 'price-current', textContent: formatPrice(book.price) }),
      book.originalPrice > book.price
        ? createEl('span', {
            className: 'price-original',
            textContent: formatPrice(book.originalPrice)
          })
        : null,
      discountPct > 0
        ? createEl('span', { className: 'price-save', textContent: `Save ${discountPct}%` })
        : null
    ]);

    const actions = createEl('div', { className: 'book-card-actions' }, [
      createEl(
        'button',
        {
          type: 'button',
          className: 'btn btn-primary btn-sm',
          onClick: () => addToCart(book.id)
        },
        [createSvg('cart', 15), createEl('span', { textContent: 'Add to Cart' })]
      ),
      createEl(
        'button',
        {
          type: 'button',
          className: 'btn btn-outline btn-sm',
          'aria-label': `View details for ${book.title}`,
          onClick: () => openBookModal(book.id)
        },
        'Details'
      )
    ]);

    body.append(metaTop, titleEl, authorEl, descEl, priceRow, actions);
    card.appendChild(body);
    return card;
  }

  function renderBookGrid(container, books) {
    container.replaceChildren(...books.map(createBookCard));
  }

  /* ------------------------------------------------------------------------
     Homepage Sections: Bestsellers, New Arrivals, Categories
     ------------------------------------------------------------------------ */
  function renderFeaturedSections() {
    const bestsellers = BOOKS.filter((b) => b.isBestseller).slice(0, 4);
    const newArrivals = BOOKS.filter((b) => b.isNew).slice(0, 4);
    renderBookGrid(els.bestsellersGrid, bestsellers);
    renderBookGrid(els.newArrivalsGrid, newArrivals);
  }

  function renderCategoriesSection() {
    const cards = CATEGORIES.map((cat) => {
      const count = BOOKS.filter((b) => b.category === cat.name).length;
      return createEl(
        'button',
        {
          type: 'button',
          className: 'category-card reveal is-visible',
          onClick: () => selectCategoryAndScroll(cat.name)
        },
        [
          createEl('span', { className: 'category-icon', 'aria-hidden': 'true' }, createSvg(cat.icon, 20)),
          createEl('span', { className: 'category-name', textContent: cat.name }),
          createEl('span', {
            className: 'category-count',
            textContent: `${count} ${count === 1 ? 'Edition' : 'Editions'}`
          })
        ]
      );
    });
    els.categoriesGrid.replaceChildren(...cards);
  }

  function renderCategoryFilterPills() {
    const allCount = BOOKS.length;
    const items = [{ name: 'All', count: allCount }].concat(
      CATEGORIES.map((cat) => ({
        name: cat.name,
        count: BOOKS.filter((b) => b.category === cat.name).length
      }))
    );

    const pills = items.map((item) => {
      const isActive = state.selectedCategory === item.name;
      return createEl('button', {
        type: 'button',
        className: `filter-pill${isActive ? ' is-active' : ''}`,
        'aria-pressed': String(isActive),
        textContent: `${item.name} (${item.count})`,
        onClick: () => {
          state.selectedCategory = item.name;
          renderCategoryFilterPills();
          renderCatalogWithTransition();
        }
      });
    });

    els.categoryFilters.replaceChildren(...pills);
  }

  /* ------------------------------------------------------------------------
     Catalog Filtering & Sorting
     ------------------------------------------------------------------------ */
  function getFilteredAndSortedBooks() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = BOOKS.filter((book) => {
      const matchesCategory =
        state.selectedCategory === 'All' || book.category === state.selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
      );
    });

    const sorted = filtered.slice();
    switch (state.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
        break;
      case 'newest':
        sorted.sort(
          (a, b) =>
            Number(b.isNew) - Number(a.isNew) ||
            b.publishedYear - a.publishedYear ||
            b.rating - a.rating
        );
        break;
      case 'popular':
      default:
        sorted.sort(
          (a, b) =>
            Number(b.isBestseller) - Number(a.isBestseller) ||
            b.reviewsCount - a.reviewsCount
        );
        break;
    }

    return sorted;
  }

  function renderCatalogImmediate() {
    const books = getFilteredAndSortedBooks();
    els.resultsCount.textContent = `Showing ${books.length} of ${BOOKS.length} ${
      BOOKS.length === 1 ? 'book' : 'books'
    }`;

    if (books.length === 0) {
      els.catalogGrid.replaceChildren();
      els.catalogGrid.hidden = true;
      els.emptySearchState.hidden = false;
    } else {
      els.emptySearchState.hidden = true;
      els.catalogGrid.hidden = false;
      renderBookGrid(els.catalogGrid, books);
    }
  }

  function renderCatalogWithTransition() {
    if (state.filterTimerId) {
      window.clearTimeout(state.filterTimerId);
    }
    els.catalogGrid.hidden = true;
    els.emptySearchState.hidden = true;
    els.catalogSkeleton.hidden = false;

    state.filterTimerId = window.setTimeout(() => {
      els.catalogSkeleton.hidden = true;
      renderCatalogImmediate();
      state.filterTimerId = null;
    }, 140);
  }

  function selectCategoryAndScroll(categoryName) {
    state.selectedCategory = categoryName;
    renderCategoryFilterPills();
    renderCatalogImmediate();
    document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
  }

  function resetCatalogFilters() {
    state.selectedCategory = 'All';
    state.searchQuery = '';
    state.sortBy = 'popular';
    els.catalogSearch.value = '';
    els.headerSearchInput.value = '';
    els.clearSearchBtn.hidden = true;
    els.catalogSort.value = 'popular';
    renderCategoryFilterPills();
    renderCatalogImmediate();
  }

  /* ------------------------------------------------------------------------
     Wishlist Management & LocalStorage
     ------------------------------------------------------------------------ */
  function syncWishlistButtonsUI() {
    const buttons = document.querySelectorAll('[data-wishlist-btn]');
    buttons.forEach((btn) => {
      const id = btn.dataset.wishlistBtn;
      const book = BOOK_MAP.get(id);
      const active = isWishlisted(id);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      if (book) {
        btn.setAttribute(
          'aria-label',
          active ? `Remove ${book.title} from wishlist` : `Add ${book.title} to wishlist`
        );
      }
    });

    if (state.activeModalBookId) {
      const modalWishBtn = document.getElementById('modal-wishlist-btn');
      if (modalWishBtn) {
        const active = isWishlisted(state.activeModalBookId);
        modalWishBtn.classList.toggle('is-active', active);
        modalWishBtn.setAttribute('aria-pressed', String(active));
        const label = modalWishBtn.querySelector('span');
        if (label) {
          label.textContent = active ? 'Saved in Wishlist' : 'Add to Wishlist';
        }
      }
    }
  }

  function renderWishlistSection() {
    const count = state.wishlist.length;
    els.wishlistCount.textContent = String(count);
    els.wishlistSummaryPill.textContent = `${count} ${count === 1 ? 'book' : 'books'} saved`;
    els.clearWishlistBtn.hidden = count === 0;

    if (count === 0) {
      els.wishlistGrid.replaceChildren();
      els.wishlistGrid.hidden = true;
      els.emptyWishlistState.hidden = false;
    } else {
      const books = state.wishlist.map((id) => BOOK_MAP.get(id)).filter(Boolean);
      els.emptyWishlistState.hidden = true;
      els.wishlistGrid.hidden = false;
      renderBookGrid(els.wishlistGrid, books);
    }
  }

  function toggleWishlist(bookId) {
    const book = BOOK_MAP.get(bookId);
    if (!book) return;

    const index = state.wishlist.indexOf(bookId);
    if (index === -1) {
      state.wishlist.push(bookId);
      showToast(`Saved "${book.title}" to your wishlist.`);
    } else {
      state.wishlist.splice(index, 1);
      showToast(`Removed "${book.title}" from your wishlist.`);
    }

    storage.set(STORAGE_KEYS.WISHLIST, state.wishlist);
    renderWishlistSection();
    syncWishlistButtonsUI();
  }

  function clearWishlist() {
    if (state.wishlist.length === 0) return;
    state.wishlist = [];
    storage.set(STORAGE_KEYS.WISHLIST, state.wishlist);
    renderWishlistSection();
    syncWishlistButtonsUI();
    showToast('Wishlist cleared.');
  }

  /* ------------------------------------------------------------------------
     Shopping Cart Management & LocalStorage
     ------------------------------------------------------------------------ */
  function getCartMetrics() {
    let totalItems = 0;
    let subtotal = 0;

    for (const item of state.cart) {
      const book = BOOK_MAP.get(item.bookId);
      if (!book) continue;
      totalItems += item.quantity;
      subtotal += book.price * item.quantity;
    }

    const shipping =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = subtotal + shipping;

    return { totalItems, subtotal, shipping, total };
  }

  function renderCartUI() {
    const { totalItems, subtotal, shipping, total } = getCartMetrics();

    els.cartCount.textContent = String(totalItems);
    els.cartItemsLabel.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;

    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    els.shippingProgressFill.style.width = `${progressPct}%`;

    if (subtotal === 0) {
      els.cartShippingText.textContent = `Complimentary archival shipping on orders over ${formatPrice(
        FREE_SHIPPING_THRESHOLD
      )}.`;
    } else if (remaining > 0) {
      els.cartShippingText.textContent = `Add ${formatPrice(
        remaining
      )} more for complimentary archival shipping.`;
    } else {
      els.cartShippingText.textContent = 'Complimentary archival shipping unlocked.';
    }

    if (state.cart.length === 0) {
      els.cartItemsList.replaceChildren();
      els.cartItemsList.hidden = true;
      els.emptyCartState.hidden = false;
      els.cartDrawerFooter.hidden = true;
    } else {
      els.emptyCartState.hidden = true;
      els.cartItemsList.hidden = false;
      els.cartDrawerFooter.hidden = false;

      const nodes = state.cart
        .map((item) => {
          const book = BOOK_MAP.get(item.bookId);
          if (!book) return null;

          return createEl('div', { className: 'cart-item' }, [
            createEl('img', {
              src: book.cover,
              alt: `${book.title} cover`,
              className: 'cart-item-img',
              width: 64,
              height: 90
            }),
            createEl('div', { className: 'cart-item-info' }, [
              createEl('div', { className: 'cart-item-top' }, [
                createEl('span', { className: 'cart-item-title', textContent: book.title }),
                createEl(
                  'button',
                  {
                    type: 'button',
                    className: 'cart-remove-btn',
                    'aria-label': `Remove ${book.title} from cart`,
                    onClick: () => removeFromCart(book.id)
                  },
                  'Remove'
                )
              ]),
              createEl('span', { className: 'cart-item-author', textContent: book.author }),
              createEl('div', { className: 'cart-item-bottom' }, [
                createEl('div', { className: 'qty-control' }, [
                  createEl(
                    'button',
                    {
                      type: 'button',
                      className: 'qty-btn',
                      'aria-label': `Decrease quantity of ${book.title}`,
                      onClick: () => updateCartQuantity(book.id, -1)
                    },
                    '−'
                  ),
                  createEl('span', {
                    className: 'qty-value',
                    'aria-label': 'Quantity',
                    textContent: String(item.quantity)
                  }),
                  createEl(
                    'button',
                    {
                      type: 'button',
                      className: 'qty-btn',
                      'aria-label': `Increase quantity of ${book.title}`,
                      onClick: () => updateCartQuantity(book.id, 1)
                    },
                    '+'
                  )
                ]),
                createEl('span', {
                  className: 'cart-item-subtotal',
                  textContent: formatPrice(book.price * item.quantity)
                })
              ])
            ])
          ]);
        })
        .filter(Boolean);

      els.cartItemsList.replaceChildren(...nodes);
    }

    els.cartSubtotal.textContent = formatPrice(subtotal);
    els.cartShipping.textContent =
      subtotal === 0 ? '$0.00' : shipping === 0 ? 'Complimentary' : formatPrice(shipping);
    els.cartTotal.textContent = formatPrice(total);
  }

  function persistAndRenderCart() {
    storage.set(STORAGE_KEYS.CART, state.cart);
    renderCartUI();
  }

  function addToCart(bookId) {
    const book = BOOK_MAP.get(bookId);
    if (!book) return;

    const existing = state.cart.find((item) => item.bookId === bookId);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({ bookId, quantity: 1 });
    }

    persistAndRenderCart();
    showToast(`Added "${book.title}" to your reading bag.`);
  }

  function updateCartQuantity(bookId, delta) {
    const idx = state.cart.findIndex((item) => item.bookId === bookId);
    if (idx === -1) return;

    const book = BOOK_MAP.get(bookId);
    const nextQty = state.cart[idx].quantity + delta;
    if (nextQty <= 0) {
      state.cart.splice(idx, 1);
      if (book) showToast(`Removed "${book.title}" from your bag.`);
    } else {
      state.cart[idx].quantity = nextQty;
    }
    persistAndRenderCart();
  }

  function removeFromCart(bookId) {
    const idx = state.cart.findIndex((item) => item.bookId === bookId);
    if (idx === -1) return;
    const book = BOOK_MAP.get(bookId);
    state.cart.splice(idx, 1);
    persistAndRenderCart();
    if (book) showToast(`Removed "${book.title}" from your bag.`);
  }

  function clearCart() {
    if (state.cart.length === 0) return;
    state.cart = [];
    persistAndRenderCart();
    showToast('Shopping bag cleared.');
  }

  /* ------------------------------------------------------------------------
     Overlays: Book Details Modal, Cart Drawer, Mobile Nav, Demo Checkout
     ------------------------------------------------------------------------ */
  function lockBodyScroll(lock) {
    document.body.style.overflow = lock ? 'hidden' : '';
  }

  function openCartDrawer() {
    state.lastFocusedElement = document.activeElement;
    closeMobileMenu();
    els.cartBackdrop.hidden = false;
    els.cartDrawer.hidden = false;
    lockBodyScroll(true);
    els.closeCartBtn.focus();
  }

  function closeCartDrawer() {
    if (els.cartDrawer.hidden) return;
    els.cartBackdrop.hidden = true;
    els.cartDrawer.hidden = true;
    lockBodyScroll(false);
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function openMobileMenu() {
    state.lastFocusedElement = document.activeElement;
    els.mobileNavBackdrop.hidden = false;
    els.mobileNavDrawer.hidden = false;
    els.mobileMenuBtn.setAttribute('aria-expanded', 'true');
    lockBodyScroll(true);
    els.closeMobileMenu.focus();
  }

  function closeMobileMenu() {
    if (els.mobileNavDrawer.hidden) return;
    els.mobileNavBackdrop.hidden = true;
    els.mobileNavDrawer.hidden = true;
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    lockBodyScroll(false);
  }

  function openBookModal(bookId) {
    const book = BOOK_MAP.get(bookId);
    if (!book) return;

    state.activeModalBookId = bookId;
    state.lastFocusedElement = document.activeElement;
    const wishlisted = isWishlisted(book.id);
    const discountPct = getDiscountPercent(book);
    const fullStars = Math.round(book.rating);
    const starText = '★'.repeat(fullStars) + '☆'.repeat(Math.max(0, 5 - fullStars));

    const coverFrame = createEl(
      'div',
      { className: 'modal-cover-frame' },
      createEl('img', {
        src: book.cover,
        alt: `${book.title} hardcover cover`,
        width: 300,
        height: 420
      })
    );

    const meta = createEl('div', { className: 'modal-book-meta' }, [
      createEl('span', { className: 'book-category-tag', textContent: book.category }),
      createEl('h2', {
        className: 'modal-book-title',
        id: 'modal-book-title',
        textContent: book.title
      }),
      createEl('p', { className: 'modal-book-author', textContent: `By ${book.author}` }),
      createEl('div', { className: 'modal-rating-row' }, [
        createEl('span', { className: 'modal-stars', 'aria-hidden': 'true', textContent: starText }),
        createEl('strong', { textContent: book.rating.toFixed(1) }),
        createEl('span', {
          className: 'results-counter',
          textContent: `(${book.reviewsCount} reader reviews)`
        })
      ]),
      createEl('p', { className: 'modal-book-description', textContent: book.description }),
      createEl('div', { className: 'modal-specs' }, [
        createEl('div', {}, [
          createEl('span', { textContent: 'Published' }),
          createEl('strong', { textContent: String(book.publishedYear) })
        ]),
        createEl('div', {}, [
          createEl('span', { textContent: 'Length' }),
          createEl('strong', { textContent: `${book.pages} pages` })
        ]),
        createEl('div', {}, [
          createEl('span', { textContent: 'ISBN' }),
          createEl('strong', { textContent: book.isbn })
        ])
      ]),
      createEl('div', { className: 'modal-price-row' }, [
        createEl('span', { className: 'price-current', textContent: formatPrice(book.price) }),
        book.originalPrice > book.price
          ? createEl('span', {
              className: 'price-original',
              textContent: formatPrice(book.originalPrice)
            })
          : null,
        discountPct > 0
          ? createEl('span', { className: 'price-save', textContent: `Save ${discountPct}%` })
          : null
      ]),
      createEl('div', { className: 'modal-actions' }, [
        createEl(
          'button',
          {
            type: 'button',
            className: 'btn btn-primary btn-lg',
            onClick: () => addToCart(book.id)
          },
          [createSvg('cart', 18), createEl('span', { textContent: 'Add to Cart' })]
        ),
        createEl(
          'button',
          {
            type: 'button',
            id: 'modal-wishlist-btn',
            className: `btn btn-outline btn-lg${wishlisted ? ' is-active' : ''}`,
            'aria-pressed': String(wishlisted),
            onClick: () => toggleWishlist(book.id)
          },
          [
            createSvg('heart', 18),
            createEl('span', {
              textContent: wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'
            })
          ]
        )
      ])
    ]);

    els.modalBookContent.replaceChildren(coverFrame, meta);
    els.bookModal.hidden = false;
    lockBodyScroll(true);
    els.closeBookModal.focus();
  }

  function closeBookModal() {
    if (els.bookModal.hidden) return;
    els.bookModal.hidden = true;
    state.activeModalBookId = null;
    lockBodyScroll(false);
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Demo Checkout Modal & Validation
     ------------------------------------------------------------------------ */
  function renderCheckoutSummary() {
    const { subtotal, shipping, total } = getCartMetrics();

    const summaryNodes = state.cart
      .map((item) => {
        const book = BOOK_MAP.get(item.bookId);
        if (!book) return null;
        return createEl('li', { className: 'checkout-summary-item' }, [
          createEl('span', { textContent: `${book.title} × ${item.quantity}` }),
          createEl('strong', { textContent: formatPrice(book.price * item.quantity) })
        ]);
      })
      .filter(Boolean);

    els.checkoutSummaryList.replaceChildren(...summaryNodes);
    els.checkoutSubtotal.textContent = formatPrice(subtotal);
    els.checkoutShipping.textContent = shipping === 0 ? 'Complimentary' : formatPrice(shipping);
    els.checkoutTotal.textContent = formatPrice(total);
  }

  function clearCheckoutErrors() {
    const fields = ['name', 'email', 'phone', 'address'];
    for (const field of fields) {
      const input = els[`checkout${field.charAt(0).toUpperCase() + field.slice(1)}`];
      const err = document.getElementById(`error-checkout-${field}`);
      if (input && input.parentElement) {
        input.parentElement.classList.remove('has-error');
      }
      if (err) err.textContent = '';
    }
  }

  function setFieldError(fieldKey, inputEl, message) {
    if (inputEl.parentElement) inputEl.parentElement.classList.add('has-error');
    const errEl = document.getElementById(`error-checkout-${fieldKey}`);
    if (errEl) errEl.textContent = message;
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast('Add at least one book to your bag before checking out.');
      return;
    }
    closeCartDrawer();
    state.lastFocusedElement = document.activeElement;
    clearCheckoutErrors();
    els.checkoutFormView.hidden = false;
    els.checkoutSuccessView.hidden = true;
    renderCheckoutSummary();
    els.checkoutModal.hidden = false;
    lockBodyScroll(true);
    els.checkoutName.focus();
  }

  function closeCheckoutModal() {
    if (els.checkoutModal.hidden) return;
    els.checkoutModal.hidden = true;
    lockBodyScroll(false);
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    clearCheckoutErrors();

    const name = els.checkoutName.value.trim();
    const email = els.checkoutEmail.value.trim();
    const phone = els.checkoutPhone.value.trim();
    const address = els.checkoutAddress.value.trim();

    let firstInvalid = null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitCount = phone.replace(/\D/g, '').length;

    if (name.length < 2) {
      setFieldError('name', els.checkoutName, 'Please enter your full name.');
      firstInvalid = firstInvalid || els.checkoutName;
    }
    if (!emailRegex.test(email)) {
      setFieldError('email', els.checkoutEmail, 'Please enter a valid email address.');
      firstInvalid = firstInvalid || els.checkoutEmail;
    }
    if (digitCount < 7) {
      setFieldError('phone', els.checkoutPhone, 'Please enter a valid phone number.');
      firstInvalid = firstInvalid || els.checkoutPhone;
    }
    if (address.length < 8) {
      setFieldError('address', els.checkoutAddress, 'Please provide a complete delivery address.');
      firstInvalid = firstInvalid || els.checkoutAddress;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const { totalItems, total } = getCartMetrics();
    const orderNumber = `#BN-${Math.floor(100000 + Math.random() * 900000)}`;

    els.confirmedOrderId.textContent = orderNumber;
    els.confirmationDetails.replaceChildren(
      createEl('p', {}, [
        createEl('span', { textContent: 'Recipient' }),
        createEl('strong', { textContent: name })
      ]),
      createEl('p', {}, [
        createEl('span', { textContent: 'Email' }),
        createEl('strong', { textContent: email })
      ]),
      createEl('p', {}, [
        createEl('span', { textContent: 'Phone' }),
        createEl('strong', { textContent: phone })
      ]),
      createEl('p', {}, [
        createEl('span', { textContent: 'Delivery Address' }),
        createEl('strong', { textContent: address })
      ]),
      createEl('p', {}, [
        createEl('span', { textContent: 'Books Ordered' }),
        createEl('strong', { textContent: `${totalItems} ${totalItems === 1 ? 'edition' : 'editions'}` })
      ]),
      createEl('p', {}, [
        createEl('span', { textContent: 'Total Amount (Demo)' }),
        createEl('strong', { textContent: formatPrice(total) })
      ])
    );

    state.cart = [];
    persistAndRenderCart();
    els.checkoutForm.reset();
    els.checkoutFormView.hidden = true;
    els.checkoutSuccessView.hidden = false;
    showToast(`Demo order ${orderNumber} confirmed.`);
  }

  /* ------------------------------------------------------------------------
     Newsletter Validation
     ------------------------------------------------------------------------ */
  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = els.newsletterEmail.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    els.newsletterError.hidden = true;
    els.newsletterFeedback.hidden = true;

    if (!emailRegex.test(email)) {
      els.newsletterError.textContent = 'Please enter a valid email address to subscribe.';
      els.newsletterError.hidden = false;
      els.newsletterEmail.focus();
      return;
    }

    els.newsletterFeedback.textContent = `Welcome to The Sunday Dispatch! Confirmation sent to ${email} (demo).`;
    els.newsletterFeedback.hidden = false;
    els.newsletterForm.reset();
    showToast('Subscribed to BookNest editorial notes.');
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal, Active Navigation & Header Search
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function handleScrollEffects() {
    const y = window.scrollY;
    els.siteHeader.classList.toggle('is-scrolled', y > 16);
    els.backToTop.hidden = y < 420;

    const sections = [
      { id: 'home', link: 'a.nav-link[href="#home"]' },
      { id: 'explore', link: 'a.nav-link[href="#explore"]' },
      { id: 'categories', link: 'a.nav-link[href="#categories"]' },
      { id: 'about', link: 'a.nav-link[href="#about"]' }
    ];

    let activeSelector = 'a.nav-link[href="#home"]';
    for (const sec of sections) {
      const el = document.getElementById(sec.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom >= 160) {
        activeSelector = sec.link;
      }
    }

    document.querySelectorAll('.nav-link').forEach((a) => a.classList.remove('active'));
    const activeLink = document.querySelector(activeSelector);
    if (activeLink) activeLink.classList.add('active');
  }

  function toggleHeaderSearch(forceState) {
    const shouldOpen =
      typeof forceState === 'boolean' ? forceState : els.headerSearchPanel.hidden;
    els.headerSearchPanel.hidden = !shouldOpen;
    els.headerSearchBtn.setAttribute('aria-expanded', String(shouldOpen));
    if (shouldOpen) {
      els.headerSearchInput.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Event Binding & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    if (els.dismissAnnouncementBtn) {
      els.dismissAnnouncementBtn.addEventListener('click', () => {
        els.announcementBar.hidden = true;
        storage.set(STORAGE_KEYS.ANNOUNCEMENT, true);
      });
    }

    els.themeToggle.addEventListener('click', () => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(`${next === 'dark' ? 'Dark' : 'Light'} mode enabled.`);
    });

    els.headerSearchBtn.addEventListener('click', () => toggleHeaderSearch());
    els.closeHeaderSearch.addEventListener('click', () => toggleHeaderSearch(false));

    els.headerSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = els.headerSearchInput.value;
      els.catalogSearch.value = state.searchQuery;
      els.clearSearchBtn.hidden = state.searchQuery.trim() === '';
      renderCatalogImmediate();
      toggleHeaderSearch(false);
      document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
    });

    els.catalogSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      els.headerSearchInput.value = state.searchQuery;
      els.clearSearchBtn.hidden = state.searchQuery.trim() === '';
      renderCatalogImmediate();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.catalogSearch.value = '';
      els.headerSearchInput.value = '';
      els.clearSearchBtn.hidden = true;
      renderCatalogImmediate();
      els.catalogSearch.focus();
    });

    els.catalogSort.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalogWithTransition();
    });

    els.resetFiltersBtn.addEventListener('click', resetCatalogFilters);

    document.querySelectorAll('[data-sort-jump]').forEach((link) => {
      link.addEventListener('click', () => {
        state.sortBy = link.dataset.sortJump;
        els.catalogSort.value = state.sortBy;
        state.selectedCategory = 'All';
        renderCategoryFilterPills();
        renderCatalogImmediate();
      });
    });

    document.querySelectorAll('[data-footer-category]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        selectCategoryAndScroll(link.dataset.footerCategory);
      });
    });

    if (els.heroFeaturedBtn) {
      els.heroFeaturedBtn.addEventListener('click', () => openBookModal('book-07'));
    }

    els.clearWishlistBtn.addEventListener('click', clearWishlist);

    els.headerCartBtn.addEventListener('click', openCartDrawer);
    els.closeCartBtn.addEventListener('click', closeCartDrawer);
    els.cartBackdrop.addEventListener('click', closeCartDrawer);
    els.emptyCartExploreBtn.addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
    });
    els.clearCartBtn.addEventListener('click', clearCart);
    els.proceedCheckoutBtn.addEventListener('click', openCheckoutModal);

    els.mobileMenuBtn.addEventListener('click', openMobileMenu);
    els.closeMobileMenu.addEventListener('click', closeMobileMenu);
    els.mobileNavBackdrop.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    els.closeBookModal.addEventListener('click', closeBookModal);
    els.bookModal.addEventListener('click', (e) => {
      if (e.target === els.bookModal) closeBookModal();
    });

    els.closeCheckoutModal.addEventListener('click', closeCheckoutModal);
    els.checkoutModal.addEventListener('click', (e) => {
      if (e.target === els.checkoutModal) closeCheckoutModal();
    });
    els.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    els.continueShoppingBtn.addEventListener('click', () => {
      closeCheckoutModal();
      document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
    });

    els.newsletterForm.addEventListener('submit', handleNewsletterSubmit);

    els.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', handleScrollEffects, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!els.checkoutModal.hidden) closeCheckoutModal();
        else if (!els.bookModal.hidden) closeBookModal();
        else if (!els.cartDrawer.hidden) closeCartDrawer();
        else if (!els.mobileNavDrawer.hidden) closeMobileMenu();
        else if (!els.headerSearchPanel.hidden) toggleHeaderSearch(false);
      }
    });
  }

  function init() {
    if (els.footerYear) {
      els.footerYear.textContent = String(new Date().getFullYear());
    }

    if (storage.get(STORAGE_KEYS.ANNOUNCEMENT, false) && els.announcementBar) {
      els.announcementBar.hidden = true;
    }

    applyTheme(state.theme);
    renderFeaturedSections();
    renderCategoriesSection();
    renderCategoryFilterPills();
    renderCatalogImmediate();
    renderWishlistSection();
    renderCartUI();
    bindEvents();
    initScrollReveal();
    handleScrollEffects();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
