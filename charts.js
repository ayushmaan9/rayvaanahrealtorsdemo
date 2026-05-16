/* /public/js/charts.js */
document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('priceChart');
    if(!ctx) return;
    const gradientGold = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradientGold.addColorStop(0, 'rgba(212, 175, 55, 0.5)'); gradientGold.addColorStop(1, 'rgba(212, 175, 55, 0.0)');
    const gradientGreen = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradientGreen.addColorStop(0, 'rgba(15, 118, 110, 0.5)'); gradientGreen.addColorStop(1, 'rgba(15, 118, 110, 0.0)');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
            datasets: [
                { label: 'Gomti Nagar Ext', data: [3200, 3800, 4500, 5200, 6100, 6800], borderColor: '#D4AF37', backgroundColor: gradientGold, borderWidth: 2, tension: 0.4, fill: true }, 
                { label: 'Shaheed Path', data: [2100, 2400, 3100, 3900, 4800, 5500], borderColor: '#0f766e', backgroundColor: gradientGreen, borderWidth: 2, tension: 0.4, fill: true }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false, backgroundColor: 'rgba(2, 44, 34, 0.9)', titleColor: '#D4AF37', bodyColor: '#fff', borderColor: 'rgba(212, 175, 55, 0.3)', borderWidth: 1 } },
            scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#888', callback: val => '₹' + val } }, x: { grid: { display: false }, ticks: { color: '#888' } } },
            interaction: { mode: 'nearest', axis: 'x', intersect: false }
        }
    });
});