/* /public/js/forms.js */
document.addEventListener("DOMContentLoaded", () => {
    const handleFormSubmit = async (event) => {
        event.preventDefault();
        const form = event.target;
        const btn = form.querySelector('button[type="submit"]');
        if (!btn) return;
        const originalText = btn.innerText;
        btn.innerText = "Processing..."; btn.disabled = true; btn.style.opacity = "0.7"; btn.style.cursor = "wait";
        try {
            await new Promise(r => setTimeout(r, 1500));
            btn.innerText = "Sent Successfully ✓"; btn.style.background = "#10b981"; btn.style.color = "#fff";
            setTimeout(() => {
                form.reset(); btn.innerText = originalText; btn.disabled = false; btn.style.background = ""; btn.style.color = ""; btn.style.opacity = ""; btn.style.cursor = "";
                if(form.closest('.modal-overlay')) window.closeModal();
            }, 2000);
        } catch (error) {
            console.error(error); btn.innerText = "Error. Try Again."; btn.style.background = "#ef4444";
            setTimeout(() => { btn.innerText = originalText; btn.disabled = false; btn.style.background = ""; }, 3000);
        }
    };
    document.querySelectorAll('form').forEach(form => form.addEventListener('submit', handleFormSubmit));
});