// ── DATA ──
const tenants = [
  { id: 1, iconClass: 'bi bi-shop', nama: 'Bakso Pak Kumis', kategori: 'Makanan Berat', pemilik: 'Bambang Wijaya', bagi: 15, status: 'buka' },
  { id: 2, iconClass: 'bi bi-cup-straw', nama: 'Fresh Juice Corner', kategori: 'Minuman', pemilik: 'Siti Aminah', bagi: 20, status: 'buka' },
  { id: 3, iconClass: 'bi bi-basket3', nama: 'Pizza Mini Sekolah', kategori: 'Snack', pemilik: 'Andi Pratama', bagi: 12, status: 'tutup' },
  { id: 4, iconClass: 'bi bi-shop', nama: 'Nasi Padang Sederhana', kategori: 'Makanan Berat', pemilik: 'Rahmat Hidayat', bagi: 18, status: 'buka' },
  { id: 5, iconClass: 'bi bi-cup-straw', nama: 'Kopi Kita', kategori: 'Minuman', pemilik: 'Dewi Lestari', bagi: 22, status: 'buka' },
  { id: 6, iconClass: 'bi bi-basket3', nama: 'Waffle Manja', kategori: 'Snack', pemilik: 'Faris Abdullah', bagi: 10, status: 'buka' },
  { id: 7, iconClass: 'bi bi-shop', nama: 'Ayam Geprek Juara', kategori: 'Makanan Berat', pemilik: 'Hendra Kusuma', bagi: 17, status: 'tutup' },
  { id: 8, iconClass: 'bi bi-basket3', nama: 'Es Krim Dingin', kategori: 'Snack', pemilik: 'Rina Susanti', bagi: 14, status: 'buka' },
  { id: 9, iconClass: 'bi bi-cup-straw', nama: 'Bubble Tea Hits', kategori: 'Minuman', pemilik: 'Kevin Salim', bagi: 19, status: 'buka' },
  { id: 10, iconClass: 'bi bi-shop', nama: 'Burger Mantul', kategori: 'Makanan Berat', pemilik: 'Agus Wibowo', bagi: 16, status: 'buka' },
  { id: 11, iconClass: 'bi bi-basket3', nama: 'Taco Nusantara', kategori: 'Snack', pemilik: 'Nadia Putri', bagi: 13, status: 'buka' },
  { id: 12, iconClass: 'bi bi-cup-straw', nama: 'Jamu & Herbal', kategori: 'Minuman', pemilik: 'Ibu Soedarti', bagi: 11, status: 'tutup' },
];

// ── STATE ──
let currentPage = 1;
const PER_PAGE = 3;
let filteredData = [...tenants];

const kategoriList = ['Semua Kategori', 'Makanan Berat', 'Minuman', 'Snack'];
const statusList = ['Semua Status', 'Buka', 'Tutup'];
let katIdx = 0;
let stIdx = 0;

// ── RENDER TABLE ──
function renderTable() {
  const start = (currentPage - 1) * PER_PAGE;
  const slice = filteredData.slice(start, start + PER_PAGE);
  const tbody = document.getElementById('table-body');

  tbody.innerHTML = slice.map(t => `
    <tr>
      <td>
        <div class="tenant-cell">
          <div class="tenant-thumb"><i class="${t.iconClass}"></i></div>
          <div>
            <div class="tenant-name">${t.nama}</div>
            <div class="tenant-cat">${t.kategori}</div>
          </div>
        </div>
      </td>
      <td style="color:var(--text-secondary); font-size:13.5px">${t.pemilik}</td>
      <td><span class="bagi-hasil">${t.bagi}%</span></td>
      <td><span class="badge ${t.status}">${t.status === 'buka' ? 'Buka' : 'Tutup'}</span></td>
      <td>
        <div class="action-btns" style="justify-content:flex-end">
          <button class="act-btn" title="Laporan"
            onclick="showToast('info','Laporan','Membuka laporan ${t.nama}...')">
            <i class="bi bi-bar-chart"></i>
          </button>
          <button class="act-btn" title="Edit"
            onclick="showToast('info','Edit','Mengedit tenant ${t.nama}...')">
            <i class="bi bi-pencil"></i>
          </button>
          <button class="act-btn danger" title="Nonaktifkan"
            onclick="handleNonaktif(${t.id})">
            <i class="bi bi-slash-circle"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');

  const total = filteredData.length;
  document.getElementById('table-count').textContent =
    `Menampilkan ${start + 1}–${Math.min(start + PER_PAGE, total)} dari ${total} tenant`;

  renderPagination();
}

// ── PAGINATION ──
function renderPagination() {
  const totalPages = Math.ceil(filteredData.length / PER_PAGE);
  const container = document.getElementById('page-btns');
  let html = '';

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    } else if (i === 2 && currentPage > 3) {
      html += `<button class="page-btn dots">...</button>`;
    } else if (i === totalPages - 1 && currentPage < totalPages - 2) {
      html += `<button class="page-btn dots">...</button>`;
    }
  }

  container.innerHTML = html;
  document.getElementById('btn-prev').disabled = currentPage === 1;
  document.getElementById('btn-next').disabled = currentPage === totalPages;
}

function goToPage(p) {
  currentPage = p;
  renderTable();
}

function changePage(dir) {
  const totalPages = Math.ceil(filteredData.length / PER_PAGE);
  const next = currentPage + dir;
  if (next >= 1 && next <= totalPages) {
    currentPage = next;
    renderTable();
  }
}

// ── SEARCH ──
function handleSearch(q) {
  const val = q.toLowerCase().trim();
  filteredData = val
    ? tenants.filter(t =>
      t.nama.toLowerCase().includes(val) ||
      t.pemilik.toLowerCase().includes(val) ||
      t.kategori.toLowerCase().includes(val)
    )
    : [...tenants];
  currentPage = 1;
  renderTable();
}

// ── FILTER KATEGORI ──
function filterKategori() {
  katIdx = (katIdx + 1) % kategoriList.length;
  const val = kategoriList[katIdx];
  filteredData = val === 'Semua Kategori'
    ? [...tenants]
    : tenants.filter(t => t.kategori === val);

  event.target.closest('button').childNodes[0].textContent = val + ' ';
  currentPage = 1;
  renderTable();
  showToast('info', 'Filter', `Menampilkan: ${val}`);
}

// ── FILTER STATUS ──
function filterStatus() {
  stIdx = (stIdx + 1) % statusList.length;
  const val = statusList[stIdx];
  filteredData = val === 'Semua Status'
    ? [...tenants]
    : tenants.filter(t => t.status === val.toLowerCase());

  event.target.closest('button').childNodes[0].textContent = val + ' ';
  currentPage = 1;
  renderTable();
  showToast('info', 'Filter', `Menampilkan status: ${val}`);
}

// ── ACTIONS ──
function handleTambahTenant() {
  showToast('success', 'Tambah Tenant', 'Form tambah tenant baru dibuka.');
}

function handleNonaktif(id) {
  const t = tenants.find(x => x.id === id);
  showToast('warning', 'Nonaktifkan', `${t.nama} telah dinonaktifkan.`);
}

// ── TOAST ──
function showToast(type, title, msg, duration = 3500) {
  const area = document.getElementById('toast-area');
  const icons = { success: '✓', info: 'ℹ', warning: '⚠', error: '✕' };

  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <div class="toast-body">
      <strong>${title}</strong>
      <span>${msg}</span>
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
  renderTable();
});