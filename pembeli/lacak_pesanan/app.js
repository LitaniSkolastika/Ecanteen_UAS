/* =============================================
   CampusCanteen – Lacak Pesanan
   app.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ── 1. COUNTDOWN TIMER ── */
    const countdownEl = document.getElementById('countdown');
    let totalSeconds = 5 * 60; // 5 menit

    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        if (m > 0) return `${m} MENIT ${s > 0 ? s + ' DETIK ' : ''}LAGI`;
        return `${s} DETIK LAGI`;
    }

    function tickCountdown() {
        if (totalSeconds <= 0) {
            countdownEl.textContent = 'SIAP DIAMBIL!';
            return;
        }
        countdownEl.textContent = formatTime(totalSeconds);
        totalSeconds--;
    }

    tickCountdown();
    setInterval(tickCountdown, 1000);


    /* ── 2. QR MODAL ── */
    const btnQR = document.getElementById('btnQR');
    const qrModal = document.getElementById('qrModal');
    const closeModal = document.getElementById('closeModal');

    btnQR.addEventListener('click', () => {
        qrModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    function closeQRModal() {
        qrModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeModal.addEventListener('click', closeQRModal);

    // Close when clicking outside modal box
    qrModal.addEventListener('click', (e) => {
        if (e.target === qrModal) closeQRModal();
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeQRModal();
    });


    /* ── 3. STEP PROGRESS ANIMATION ── */
    const stepCircles = document.querySelectorAll('.step-circle');
    stepCircles.forEach((circle, i) => {
        setTimeout(() => {
            circle.style.transition = 'all 0.4s ease';
            circle.style.opacity = '1';
        }, i * 200);
    });


    /* ── 4. PULSE ANIMATION on active step ── */
    const activeCircle = document.querySelector('.step-circle.active');
    if (activeCircle) {
        let growing = true;
        setInterval(() => {
            if (growing) {
                activeCircle.style.boxShadow = '0 0 0 8px rgba(249,115,22,0.15)';
            } else {
                activeCircle.style.boxShadow = '0 0 0 4px rgba(249,115,22,0.20)';
            }
            growing = !growing;
        }, 900);
    }

});