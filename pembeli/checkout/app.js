// ── DATA ORDER (dari keranjang sebelumnya) ──
const orderItems = [
    {
        id: 1,
        nama: 'Salmon Poke Bowl',
        note: 'Ekstra Mayo, Tanpa Bawang',
        harga: 45000,
        qty: 1,
        img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80'
    },
    {
        id: 2,
        nama: 'Es Teh Jeruk Segar',
        note: 'Kurang Gula',
        harga: 12000,
        qty: 2,
        img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&q=80'
    }
];

const BIAYA_LAYANAN = 2000;

// ── GENERATE TRANSACTION ID ──
function generateTrxId() {
    const now = new Date();
    const yy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = String(Math.floor(Math.random() * 9999)).padStart(4, '0');
    return `CC-${yy}${mm}${dd}-${rand}`;
}

// ── FORMAT RUPIAH ──
function formatRupiah(n) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

// ── RENDER ORDER ITEMS ──
function renderOrderItems() {
    const container = document.getElementById('order-items');
    container.innerHTML = orderItems.map(item => `
    <div class="order-item">
      <img
        class="order-item-img"
        src="${item.img}"
        alt="${item.nama}"
        onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&q=80'"
      />
      <div class="order-item-info">
        <div class="order-item-name">${item.nama}</div>
        <div class="order-item-note">${item.note}</div>
        <span class="order-item-qty">x${item.qty}</span>
      </div>
      <div class="order-item-price">${formatRupiah(item.harga * item.qty)}</div>
    </div>
  `).join('');

    // Hitung totals
    const subtotal = orderItems.reduce((s, i) => s + i.harga * i.qty, 0);
    const grandTotal = subtotal + BIAYA_LAYANAN;

    document.getElementById('subtotal').textContent = formatRupiah(subtotal);
    document.getElementById('biaya-layanan').textContent = formatRupiah(BIAYA_LAYANAN);
    document.getElementById('grand-total').textContent = formatRupiah(grandTotal);
}

// ── QR CODE (SVG generatif — pola QRIS-like) ──
function generateQR() {
    const SIZE = 200;
    const CELLS = 25;
    const CELL = SIZE / CELLS;

    // Seed dari trx ID supaya konsisten
    const seed = document.getElementById('trx-value').textContent
        .split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

    let rng = seed;
    function rand() {
        rng = (rng * 1664525 + 1013904223) & 0xffffffff;
        return (rng >>> 0) / 0xffffffff;
    }

    // Finder patterns (pojok kiri atas, kanan atas, kiri bawah)
    const finders = new Set();
    const finderCoords = [
        [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0],
        [0, 1], [6, 1], [0, 2], [2, 2], [3, 2], [4, 2], [6, 2],
        [0, 3], [2, 3], [4, 3], [6, 3], [0, 4], [2, 4], [3, 4], [4, 4], [6, 4],
        [0, 5], [6, 5], [0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6]
    ];

    // top-left
    finderCoords.forEach(([x, y]) => finders.add(`${x},${y}`));
    // top-right
    finderCoords.forEach(([x, y]) => finders.add(`${CELLS - 7 + x},${y}`));
    // bottom-left
    finderCoords.forEach(([x, y]) => finders.add(`${x},${CELLS - 7 + y}`));

    let rects = '';
    for (let row = 0; row < CELLS; row++) {
        for (let col = 0; col < CELLS; col++) {
            const isFinder = finders.has(`${col},${row}`);
            let filled;
            if (isFinder) {
                // reproduce finder pattern color
                const lc = col % 7, lr = row % 7;
                if (col < 7 && row < 7) {
                    filled = finderCoords.some(([x, y]) => x === col && y === row);
                } else if (col >= CELLS - 7 && row < 7) {
                    filled = finderCoords.some(([x, y]) => x === col - (CELLS - 7) && y === row);
                } else {
                    filled = finderCoords.some(([x, y]) => x === col && y === row - (CELLS - 7));
                }
            } else {
                filled = rand() > 0.5;
            }
            if (filled) {
                const x = col * CELL;
                const y = row * CELL;
                rects += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${CELL.toFixed(1)}" height="${CELL.toFixed(1)}" fill="white"/>`;
            }
        }
    }

    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" class="qr-svg">
      <rect width="${SIZE}" height="${SIZE}" fill="#0D0D0D"/>
      ${rects}
    </svg>
  `;
    document.getElementById('qr-container').innerHTML = svg;
}

// ── COUNTDOWN TIMER ──
let timerSeconds = 15 * 60; // 15 menit
let timerInterval;

function startTimer() {
    const display = document.getElementById('timer-display');
    timerInterval = setInterval(() => {
        timerSeconds--;
        if (timerSeconds <= 0) {
            clearInterval(timerInterval);
            display.textContent = '00:00';
            showToast('warning', 'QR Kadaluarsa', 'Kode QR telah habis masa berlakunya.');
            document.getElementById('qr-container').innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;height:100%;color:#666;font-size:13px;text-align:center;padding:16px;">
          <div>QR Kadaluarsa<br><small>Muat ulang halaman</small></div>
        </div>
      `;
            return;
        }
        const m = Math.floor(timerSeconds / 60);
        const s = timerSeconds % 60;
        display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

        // Warn at 2 min
        if (timerSeconds === 120) {
            showToast('warning', 'Segera Bayar', 'QR akan kadaluarsa dalam 2 menit.');
        }
    }, 1000);
}

// ── UNDUH QR ──
function unduhQR() {
    showToast('success', 'Mengunduh...', 'Kode QR sedang diunduh ke perangkat Anda.');
}

// ── BAGIKAN ──
function bagikanQR() {
    if (navigator.share) {
        navigator.share({ title: 'CampusCanteen QRIS', text: 'Bayar pesanan saya via QRIS' })
            .catch(() => { });
    } else {
        navigator.clipboard.writeText(document.getElementById('trx-value').textContent)
            .then(() => showToast('success', 'Disalin!', 'ID transaksi disalin ke clipboard.'));
    }
}

// ── TOAST ──
function showToast(type, title, msg, duration = 4000) {
    const area = document.getElementById('toast-area');
    const icons = { success: '✓', info: 'ℹ', warning: '⚠', error: '✕' };

    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `
    <span style="font-size:15px">${icons[type]}</span>
    <div>
      <strong style="display:block;font-size:13px">${title}</strong>
      <span style="color:#6B6B6B;font-size:12px">${msg}</span>
    </div>
  `;
    area.appendChild(el);
    setTimeout(() => {
        el.classList.add('out');
        el.addEventListener('animationend', () => el.remove());
    }, duration);
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
    // Set transaction ID
    document.getElementById('trx-value').textContent = generateTrxId();

    renderOrderItems();
    generateQR();
    startTimer();
});