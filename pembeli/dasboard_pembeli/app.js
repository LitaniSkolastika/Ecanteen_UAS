// ── DATA ──
const tenants = [
  {
    id: 1,
    nama: 'Warung Mak Ijah',
    icon: 'bi-shop',
    rating: 4.8,
    waktu: '15-20 Menit',
    status: 'buka',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80'
  },
  {
    id: 2,
    nama: 'Sate Bang Kumis',
    icon: 'bi-egg-fried',
    rating: 4.9,
    waktu: '10-15 Menit',
    status: 'buka',
    img: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&q=80'
  },
  {
    id: 3,
    nama: 'Fresh Juice Bar',
    icon: 'bi-cup-straw',
    rating: 4.7,
    waktu: '5-10 Menit',
    status: 'tutup',
    img: 'https://images.unsplash.com/photo-1622597467836-f3e3e8f70c4b?w=600&q=80'
  }
];

const menus = [
  {
    id: 1,
    nama: 'Salad Ayam Bakar',
    harga: 25000,
    tag: 'terlaris',
    tagLabel: 'TERLARIS',
    soldOut: false,
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80'
  },
  {
    id: 2,
    nama: 'Nasi Goreng Spesial',
    harga: 18000,
    tag: 'hot',
    tagLabel: 'HOT',
    soldOut: false,
    img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&q=80'
  },
  {
    id: 3,
    nama: 'Fruit Mix Bowl',
    harga: 12000,
    tag: 'available',
    tagLabel: 'AVAILABLE',
    soldOut: false,
    img: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500&q=80'
  },
  {
    id: 4,
    nama: 'Ayam Geprek Sambal',
    harga: 20000,
    tag: 'sold-out-tag',
    tagLabel: 'HABIS',
    soldOut: true,
    img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80'
  }
];

// ── STATE ──
let cartCount = 0;
const wishlist = new Set();

// ── FORMAT RUPIAH ──
function formatRupiah(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

// ── RENDER TENANTS ──
function renderTenants() {
  const container = document.getElementById('tenant-grid');
  container.innerHTML = tenants.map(t => `
    <div class="tenant-card" onclick="showToast('info', '${t.nama}', 'Membuka halaman tenant...')">
      <div class="tenant-img-wrap">
        <img src="${t.img}" alt="${t.nama}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80'" />
        <span class="tenant-status-badge ${t.status}">${t.status.toUpperCase()}</span>
      </div>
      <div class="tenant-info">
        <div class="tenant-icon"><i class="${t.icon}"></i></div>
        <div>
          <div class="tenant-name">${t.nama}</div>
          <div class="tenant-meta">
            <span class="tenant-rating">★ ${t.rating}</span>
            <span>•</span>
            <span>${t.waktu}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ── RENDER MENUS ──
function renderMenus() {
  const container = document.getElementById('menu-grid');
  container.innerHTML = menus.map(m => `
    <div class="menu-card ${m.soldOut ? 'sold-out' : ''}">
      <div class="menu-img-wrap">
        <img src="${m.img}" alt="${m.nama}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80'" />
        <button class="wishlist-btn ${wishlist.has(m.id) ? 'active' : ''}" 
          id="wish-${m.id}"
          onclick="toggleWishlist(event, ${m.id}, '${m.nama}')">
          <i class="bi ${wishlist.has(m.id) ? 'bi-heart-fill' : 'bi-heart'}"></i>
        </button>
        <span class="menu-tag ${m.tag}">${m.tagLabel}</span>
      </div>
      <div class="menu-info">
        <div class="menu-name">${m.nama}</div>
        <div class="menu-footer">
          <span class="menu-price">${formatRupiah(m.harga)}</span>
          ${m.soldOut
            ? `<span class="sold-out-icon"><i class="bi bi-lock"></i></span>`
            : `<button class="add-btn" onclick="addToCart(event, ${m.id}, '${m.nama}')">
                <i class="bi bi-plus"></i>
               </button>`
          }
        </div>
      </div>
    </div>
  `).join('');
}

// ── CART ──
function addToCart(e, id, nama) {
  e.stopPropagation();
  cartCount++;
  updateCartBadge();
  showToast('success', 'Ditambahkan!', `${nama} masuk ke keranjang.`);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  badge.textContent = cartCount;
  badge.style.display = cartCount > 0 ? 'flex' : 'none';
}

// ── WISHLIST ──
function toggleWishlist(e, id, nama) {
  e.stopPropagation();
  const btn = document.getElementById('wish-' + id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.innerHTML = '<i class="bi bi-heart"></i>';
    btn.classList.remove('active');
    showToast('info', 'Dihapus', `${nama} dihapus dari favorit.`);
  } else {
    wishlist.add(id);
    btn.innerHTML = '<i class="bi bi-heart-fill"></i>';
    btn.classList.add('active');
    showToast('success', 'Favorit!', `${nama} ditambahkan ke favorit.`);
  }
}

// ── VIEW CART ──
function viewCart() {
  if (cartCount === 0) {
    showToast('info', 'Keranjang Kosong', 'Tambahkan menu terlebih dahulu.');
  } else {
    showToast('success', 'Keranjang', `${cartCount} item siap dipesan.`);
  }
}

// ── KLAIM PROMO ──
function klaimPromo() {
  showToast('success', 'Promo Diklaim!', 'Diskon 50% berhasil diterapkan ke akun Anda.');
}

// ── TOAST ──
function showToast(type, title, msg, duration = 3500) {
  const area  = document.getElementById('toast-area');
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
  renderTenants();
  renderMenus();
  updateCartBadge();
});