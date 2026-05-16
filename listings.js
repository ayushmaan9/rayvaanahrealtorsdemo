/* /public/js/listings.js */
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.bento-grid');
    const filterForm = document.getElementById('filter-form');
    
    const mockData = [
        { id: 1, title: "Corner Residential Plot", location: "Gomti Nagar Extension", type: "Plot", price: "₹ 1.35 Cr", details: "2152 Sq. Ft. • East Facing", image: "assets/images/1.jpg", tag: "New Arrival", locked: false },
        { id: 2, title: "Retail Showroom Space", location: "Shaheed Path", type: "Commercial", price: "₹ 2.80 Cr", details: "1500 Sq. Ft. • Main Road", image: "assets/images/2.jpg", tag: "High ROI", locked: true },
        { id: 3, title: "Luxury 4BHK Villa", location: "Mahanagar", type: "Villa", price: "₹ 4.50 Cr", details: "3200 Sq. Ft. • Fully Furnished", image: "assets/images/3.jpg", tag: "Premium", locked: false },
        { id: 4, title: "Golf Facing Plot", location: "Sushant Golf City", type: "Plot", price: "₹ 3.10 Cr", details: "5000 Sq. Ft. • Sector J", image: "assets/images/4.jpg", tag: "Exclusive", locked: true }
    ];

    async function loadProperties() { renderProperties(mockData); }

    function renderProperties(properties) {
        if(!grid) return;
        grid.innerHTML = ''; 
        properties.forEach((prop, index) => {
            const delayClass = `reveal-delay-${(index % 3) + 1}`;
            const card = document.createElement('div');
            card.className = `bento-card span-6 reveal-up ${delayClass}`;
            
            const actionBtn = prop.locked 
                ? `<button class="trigger-query" data-modal-target="query-modal" style="background: transparent; color: var(--ray-gold); border: 1px solid var(--ray-gold); padding: 0.5rem 1rem; border-radius: 50px; cursor: pointer; display: flex; align-items: center; gap: 5px; font-size: 0.8rem; font-weight: 700;"><svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C9.243 2 7 4.243 7 7v3H6c-1.103 0-2 .897-2 2v8c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-8c0-1.103-.897-2-2-2h-1V7c0-2.757-2.243-5-5-5zm6 10v8H6v-8h12zm-9-2V7c0-1.654 1.346-3 3-3s3 1.346 3 3v3H9z"/></svg> Unlock Price</button>`
                : `<span style="font-size: 0.8rem; opacity: 0.6; display: flex; align-items: center; gap: 5px;">View Details <span>&rarr;</span></span>`;

            card.innerHTML = `
                <div style="height: 250px; background: #222; margin: -2.5rem -2.5rem 1.5rem -2.5rem; position: relative; overflow: hidden;">
                    <img src="${prop.image}" alt="${prop.title}" style="width:100%; height:100%; object-fit:cover; transition: transform 0.5s ease;" onerror="this.style.display='none';this.parentElement.style.background='#1a1a1a'">
                    <div style="position: absolute; top: 1rem; left: 1rem; background: var(--ray-gold); color: black; padding: 0.25rem 0.75rem; font-weight: 700; border-radius: 4px; font-size: 0.7rem; text-transform: uppercase;">${prop.tag}</div>
                </div>
                <span class="text-caps" style="margin-bottom: 0.5rem;">${prop.location}</span>
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${prop.title}</h3>
                <p style="opacity: 0.7; font-size: 0.9rem; margin-bottom: 1.5rem;">${prop.details}</p>
                <div style="margin-top: auto; padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--glass-border);">
                    <span class="text-gold" style="font-size: 1.25rem; font-weight: 700;">${prop.price}</span>
                    ${actionBtn}
                </div>
            `;
            if(prop.locked) {
                const btn = card.querySelector('.trigger-query');
                if(btn) btn.addEventListener('click', (e) => { e.preventDefault(); window.openModal('query-modal'); });
            }
            grid.appendChild(card);
        });
        if(window.triggerReveals) window.triggerReveals(); 
    }
    
    if(filterForm) {
        filterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = filterForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Applying...";
            setTimeout(() => { btn.innerText = originalText; alert("Filter logic simulated."); }, 600);
        });
    }
    loadProperties();
});