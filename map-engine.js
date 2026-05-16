/* /public/js/map-engine.js 
   Leaflet.js integration for Map Search
   Enhanced for Robustness & Dark Luxury Theme
*/

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Safety Check: Exit if map container is missing
    const mapElement = document.getElementById('map');
    if (!mapElement) return;

    // 2. Initialize Map (Lucknow Center)
    // Using a slightly zoomed-out view initially for context
    const map = L.map('map', {
        zoomControl: false, // We'll add a custom zoom control if needed
        scrollWheelZoom: false // Prevent accidental zooming while scrolling page
    }).setView([26.8467, 80.9462], 12);

    // Re-enable scroll zoom on click/focus
    map.on('focus', () => map.scrollWheelZoom.enable());
    map.on('blur', () => map.scrollWheelZoom.disable());

    // 3. Dark Theme Tiles (CartoDB Dark Matter)
    // This style perfectly matches the "Dark Luxury" aesthetic of Rayvaanah
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // 4. Custom Gold Pin Icon
    // Using CSS to create a pulsing gold marker
    const goldIcon = L.divIcon({
        className: 'custom-pin',
        html: `<div style="
            background-color: #D4AF37; 
            width: 14px; height: 14px; 
            border-radius: 50%; 
            border: 2px solid #fff; 
            box-shadow: 0 0 15px rgba(212, 175, 55, 0.8);
            position: relative;
        ">
            <div style="
                position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
                width: 24px; height: 24px; border-radius: 50%;
                border: 1px solid rgba(212, 175, 55, 0.4);
                animation: markerPulse 2s infinite;
            "></div>
        </div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7], // Center the icon
        popupAnchor: [0, -10]
    });

    // Inject CSS for the marker pulse animation
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes markerPulse {
            0% { width: 14px; height: 14px; opacity: 1; }
            100% { width: 34px; height: 34px; opacity: 0; }
        }
    `;
    document.head.appendChild(styleSheet);

    // 5. Data Points (Simulated Real Estate Listings)
    const properties = [
        { lat: 26.8500, lng: 80.9499, title: "Gomti Nagar Ext Plot", price: "₹1.3 Cr", type: "Plot" },
        { lat: 26.8140, lng: 80.9790, title: "Shaheed Path Retail", price: "₹2.8 Cr", type: "Commercial" },
        { lat: 26.8640, lng: 80.9400, title: "Mahanagar Villa", price: "₹4.5 Cr", type: "Villa" },
        { lat: 26.7900, lng: 80.9900, title: "Sushant Golf City", price: "₹3.1 Cr", type: "Plot" },
        { lat: 26.8800, lng: 80.9600, title: "Indira Nagar Floor", price: "₹85 L", type: "Apartment" }
    ];

    // 6. Add Markers to Map with Popups
    properties.forEach(prop => {
        const marker = L.marker([prop.lat, prop.lng], { icon: goldIcon }).addTo(map);
        
        // Custom Styled Popup
        const popupContent = `
            <div style="
                font-family: 'Manrope', sans-serif; 
                color: #333; 
                min-width: 140px;
                text-align: center;
            ">
                <strong style="
                    display:block; 
                    margin-bottom:4px; 
                    font-size: 14px; 
                    font-weight: 700;
                ">${prop.title}</strong>
                <div style="
                    color: #D4AF37; 
                    font-weight: 800; 
                    font-size: 1.1rem;
                    font-family: 'Cormorant Garamond', serif;
                ">${prop.price}</div>
                <div style="
                    font-size: 10px; 
                    text-transform: uppercase; 
                    color: #666; 
                    margin-top: 4px; 
                    letter-spacing: 1px;
                ">${prop.type}</div>
            </div>
        `;
        marker.bindPopup(popupContent);
    });

    // 7. Global FlyTo Function (Exposed for Sidebar Interactions)
    window.flyToLoc = (lat, lng) => {
        map.flyTo([lat, lng], 16, {
            animate: true,
            duration: 1.5,
            easeLinearity: 0.25
        });
        
        // Find marker at this location and open popup
        map.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
                const ll = layer.getLatLng();
                // Simple proximity check to find the correct marker
                if (Math.abs(ll.lat - lat) < 0.0001 && Math.abs(ll.lng - lng) < 0.0001) {
                    setTimeout(() => layer.openPopup(), 1500); // Open after zoom animation
                }
            }
        });
    };
});