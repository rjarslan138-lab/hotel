/**
 * SiamEstates — Property Renderer
 * Dynamically populates property-details.html based on the 'id' URL parameter.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get Property ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');

    if (!propertyId) {
        window.location.href = 'index.html'; // Redirect if no ID
        return;
    }

    // 2. Find Property in Data (PROPERTIES is defined in properties.js)
    const property = PROPERTIES.find(p => p.id == propertyId);

    if (!property) {
        document.body.innerHTML = '<div class="container" style="padding: 100px 0; text-align: center;"><h1>Property Not Found</h1><a href="index.html" class="btn btn-primary">Return Home</a></div>';
        return;
    }

    // 3. Update Page Title
    document.title = `${property.title} — SiamEstates`;

    // 4. Update Gallery
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid && property.images && property.images.length >= 3) {
        galleryGrid.innerHTML = `
            <div class="gallery-item gallery-main">
                <img src="${property.images[0]}" alt="${property.title}" loading="lazy">
            </div>
            <div class="gallery-item gallery-side">
                <img src="${property.images[1]}" alt="${property.title} interior" loading="lazy">
            </div>
            <div class="gallery-item gallery-side">
                <img src="${property.images[2]}" alt="${property.title} view" loading="lazy">
            </div>
        `;
    }

    // 5. Update Header Info
    const badgeContainer = document.querySelector('.prop-badges');
    if (badgeContainer) {
        badgeContainer.innerHTML = `
            <span class="badge badge-primary">${property.type === 'buy' ? 'For Sale' : 'For Rent'}</span>
            ${property.badge ? `<span class="badge badge-accent">${property.badge}</span>` : ''}
        `;
    }

    const titleEl = document.querySelector('.prop-title');
    if (titleEl) titleEl.textContent = property.title;

    const locationEl = document.querySelector('.prop-location');
    if (locationEl) {
        locationEl.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
            </svg>
            ${property.location}
        `;
    }

    const priceEl = document.querySelector('.prop-price');
    if (priceEl) priceEl.textContent = property.price;

    // 6. Update Meta Info (Beds, Baths, Area)
    const metaValues = document.querySelectorAll('.prop-meta-value');
    if (metaValues.length >= 3) {
        metaValues[0].textContent = property.beds;
        metaValues[1].textContent = property.baths;
        metaValues[2].textContent = property.area;
    }

    // 7. Update Description
    const descEl = document.querySelector('.prop-desc');
    if (descEl && property.description) {
        descEl.innerHTML = property.description.map(p => `<p>${p}</p>`).join('');
    }

    // 8. Update Amenities
    const amenitiesGrid = document.querySelector('.amenities-grid');
    if (amenitiesGrid && property.amenities) {
        amenitiesGrid.innerHTML = property.amenities.map(amenity => `
            <div class="amenity-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                ${amenity}
            </div>
        `).join('');
    }

    // 9. Update Agent Info
    const agentAvatar = document.querySelector('.agent-avatar');
    if (agentAvatar) agentAvatar.textContent = property.agent.initials;

    const agentName = document.querySelector('.agent-info h4');
    if (agentName) agentName.textContent = property.agent.name;

    const agentListed = document.querySelector('.agent-info p');
    if (agentListed) agentListed.textContent = `Listed ${property.agent.listed}`;
});
