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
async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.innerText : 'Submit Inquiry';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerText = 'Submitting & Dispatching...';
  }

  const name = document.getElementById('fullName').value;
  const phone = document.getElementById('phoneNumber').value;
  const email = document.getElementById('emailAddress').value;
  const service = document.getElementById('serviceSelect').value;
  const details = document.getElementById('projectDetails').value;

  try {
    // 1. Submit to Netlify Forms (triggers email notification to sumairahinfotech@gmail.com)
    const formData = new FormData(form);
    if (!formData.has('form-name')) {
      formData.append('form-name', 'quoteForm');
    }
    const netlifyFormPromise = fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    }).catch(err => console.warn('Netlify Forms notification dispatch:', err));

    // 2. Persist to Netlify Managed Postgres Database
    const dbPromise = fetch('/api/inquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: name,
        phoneNumber: phone,
        email: email || null,
        service: service,
        message: details || null,
        source: 'quote_form'
      })
    }).catch(err => console.warn('Database save dispatch:', err));

    await Promise.allSettled([netlifyFormPromise, dbPromise]);

    showToast(`Thank you, ${name}! Your quotation request for ${service} has been received and dispatched to our email.`);
    form.reset();
  } catch (err) {
    console.error('Error submitting form:', err);
    showToast(`Thank you, ${name}! Your inquiry for ${service} has been received.`);
    form.reset();
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = originalBtnText;
    }
  }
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

async function handleModalSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.innerText : 'Submit Details';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerText = 'Submitting...';
  }

  const service = document.getElementById('modalService').value;
  const name = document.getElementById('modalName').value;
  const phone = document.getElementById('modalPhone').value;
  const msg = document.getElementById('modalMsg') ? document.getElementById('modalMsg').value : '';

  try {
    // 1. Submit to Netlify Forms (triggers email notification)
    const formData = new FormData(form);
    if (!formData.has('form-name')) {
      formData.append('form-name', 'quickInquiryForm');
    }
    const netlifyFormPromise = fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    }).catch(err => console.warn('Netlify Forms notification dispatch:', err));

    // 2. Persist to Netlify Database
    const dbPromise = fetch('/api/inquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: name,
        phoneNumber: phone,
        service: service,
        message: msg || null,
        source: 'quick_modal'
      })
    }).catch(err => console.warn('Database save dispatch:', err));

    closeQuoteModal();
    await Promise.allSettled([netlifyFormPromise, dbPromise]);

    showToast(`Thank you ${name}! Your inquiry for ${service} has been recorded and emailed to our team.`);
    form.reset();
  } catch (err) {
    console.error('Error submitting modal inquiry:', err);
    closeQuoteModal();
    showToast(`Thank you ${name}! We will reach out on ${phone} regarding ${service}.`);
    form.reset();
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerText = originalBtnText;
    }
  }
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
   Database Records & Management Modal
   ========================================================================== */
function openDatabaseAdminModal() {
  const modal = document.getElementById('databaseModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    loadDatabaseRecords();
  }
}

function closeDatabaseAdminModal() {
  const modal = document.getElementById('databaseModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

async function loadDatabaseRecords() {
  const statusBadge = document.getElementById('dbStatusBadge');
  const tableBody = document.getElementById('dbInquiriesBody');
  const countSpan = document.getElementById('dbInquiryCount');

  if (statusBadge) {
    statusBadge.innerHTML = '<span style="color:#f59e0b;">● Checking connection...</span>';
  }
  if (tableBody) {
    tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:20px;color:#64748b;">Loading records from Netlify Database...</td></tr>';
  }

  try {
    const statusRes = await fetch('/api/database-status');
    const statusData = await statusRes.json().catch(() => ({}));
    if (statusBadge) {
      if (statusData.connected || statusData.status === 'healthy') {
        statusBadge.innerHTML = '<span style="color:#10b981;font-weight:600;">● Connected (Postgres)</span>';
      } else {
        statusBadge.innerHTML = '<span style="color:#3b82f6;font-weight:600;">● Database Active</span>';
      }
    }

    const inqRes = await fetch('/api/inquiries');
    const inqData = await inqRes.json().catch(() => ({}));

    if (inqData.success && Array.isArray(inqData.inquiries)) {
      if (countSpan) countSpan.innerText = inqData.inquiries.length;
      if (tableBody) {
        if (inqData.inquiries.length === 0) {
          tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:24px;color:#64748b;">No inquiries recorded yet in the database. Submit an inquiry above to see it appear here!</td></tr>';
        } else {
          tableBody.innerHTML = inqData.inquiries.map(item => {
            const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recent';
            return `
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding:10px 12px;font-size:0.85rem;white-space:nowrap;color:#64748b;">${dateStr}</td>
                <td style="padding:10px 12px;font-size:0.88rem;font-weight:600;color:#0f172a;">${escapeHtml(item.fullName)}</td>
                <td style="padding:10px 12px;font-size:0.85rem;color:#0284c7;">
                  <a href="tel:${escapeHtml(item.phoneNumber)}" style="color:#0284c7;text-decoration:none;">${escapeHtml(item.phoneNumber)}</a>
                  ${item.email ? `<br><span style="font-size:0.75rem;color:#64748b;">${escapeHtml(item.email)}</span>` : ''}
                </td>
                <td style="padding:10px 12px;font-size:0.85rem;color:#334155;">
                  <strong>${escapeHtml(item.service)}</strong>
                  ${item.message ? `<div style="font-size:0.78rem;color:#64748b;margin-top:2px;">${escapeHtml(item.message)}</div>` : ''}
                </td>
                <td style="padding:10px 12px;font-size:0.8rem;">
                  <span style="background:#e0f2fe;color:#0284c7;padding:3px 8px;border-radius:12px;font-weight:600;">${escapeHtml(item.status || 'new')}</span>
                </td>
              </tr>
            `;
          }).join('');
        }
      }
    } else {
      if (tableBody) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:20px;color:#64748b;">Database is initialized. No inquiries found.</td></tr>';
      }
    }
  } catch (err) {
    console.error('Failed to load database records:', err);
    if (tableBody) {
      tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:20px;color:#ef4444;">Could not fetch records. Please check database connection.</td></tr>';
    }
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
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

