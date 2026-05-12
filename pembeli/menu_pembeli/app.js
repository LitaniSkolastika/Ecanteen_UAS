// ── DATA MENU ──
const allMenus = [
    {
        id: 1,
        nama: 'Salad Ayam Bakar',
        desc: 'Ayam panggang dengan campuran sayuran segar dan dressing wijen sangrai.',
        harga: 25000,
        kategori: 'makanan',
        tag: 'hot',
        tagLabel: 'HOT',
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=85'
    },
    {
        id: 2,
        nama: 'Nasi Goreng Spesial',
        desc: 'Nasi goreng bumbu rahasia dengan telur mata sapi dan kerupuk udang.',
        harga: 18000,
        kategori: 'makanan',
        tag: null,
        tagLabel: null,
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=85'
    },
    {
        id: 3,
        nama: 'Sushi Roll Salmon',
        desc: '8 potong sushi dengan salmon segar dan krim keju lembut.',
        harga: 35000,
        kategori: 'makanan',
        tag: null,
        tagLabel: null,
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=85'
    },
    {
        id: 4,
        nama: 'Steak Sapi Lokal',
        desc: 'Daging sapi pilihan dengan saus barbeque dan kentang panggang.',
        harga: 45000,
        kategori: 'makanan',
        tag: 'terlaris',
        tagLabel: 'TERLARIS',
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=85'
    },
    {
        id: 5,
        nama: 'Donat Glaze Madu',
        desc: 'Donat empuk dengan lapisan madu asli dan taburan kacang.',
        harga: 12000,
        kategori: 'makanan',
        tag: null,
        tagLabel: null,
        soldOut: true,
        img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=85'
    },
    {
        id: 6,
        nama: 'Iced Caramel Latte',
        desc: 'Perpaduan espresso, susu segar, dan sirup karamel dengan es batu.',
        harga: 15000,
        kategori: 'minuman',
        tag: null,
        tagLabel: null,
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=85'
    },
    {
        id: 7,
        nama: 'Matcha Smoothie',
        desc: 'Minuman sehat dari matcha premium blend dengan susu oat dan madu.',
        harga: 18000,
        kategori: 'minuman',
        tag: 'new',
        tagLabel: 'NEW',
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1616190785151-9672a749e26f?w=600&q=85'
    },
    {
        id: 8,
        nama: 'Mie Ayam Chashu',
        desc: 'Mie kenyal dengan ayam chashu panggang dan kuah kaldu gurih.',
        harga: 22000,
        kategori: 'makanan',
        tag: null,
        tagLabel: null,
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=85'
    },
    {
        id: 9,
        nama: 'Es Teh Tarik',
        desc: 'Teh tarik tradisional dengan susu kental manis dan es serut lembut.',
        harga: 8000,
        kategori: 'minuman',
        tag: 'terlaris',
        tagLabel: 'TERLARIS',
        soldOut: false,
        img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=85'
    }
];

// ── CART STATE ──
let cart = [];
// Pre-populate cart sesuai desain (Salad Ayam Bakar x1, Nasi Goreng Spesial x2)
cart.push({ ...allMenus[0], qty: 1 });
cart.push({ ...allMenus[1], qty: 2 });

let activeFilter = 'semua';

// ── HELPERS ──
function formatRupiah(n) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.harga * item.qty, 0);
}

function getCartItemCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

// ── FILTER ──
function setFilter(f) {
    activeFilter = f;
    document.querySelectorAll('.filter-tab').forEach(el => el.classList.remove('active'));
    document.getElementById('tab-' + f).classList.add('active');
    renderMenus();
}

// ── RENDER MENUS ──
function renderMenus() {
    const filtered = activeFilter === 'semua'
        ? allMenus
        : allMenus.filter(m => m.kategori === activeFilter);

    const container = document.getElementById('menu-grid');

    container.innerHTML = filtered.map(m => `
    <div class="menu-card ${m.soldOut ? 'sold-out' : ''}">
      <div class="menu-img-wrap">
        <img
          src="${m.img}"
          alt="${m.nama}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80'"
        />
        ${m.tag ? `<span class="menu-tag ${m.tag}">${m.tagLabel}</span>` : ''}
        ${m.soldOut ? `
          <div class="sold-out-overlay">
            <span class="sold-out-label">Habis</span>
          </div>` : ''}
      </div>
      <div class="menu-body">
        <div class="menu-name">${m.nama}</div>
        <div class="menu-desc">${m.desc}</div>
        <div class="menu-footer">
          <span class="menu-price">${formatRupiah(m.harga)}</span>
          ${m.soldOut
            ? `<button class="sold-out-btn" disabled><i class="bi bi-lock"></i></button>`
            : `<button class="add-btn" onclick="addToCart(${m.id})">
                <i class="bi bi-plus"></i>
               </button>`
        }
        </div>
      </div>
    </div>
  `).join('');
}

// ── CART OPERATIONS ──
function addToCart(id) {
    const menu = allMenus.find(m => m.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...menu, qty: 1 });
    }
    renderCart();
    showToast('success', 'Ditambahkan!', `${menu.nama} masuk ke keranjang.`);
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    renderCart();
}

function removeFromCart(id) {
    const item = cart.find(c => c.id === id);
    if (item) showToast('info', 'Dihapus', `${item.nama} dihapus dari keranjang.`);
    cart = cart.filter(c => c.id !== id);
    renderCart();
}

// ── RENDER CART ──
function renderCart() {
    const container = document.getElementById('cart-items');
    const summary = document.getElementById('cart-summary');
    const emptyEl = document.getElementById('cart-empty');
    const countBadge = document.getElementById('cart-count-badge');
    const topBadge = document.getElementById('cart-badge-top');

    const total = getCartTotal();
    const biaya = cart.length > 0 ? 2000 : 0;
    const grandTotal = total + biaya;
    const itemCount = getCartItemCount();

    // Badge update
    countBadge.textContent = itemCount + ' Item';
    if (topBadge) topBadge.textContent = itemCount;

    if (cart.length === 0) {
        container.innerHTML = '';
        emptyEl.style.display = 'flex';
        summary.style.display = 'none';
        return;
    }

    emptyEl.style.display = 'none';
    summary.style.display = 'block';

    container.innerHTML = cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <img class="cart-item-img"
        src="${item.img}"
        alt="${item.nama}"
        onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=80'"
      />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.nama}</div>
        <div class="cart-item-price">${formatRupiah(item.harga)}</div>
        <div class="cart-qty-ctrl">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="delete-btn" onclick="removeFromCart(${item.id})" title="Hapus">
        <i class="bi bi-trash3"></i>
      </button>
    </div>
  `).join('');

    document.getElementById('subtotal').textContent = formatRupiah(total);
    document.getElementById('biaya-layanan').textContent = formatRupiah(biaya);
    document.getElementById('grand-total').textContent = formatRupiah(grandTotal);

    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn.disabled = cart.length === 0;
}

// ── CHECKOUT ──
function checkout() {
    if (cart.length === 0) return;
    showToast('success', 'Pesanan Dikirim!', 'Pesanan Anda sedang diproses.');
    cart = [];
    renderCart();
}

// ── TOAST ──
function showToast(type, title, msg, duration = 3500) {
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
    renderMenus();
    renderCart();
});