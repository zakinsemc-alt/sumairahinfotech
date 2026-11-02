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
      closeQuoteModal();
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

function openQuoteModal(serviceName = 'General IT Consultation') {
  const modal = document.getElementById('quoteModal');
  const modalServiceInput = document.getElementById('modalService');
  const modalTitle = document.getElementById('modalTitle');

  if (modalServiceInput) {
    modalServiceInput.value = serviceName;
  }
  if (modalTitle) {
    modalTitle.textContent = serviceName !== 'General IT Consultation' ? `Inquire: ${serviceName}` : 'Request a Quote';
  }

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuoteModal() {
  const modal = document.getElementById('quoteModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close modal when clicking outside card
window.addEventListener('click', (e) => {
  const modal = document.getElementById('quoteModal');
  if (e.target === modal) {
    closeQuoteModal();
  }
});

// Close modal on Escape key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeQuoteModal();
  }
});

function inquireService(serviceName) {
  openQuoteModal(serviceName);
}

/* ==========================================================================
   Form Submissions & WhatsApp Dispatchers
   ========================================================================== */
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('fullName').value;
  const phone = document.getElementById('phoneNumber').value;
  const email = document.getElementById('emailAddress').value;
  const service = document.getElementById('serviceSelect').value;
  const details = document.getElementById('projectDetails').value;

  showToast(`Thank you, ${name}! Your inquiry for ${service} has been received. Our team will contact you shortly.`);
  document.getElementById('quoteForm').reset();
}

function sendViaWhatsApp() {
  const name = document.getElementById('fullName').value || 'Customer';
  const phone = document.getElementById('phoneNumber').value || 'Not provided';
  const service = document.getElementById('serviceSelect').value || 'IT Services';
  const details = document.getElementById('projectDetails').value || 'None';

  const text = `*New Inquiry via Website - Sumairah Infotech*\n\n` +
               `*Name:* ${encodeURIComponent(name)}\n` +
               `*Phone:* ${encodeURIComponent(phone)}\n` +
               `*Service:* ${encodeURIComponent(service)}\n` +
               `*Requirements:* ${encodeURIComponent(details)}`;

  const waUrl = `https://wa.me/918486162447?text=${text}`;
  window.open(waUrl, '_blank');
  showToast('Opening WhatsApp to send your inquiry...');
}

function handleModalSubmit(e) {
  e.preventDefault();
  const service = document.getElementById('modalService').value;
  const name = document.getElementById('modalName').value;
  const phone = document.getElementById('modalPhone').value;

  closeQuoteModal();
  showToast(`Thank you ${name}! We will reach out on ${phone} regarding ${service}.`);
  document.getElementById('modalForm').reset();
}

function sendModalViaWhatsApp() {
  const service = document.getElementById('modalService').value || 'IT Service';
  const name = document.getElementById('modalName').value || 'Customer';
  const phone = document.getElementById('modalPhone').value || 'Not provided';
  const msg = document.getElementById('modalMsg').value || 'Please share quote and specifications.';

  const text = `*Service Inquiry - Sumairah Infotech*\n\n` +
               `*Service:* ${encodeURIComponent(service)}\n` +
               `*Client Name:* ${encodeURIComponent(name)}\n` +
               `*Contact:* ${encodeURIComponent(phone)}\n` +
               `*Details:* ${encodeURIComponent(msg)}`;

  const waUrl = `https://wa.me/918486162447?text=${text}`;
  window.open(waUrl, '_blank');
  closeQuoteModal();
  showToast('Opening WhatsApp to send your inquiry...');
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
}

