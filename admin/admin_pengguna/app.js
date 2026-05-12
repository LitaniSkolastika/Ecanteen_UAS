// ===========================
// DATA
// ===========================
const users = [
  {
    id: 1,
    name: "Adi Saputra",
    email: "adi.saputra@school.edu",
    nis: "22091045",
    role: "siswa",
    saldo: 125000,
    status: "aktif",
    initials: "AS",
    avatarColor: "#3B82F6"
  },
  {
    id: 2,
    name: "Siti Rahma",
    email: "siti.rahma@school.edu",
    nis: "22091102",
    role: "siswa",
    saldo: 4500,
    status: "saldo-rendah",
    initials: "SR",
    avatarColor: "#EC4899"
  },
  {
    id: 3,
    name: "Drs. Budi Mulyono",
    email: "budi.m@school.edu",
    nis: "198504122010011002",
    role: "guru",
    saldo: 500000,
    status: "aktif",
    initials: "BM",
    avatarColor: "#8B5CF6"
  },
  {
    id: 4,
    name: "Rendy Wijaya",
    email: "rendy.w@school.edu",
    nis: "22091244",
    role: "siswa",
    saldo: 0,
    status: "terblokir",
    initials: "RW",
    avatarColor: "#6B7280"
  }
];

const weeklyData = [
  { day: "SEN", count: 32 },
  { day: "SEL", count: 58 },
  { day: "RAB", count: 44 },
  { day: "KAM", count: 71 },
  { day: "JUM", count: 65 },
  { day: "SAB", count: 89 },
  { day: "MIN", count: 120, highlight: true }
];

// ===========================
// HELPERS
// ===========================
function formatRupiah(amount) {
  if (amount === 0) return "Rp 0";
  return "Rp " + amount.toLocaleString("id-ID");
}

function getRoleBadge(role) {
  if (role === "siswa") return `<span class="badge badge-siswa">SISWA</span>`;
  if (role === "guru") return `<span class="badge badge-guru">GURU</span>`;
  return `<span class="badge">${role.toUpperCase()}</span>`;
}

function getSaldoClass(status) {
  if (status === "saldo-rendah") return "saldo-low";
  if (status === "terblokir") return "saldo-zero";
  return "saldo-normal";
}

function getStatusHtml(status) {
  const map = {
    "aktif": { dot: "dot-green", label: "Aktif", cls: "status-aktif" },
    "saldo-rendah": { dot: "dot-amber", label: "Saldo Rendah", cls: "status-rendah" },
    "terblokir": { dot: "dot-gray", label: "Terblokir", cls: "status-terblokir" }
  };
  const s = map[status] || { dot: "dot-gray", label: status, cls: "" };
  return `<span class="status-cell ${s.cls}">
    <span class="dot ${s.dot}"></span> ${s.label}
  </span>`;
}

function getActionHtml(status) {
  const editBtn = `<button class="act-btn" title="Edit"><i class="bi bi-pencil"></i></button>`;
  const histBtn = `<button class="act-btn" title="Riwayat"><i class="bi bi-clock-history"></i></button>`;

  if (status === "terblokir") {
    return editBtn + histBtn +
      `<button class="act-btn success" title="Aktifkan"><i class="bi bi-check-circle"></i></button>` +
      `<button class="act-btn danger" title="Hapus"><i class="bi bi-trash"></i></button>`;
  }
  return editBtn + histBtn +
    `<button class="act-btn danger" title="Nonaktifkan"><i class="bi bi-slash-circle"></i></button>`;
}

// ===========================
// RENDER TABLE
// ===========================
function renderTable(data) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = data.map(u => `
    <tr>
      <td>
        <div class="user-cell">
          <div class="user-ava" style="background:${u.avatarColor}20; color:${u.avatarColor}">
            ${u.initials}
          </div>
          <div>
            <div class="user-name">${u.name}</div>
            <div class="user-email">${u.email}</div>
          </div>
        </div>
      </td>
      <td><span class="nis-val">${u.nis}</span></td>
      <td>${getRoleBadge(u.role)}</td>
      <td><span class="saldo-val ${getSaldoClass(u.status)}">${formatRupiah(u.saldo)}</span></td>
      <td>${getStatusHtml(u.status)}</td>
      <td>
        <div class="action-group">${getActionHtml(u.status)}</div>
      </td>
    </tr>
  `).join("");
}

// ===========================
// RENDER BAR CHART
// ===========================
function renderChart() {
  const maxCount = Math.max(...weeklyData.map(d => d.count));
  const chartEl = document.getElementById("barChart");
  const labelEl = document.getElementById("barLabels");

  chartEl.innerHTML = weeklyData.map(d => {
    const heightPct = (d.count / maxCount) * 100;
    const color = d.highlight
      ? "var(--orange)"
      : "var(--orange-light)";
    return `<div class="bar" style="height:${heightPct}%;background:${color}" title="${d.day}: ${d.count} registrasi"></div>`;
  }).join("");

  labelEl.innerHTML = weeklyData.map(d =>
    `<span class="bar-label${d.highlight ? " highlight" : ""}">${d.day}</span>`
  ).join("");
}

// ===========================
// TABS FILTER
// ===========================
function initTabs() {
  const tabs = document.querySelectorAll(".tab:not(.filter-tab)");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.dataset.tab;
      const filtered = filter === "semua"
        ? users
        : users.filter(u => u.role === filter);
      renderTable(filtered);
    });
  });
}

// ===========================
// TAMBAH PENGGUNA BUTTON
// ===========================
function initButtons() {
  document.getElementById("btnTambah").addEventListener("click", () => {
    alert("Form Tambah Pengguna Baru\n\nFitur ini akan membuka modal form penambahan pengguna.");
  });
  const exportBtn = document.querySelector(".btn-export");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      alert("Export Data\n\nData pengguna akan diekspor dalam format CSV/PDF.");
    });
  }
}

// ===========================
// PAGINATION
// ===========================
function initPagination() {
  const pageBtns = document.querySelectorAll(".page-btn:not(:disabled)");
  pageBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const numberBtns = document.querySelectorAll(".page-btn:not(:disabled)");
      numberBtns.forEach(b => b.classList.remove("active"));
      if (!["‹", "›"].includes(btn.textContent.trim())) {
        btn.classList.add("active");
      }
    });
  });
}

// ===========================
// INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  renderTable(users);
  renderChart();
  initTabs();
  initButtons();
  initPagination();
});