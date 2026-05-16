/* /public/js/emi-calculator.js */
class EMICalculator {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if(!this.container) return;
        this.render(); this.bindEvents();
    }
    render() {
        this.container.innerHTML = `
            <div class="glass-card" style="margin-top: 2rem; border-color: var(--ray-gold);">
                <h3 class="text-gold" style="margin-bottom: 1.5rem;">Mortgage Estimator</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                    <div><label style="font-size: 0.75rem; opacity: 0.7; text-transform: uppercase;">Loan Amount (₹)</label><input type="number" id="emi-amount" class="glass-input" value="5000000"></div>
                    <div><label style="font-size: 0.75rem; opacity: 0.7; text-transform: uppercase;">Interest Rate (%)</label><input type="number" id="emi-rate" class="glass-input" value="8.5" step="0.1"></div>
                </div>
                <div style="margin-bottom: 1.5rem;"><label style="font-size: 0.75rem; opacity: 0.7; text-transform: uppercase;">Tenure (<span id="emi-tenure-val">20</span> Years)</label><input type="range" id="emi-tenure" class="glass-input" min="1" max="30" value="20" style="padding: 0; height: 5px;"></div>
                <div style="background: rgba(212, 175, 55, 0.1); padding: 1.5rem; border-radius: 12px; text-align: center;"><span style="display: block; font-size: 0.8rem; opacity: 0.8; text-transform: uppercase;">Monthly EMI</span><span id="emi-result" style="display: block; font-size: 2rem; color: var(--ray-gold); font-weight: 700; font-family: var(--font-display);">₹ 43,391</span></div>
                <button class="trigger-query" data-modal-target="query-modal" style="width: 100%; margin-top: 1rem; background: transparent; border: 1px solid var(--ray-gold); color: var(--ray-gold); padding: 0.8rem; border-radius: 50px; cursor: pointer; font-weight: 700; transition: all 0.3s;">Check Eligibility</button>
            </div>
        `;
    }
    bindEvents() {
        const calculate = () => {
            const P = parseFloat(document.getElementById('emi-amount').value);
            const r = parseFloat(document.getElementById('emi-rate').value) / 12 / 100;
            const n = parseFloat(document.getElementById('emi-tenure').value) * 12;
            if(P && r && n) {
                const emi = P * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
                document.getElementById('emi-result').innerText = `₹ ${Math.round(emi).toLocaleString('en-IN')}`;
            }
            document.getElementById('emi-tenure-val').innerText = document.getElementById('emi-tenure').value;
        };
        this.container.addEventListener('input', calculate);
    }
}
document.addEventListener("DOMContentLoaded", () => { new EMICalculator('emi-calculator-root'); });