document.addEventListener('DOMContentLoaded', () => {
  const siteHeader = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const setDrawerOpen = (open) => {
    if (!siteHeader || !navToggle || !mobileDrawer) return;
    siteHeader.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (navToggle && siteHeader) {
    navToggle.addEventListener('click', () => {
      const next = !siteHeader.classList.contains('is-open');
      setDrawerOpen(next);
    });
  }

  document.querySelectorAll('.mobile-drawer-link, .mobile-drawer-cta a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawerOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!siteHeader?.classList.contains('is-open')) return;
    const t = e.target;
    if (t instanceof Node && !siteHeader.contains(t)) setDrawerOpen(false);
  });

  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    });
  });

  const searchForm = document.getElementById('searchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const target = document.querySelector(searchForm.getAttribute('action') || '#listings');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setDrawerOpen(false);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setDrawerOpen(false);
      }
    });
  });

  // Dynamic Property Rendering
  const featuredGrid = document.querySelector('#featured .property-grid');
  const recentGrid = document.querySelector('#listings .property-grid');
  const destinationGrid = document.getElementById('propertyGrid');

  /**
   * Generates HTML for a property card.
   * @param {object} property 
   * @returns {string}
   */
  const createPropertyCard = (property) => {
    return `
      <a class="property-card" href="property-details.html?id=${property.id}" data-type="${property.type}">
        <div class="card-img-wrapper">
          <img src="${property.images[0]}" alt="${property.title}" class="card-img" loading="lazy">
          <div class="card-badges">
            <span class="badge badge-primary">${property.type === 'buy' ? 'For sale' : 'For rent'}</span>
            ${property.badge ? `<span class="badge badge-accent">${property.badge}</span>` : ''}
          </div>
        </div>
        <div class="card-content">
          <div class="card-location">
            <svg class="icon-pin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            ${property.location}
          </div>
          <h3 class="card-title">${property.title}</h3>
          <div class="card-price">${property.price}</div>
          <div class="card-features">
            <span class="feature">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
              </svg> ${property.beds}
            </span>
            <span class="feature">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M10 4 8 6M17 19v2M2 12h20M7 19v2M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
              </svg> ${property.baths}
            </span>
            <span class="feature">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3" />
              </svg> ${property.area}
            </span>
          </div>
        </div>
      </a>
    `;
  };

  // 1. Render Featured Properties (Home)
  if (featuredGrid && typeof PROPERTIES !== 'undefined') {
    const featured = PROPERTIES.filter(p => p.badge === 'Featured').slice(0, 3);
    featuredGrid.innerHTML = featured.map(createPropertyCard).join('');
  }

  // 2. Render Recent Listings (Home)
  if (recentGrid && typeof PROPERTIES !== 'undefined') {
    const recent = PROPERTIES.slice(0, 6);
    recentGrid.innerHTML = recent.map(createPropertyCard).join('');
  }

  // 3. Render Listings (Destination & Main Listings Pages)
  if (destinationGrid && typeof PROPERTIES !== 'undefined') {
    const locationInput = document.querySelector('.filter-input');
    const city = locationInput ? locationInput.value : '';
    const subtitle = document.querySelector('.page-subtitle');
    
    let filteredProperties = PROPERTIES;
    
    if (city) {
      filteredProperties = PROPERTIES.filter(p => p.city.toLowerCase() === city.toLowerCase());
      if (subtitle) {
        subtitle.textContent = `${filteredProperties.length} properties available in ${city}`;
      }
    } else {
      if (subtitle) {
        subtitle.textContent = `${PROPERTIES.length} properties available across Thailand`;
      }
    }
    
    if (filteredProperties.length > 0) {
      destinationGrid.innerHTML = filteredProperties.map(createPropertyCard).join('');
    } else {
      destinationGrid.innerHTML = '<p class="no-results">No properties found matching your criteria.</p>';
    }
  }

  // Listing Filtering Logic
  const listingFilters = document.querySelectorAll('input[name="listing_type"]');
  const propertyGrid = document.getElementById('propertyGrid');
  if (listingFilters.length > 0 && (propertyGrid || featuredGrid || recentGrid)) {
    listingFilters.forEach(radio => {
      radio.addEventListener('change', () => {
        const type = radio.value;
        const grids = [propertyGrid, featuredGrid, recentGrid];
        grids.forEach(grid => {
          if (!grid) return;
          const cards = grid.querySelectorAll('.property-card');
          cards.forEach(card => {
            if (type === 'all' || card.dataset.type === type) {
              card.style.display = 'block';
            } else {
              card.style.display = 'none';
            }
          });
        });
      });
    });
  }
});
