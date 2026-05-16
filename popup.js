/* =========================================
   POPUP.JS - CONCIERGE LOGIC
   Handles: Auto-open, Triggers, Closing
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    
    const popupBackdrop = document.querySelector('.popup-backdrop');
    const closeBtn = document.querySelector('.popup-close');
    const triggers = document.querySelectorAll('.trigger-popup'); // Any button with this class opens popup

    // --- FUNCTIONS ---
    
    const openPopup = () => {
        if(popupBackdrop) {
            popupBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock scroll
        }
    };

    const closePopup = () => {
        if(popupBackdrop) {
            popupBackdrop.classList.remove('active');
            document.body.style.overflow = ''; // Unlock scroll
            
            // Mark as seen in session storage so it doesn't auto-open again
            sessionStorage.setItem('rayvaanah_popup_seen', 'true');
        }
    };

    // --- TRIGGERS ---

    // 1. Auto-Open (Smart Timer)
    // Opens after 12 seconds ONLY if user hasn't seen it yet this session
    setTimeout(() => {
        const hasSeen = sessionStorage.getItem('rayvaanah_popup_seen');
        if (!hasSeen) {
            openPopup();
        }
    }, 12000);

    // 2. Manual Triggers (Buttons)
    triggers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openPopup();
        });
    });

    // 3. Close Button
    if(closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            closePopup();
        });
    }

    // 4. Close on Backdrop Click (Outside the box)
    if(popupBackdrop) {
        popupBackdrop.addEventListener('click', (e) => {
            if (e.target === popupBackdrop) {
                closePopup();
            }
        });
    }
    
    // 5. Close on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popupBackdrop.classList.contains('active')) {
            closePopup();
        }
    });
});