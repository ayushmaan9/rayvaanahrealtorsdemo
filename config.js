/* /public/js/config.js
   Centralized Configuration for Rayvaanah V10
   Easily update phone numbers and API endpoints here.
*/

const CONFIG = {
    // API Endpoints
    API_URL: '/api', 
    
    // Contact Information
    CONTACT: {
        PHONE_DISPLAY: '+91 91226 70999',
        PHONE_LINK: 'tel:+919122670999',
        WHATSAPP: 'https://wa.me/919122670999',
        EMAIL: 'hello@rayvaanah.com',
        ADDRESS: 'Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow - 226010'
    },
    
    // Map Default Settings (Lucknow)
    MAP_DEFAULT: {
        LAT: 26.8467,
        LNG: 80.9462,
        ZOOM: 13
    },

    // Popup Timings (ms)
    POPUPS: {
        WELCOME_DELAY: 8000, // 8 seconds
        EXIT_INTENT_ENABLED: true
    }
};

// Expose globally
window.CONFIG = CONFIG;