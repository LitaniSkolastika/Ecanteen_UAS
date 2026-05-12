// ===========================
// DATA TENANT
// ===========================
const tenants = [
  {
    id: "T-001",
    nama: "Bakso Pak Slamet",
    pemilik: "Slamet Rahardjo",
    status: "selesai",
    kategori: "Makanan Berat",
    iconClass: "bi bi-shop",
    iconBg: "#FEF3C7"
  },
  {
    id: "T-002",
    nama: "Jus Segar Murah",
    pemilik: "Siti Aminah",
    status: "menunggu",
    kategori: "Minuman",
    iconClass: "bi bi-cup-straw",
    iconBg: "#EFF6FF"
  },
  {
    id: "T-003",
    nama: "Snack & Es Krim",
    pemilik: "Budi Doremi",
    status: "selesai",
    kategori: "Snack",
    iconClass: "bi bi-basket3",
    iconBg: "#F5F3FF"
  },
  {
    id: "T-004",
    nama: "Roti Bakar Juara",
    pemilik: "Indra Herlambang",
    status: "selesai",
    kategori: "Cemilan",
    iconClass: "bi bi-bag",
    iconBg: "#FFF7ED"
  },
  {
    id: "T-005",
    nama: "Kopi Kantin",
    pemilik: "Diana Puspita",
    status: "menunggu",
    kategori: "Minuman",
    iconClass: "bi bi-cup-straw",
    iconBg: "#ECFDF5"
  },
  {
    id: "T-006",
    nama: "Nasi Goreng Spesial",
    pemilik: "Hendra Santoso",
    status: "selesai",
    kategori: "Makanan Berat",
    iconClass: "bi bi-shop",
    iconBg: "#FEF2F2"
  },
  {
    id: "T-007",
    nama: "Martabak Mini",
    pemilik: "Rina Wulandari",
    status: "selesai",
    kategori: "Cemilan",
    iconClass: "bi bi-bag",
    iconBg: "#FFF0F6"
  },
  {
    id: "T-008",
    nama: "Es Campur Segar",
    pemilik: "Yanto Priyono",
    status: "menunggu",
    kategori: "Minuman",
    iconClass: "bi bi-cup-straw",
    iconBg: "#EFF6FF"
  }
];

// ===========================
// STATE
// ===========================
const PAGE_SIZE = 5;
let currentPage = 1;
let filteredData = [...tenants];

// ===========================
// HELPERS
// ===========================
function getStatusBadge(status) {
  const map = {
    selesai: { cls: "status-selesai", label: "Selesai" },
    menunggu: { cls: "status-menunggu", label: "Menunggu" },
    nonaktif: { cls: "status-nonaktif", label: "Non-aktif" }
  };
  const s = map[status] || { cls: "status-nonaktif", label: status };
  return `<span class="status-badge ${s.cls}">${s.label}</span>`;
}

function applyFilters() {
  const statusVal = document.getElementById("filterStatus").value;
  const urutanVal = document.getElementById("filterUrutan").value;
  const searchVal = document.getElementById("searchInput").value.toLowerCase();

  let data = [...tenants];

  // Filter status
  if (statusVal !== "semua") {
    data = data.filter(t => t.status === statusVal);
  }

  // Search
  if (searchVal) {
    data = data.filter(t =>
      t.nama.toLowerCase().includes(searchVal) ||
      t.pemilik.toLowerCase().includes(searchVal) ||
      t.kategori.toLowerCase().includes(searchVal)
    );
  }

  // Sort
  if (urutanVal === "nama") {
    data.sort((a, b) => a.nama.localeCompare(b.nama));
  } else if (urutanVal === "terlama") {
    data.reverse();
  }

  filteredData = data;
  currentPage = 1;
  render();
}

// ===========================
// RENDER TABLE
// ===========================
function renderTable() {
  const tbody = document.getElementById("tableBody");
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageData = filteredData.slice(start, start + PAGE_SIZE);

  if (pageData.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center; padding:40px; color:var(--gray-400); font-size:14px;">
          Tidak ada tenant yang ditemukan.
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = pageData.map(t => `
    <tr>
      <td>
        <div class="tenant-cell">
          <div class="tenant-icon" style="background:${t.iconBg}"><i class="${t.iconClass}"></i></div>
          <div>
            <div class="tenant-name">${t.nama}</div>
            <div class="tenant-id">ID: ${t.id}</div>
          </div>
        </div>
      </td>
      <td style="color:var(--gray-700); font-weight:500">${t.pemilik}</td>
      <td>${getStatusBadge(t.status)}</td>
      <td><span class="kategori-text">${t.kategori}</span></td>
      <td>
        <div class="action-group">
          <button class="act-btn" title="Edit" onclick="handleEdit('${t.id}')">✏️</button>
          <button class="act-btn danger" title="Hapus" onclick="handleDelete('${t.id}')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join("");
}

// ===========================
// RENDER PAGINATION
// ===========================
function renderPagination() {
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const container = document.getElementById("pageNumbers");

  let pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  container.innerHTML = pages.map(p => `
    <button class="page-btn ${p === currentPage ? "active" : ""}"
      onclick="goToPage(${p})">${p}</button>
  `).join("");

  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled = currentPage === totalPages || totalPages === 0;
}

// ===========================
// RENDER INFO TEXT
// ===========================
function renderInfo() {
  const total = filteredData.length;
  const start = Math.min((currentPage - 1) * PAGE_SIZE + 1, total);
  const end = Math.min(currentPage * PAGE_SIZE, total);
  document.getElementById("tableInfo").textContent =
    total === 0
      ? "Tidak ada tenant"
      : `Menampilkan ${start}-${end} dari ${total} tenant`;
}

// ===========================
// MASTER RENDER
// ===========================
function render() {
  renderTable();
  renderPagination();
  renderInfo();
}

// ===========================
// NAVIGATION
// ===========================
function goToPage(p) {
  currentPage = p;
  render();
}

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentPage > 1) { currentPage--; render(); }
});
document.getElementById("nextBtn").addEventListener("click", () => {
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  if (currentPage < totalPages) { currentPage++; render(); }
});

// ===========================
// ACTIONS
// ===========================
function handleEdit(id) {
  const t = tenants.find(x => x.id === id);
  alert(`✏️ Edit Tenant\n\nNama: ${t.nama}\nPemilik: ${t.pemilik}\n\nForm edit akan terbuka di sini.`);
}

function handleDelete(id) {
  const t = tenants.find(x => x.id === id);
  if (confirm(`🗑️ Hapus tenant "${t.nama}"?\n\nTindakan ini tidak dapat dibatalkan.`)) {
    const idx = tenants.findIndex(x => x.id === id);
    if (idx > -1) tenants.splice(idx, 1);
    applyFilters();
  }
}

// ===========================
// ADD TENANT
// ===========================
document.getElementById("btnTambah").addEventListener("click", () => {
  alert("➕ Tambah Tenant Baru\n\nForm pendaftaran tenant baru akan terbuka di sini.");
});

// ===========================
// FILTER EVENTS
// ===========================
document.getElementById("filterStatus").addEventListener("change", applyFilters);
document.getElementById("filterUrutan").addEventListener("change", applyFilters);
document.getElementById("searchInput").addEventListener("input", applyFilters);

// ===========================
// INIT
// ===========================
render();