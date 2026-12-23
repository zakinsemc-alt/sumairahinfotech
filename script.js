/* ==========================================================================
   Sumairah Infotech - Interactive Client-side Script
   Innovate • Develop • Grow
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileNav();
    });
  }

  if (navMenu) {
    // Close menu when clicking any nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });
  }

  // Close nav on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
    }
  });

  // Sticky Navbar shadow on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 6px 25px rgba(0, 0, 0, 0.12)';
    } else {
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
    }

    // Back to top button visibility
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  });

  // Back to top click
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active link highlighter on scroll
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Setup Catalog Filter & Search
  setupCatalogFilter();

  // Setup Clients Directory Filter & Search
  setupClientsFilter();
});

/* ==========================================================================
   Product & Service Catalog Filter & Search Logic
   ========================================================================== */
let activeCategory = 'all';
let searchQuery = '';

function setupCatalogFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('serviceSearch');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      applyCatalogFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      applyCatalogFilters();
    });
  }
}

function filterByFooter(category) {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    if (btn.getAttribute('data-category') === category) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  activeCategory = category;
  applyCatalogFilters();
}

function applyCatalogFilters() {
  const cards = document.querySelectorAll('.service-card');
  const counter = document.getElementById('catalogCounter');
  let visibleCount = 0;

  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    const cardKeywords = card.getAttribute('data-keywords') || '';
    const title = card.querySelector('.service-title').textContent.toLowerCase();
    const desc = card.querySelector('.service-desc').textContent.toLowerCase();

    const matchesCategory = (activeCategory === 'all' || cardCategory === activeCategory);
    const matchesSearch = searchQuery === '' || 
                          title.includes(searchQuery) || 
                          cardKeywords.includes(searchQuery) || 
                          desc.includes(searchQuery);

    if (matchesCategory && matchesSearch) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  if (counter) {
    counter.textContent = `Showing ${visibleCount} of ${cards.length} Services`;
  }
}

/* ==========================================================================
   Modal Dialog Logic
   ========================================================================== */
/* ==========================================================================
   Mobile Navigation Controls
   ========================================================================== */
function toggleMobileNav() {
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const mobileToggle = document.getElementById('mobileToggle');
  if (!navMenu) return;

  const isActive = navMenu.classList.toggle('active');
  if (navBackdrop) navBackdrop.classList.toggle('active', isActive);
  if (mobileToggle) mobileToggle.classList.toggle('active', isActive);
  document.body.classList.toggle('nav-open', isActive);
}

function closeMobileNav() {
  const navMenu = document.getElementById('navMenu');
  const navBackdrop = document.getElementById('navBackdrop');
  const mobileToggle = document.getElementById('mobileToggle');

  if (navMenu) navMenu.classList.remove('active');
  if (navBackdrop) navBackdrop.classList.remove('active');
  if (mobileToggle) mobileToggle.classList.remove('active');
  document.body.classList.remove('nav-open');
}

/* ==========================================================================
   Toast Notification System
   ========================================================================== */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  if (toast && toastMessage) {
    toastMessage.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }
}

/* ==========================================================================
   Clients Directory Filter & Real-Time Search Logic
   ========================================================================== */
let activeClientSector = 'all';
let clientSearchQuery = '';

function setupClientsFilter() {
  const clientTabBtns = document.querySelectorAll('.client-tab-btn');
  const clientSearchInput = document.getElementById('clientSearch');
  const clearSearchBtn = document.getElementById('clearClientSearch');

  clientTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      clientTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeClientSector = btn.getAttribute('data-sector');
      applyClientFilters();
    });
  });

  if (clientSearchInput) {
    clientSearchInput.addEventListener('input', (e) => {
      clientSearchQuery = e.target.value.toLowerCase().trim();
      applyClientFilters();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (clientSearchInput) {
        clientSearchInput.value = '';
      }
      clientSearchQuery = '';
      activeClientSector = 'all';
      clientTabBtns.forEach(b => {
        if (b.getAttribute('data-sector') === 'all') {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });
      applyClientFilters();
    });
  }

  // Ensure initial client state and count are accurate on load
  applyClientFilters();

  // Setup Clients Window Scroll Up / Down Buttons
  setupClientsScrollControls();

  // Setup Sample Reviews Filter & Scroll Controls
  setupReviewsControls();
}

function setupReviewsControls() {
  const grid = document.getElementById('reviewsGrid');
  const tabs = document.querySelectorAll('.reviews-tab-btn');
  const scrollUpBtn = document.getElementById('reviewsScrollUp');
  const scrollDownBtn = document.getElementById('reviewsScrollDown');
  if (!grid) return;

  const updateButtons = () => {
    if (!scrollUpBtn || !scrollDownBtn) return;
    scrollUpBtn.disabled = grid.scrollTop <= 2;
    scrollDownBtn.disabled = grid.scrollTop + grid.clientHeight >= grid.scrollHeight - 2;
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-review-filter');
      grid.querySelectorAll('.sample-review-card').forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-review-cat') === filter;
        card.style.display = match ? 'flex' : 'none';
      });
      grid.scrollTop = 0;
      updateButtons();
    });
  });

  if (scrollUpBtn) {
    scrollUpBtn.addEventListener('click', () => grid.scrollBy({ top: -260, behavior: 'smooth' }));
  }
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => grid.scrollBy({ top: 260, behavior: 'smooth' }));
  }

  grid.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);
  updateButtons();
}

function setupClientsScrollControls() {
  const grid = document.getElementById('clientsGrid');
  const scrollUpBtn = document.getElementById('clientsScrollUp');
  const scrollDownBtn = document.getElementById('clientsScrollDown');
  if (!grid || !scrollUpBtn || !scrollDownBtn) return;

  const updateScrollButtonStates = () => {
    const atTop = grid.scrollTop <= 2;
    const atBottom = grid.scrollTop + grid.clientHeight >= grid.scrollHeight - 2;
    scrollUpBtn.disabled = atTop;
    scrollDownBtn.disabled = atBottom;
  };

  scrollUpBtn.addEventListener('click', () => {
    grid.scrollBy({ top: -280, behavior: 'smooth' });
  });

  scrollDownBtn.addEventListener('click', () => {
    grid.scrollBy({ top: 280, behavior: 'smooth' });
  });

  grid.addEventListener('scroll', updateScrollButtonStates);
  window.addEventListener('resize', updateScrollButtonStates);
  updateScrollButtonStates();
}

function applyClientFilters() {
  const cards = document.querySelectorAll('.client-card');
  const counter = document.getElementById('clientResultsCount');
  const emptyMsg = document.getElementById('noClientsMessage');
  let visibleCount = 0;

  cards.forEach(card => {
    const cardSector = card.getAttribute('data-sector');
    const name = (card.getAttribute('data-name') || '').toLowerCase();
    const sectorText = (card.querySelector('.client-sector-tag')?.textContent || '').toLowerCase();

    const matchesSector = (activeClientSector === 'all' || cardSector === activeClientSector);
    const matchesSearch = clientSearchQuery === '' || 
                          name.includes(clientSearchQuery) || 
                          sectorText.includes(clientSearchQuery);

    if (matchesSector && matchesSearch) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  if (counter) {
    counter.textContent = visibleCount;
  }

  if (emptyMsg) {
    emptyMsg.style.display = (visibleCount === 0) ? 'block' : 'none';
  }

  const grid = document.getElementById('clientsGrid');
  if (grid) {
    grid.scrollTop = 0;
    grid.dispatchEvent(new Event('scroll'));
  }
}

