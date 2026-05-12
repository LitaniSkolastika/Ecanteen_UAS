// ===========================
// DATA TRANSAKSI
// ===========================
const transactions = [
  { id: "#TRX-9821", nama: "Andi Saputra", kelas: "Kelas 12 MIPA 1", waktu: "10:24 WIB", metode: "E-Saldo", total: 25000, status: "selesai", initials: "AS", color: "#3B82F6" },
  { id: "#TRX-9820", nama: "Budi Maulana", kelas: "Kelas 10 IPS 2", waktu: "10:15 WIB", metode: "Tunai", total: 12000, status: "proses", initials: "BM", color: "#8B5CF6" },
  { id: "#TRX-9819", nama: "Citra Putri", kelas: "Kelas 11 MIPA 4", waktu: "09:58 WIB", metode: "E-Saldo", total: 45500, status: "selesai", initials: "CP", color: "#EC4899" },
  { id: "#TRX-9818", nama: "Dina Amalia", kelas: "Kelas 12 IPS 1", waktu: "09:45 WIB", metode: "QRIS", total: 18000, status: "proses", initials: "DA", color: "#F59E0B" },
  { id: "#TRX-9817", nama: "Eko Ramadhan", kelas: "Kelas 11 IPS 3", waktu: "09:30 WIB", metode: "E-Saldo", total: 32000, status: "selesai", initials: "ER", color: "#10B981" },
  { id: "#TRX-9816", nama: "Fajar Nugraha", kelas: "Kelas 10 MIPA 2", waktu: "09:12 WIB", metode: "QRIS", total: 22000, status: "selesai", initials: "FN", color: "#6366F1" },
  { id: "#TRX-9815", nama: "Gita Lestari", kelas: "Kelas 12 MIPA 3", waktu: "08:55 WIB", metode: "E-Saldo", total: 15000, status: "selesai", initials: "GL", color: "#EF4444" },
  { id: "#TRX-9814", nama: "Hendra Wijaya", kelas: "Kelas 11 MIPA 2", waktu: "08:40 WIB", metode: "Tunai", total: 8000, status: "proses", initials: "HW", color: "#14B8A6" },
  { id: "#TRX-9813", nama: "Irma Susanti", kelas: "Kelas 10 IPS 1", waktu: "08:25 WIB", metode: "E-Saldo", total: 37500, status: "selesai", initials: "IS", color: "#F97316" },
  { id: "#TRX-9812", nama: "Joko Santoso", kelas: "Kelas 12 IPS 2", waktu: "08:10 WIB", metode: "QRIS", total: 20000, status: "selesai", initials: "JS", color: "#0EA5E9" },
  { id: "#TRX-9811", nama: "Kartika Dewi", kelas: "Kelas 11 IPS 1", waktu: "08:00 WIB", metode: "Tunai", total: 11000, status: "proses", initials: "KD", color: "#A855F7" },
  { id: "#TRX-9810", nama: "Lukman Hakim", kelas: "Kelas 10 MIPA 3", waktu: "07:55 WIB", metode: "E-Saldo", total: 29000, status: "selesai", initials: "LH", color: "#22C55E" },
];

const trendData = [
  { day: "Sen", value: 850000 },
  { day: "Sel", value: 1200000 },
  { day: "Rab", value: 950000 },
  { day: "Kam", value: 2100000, highlight: true },
  { day: "Jum", value: 1650000 },
  { day: "Sab", value: 1100000 },
  { day: "Min", value: 600000 },
];

const metodeIcon = {
  "E-Saldo": "<i class=\"bi bi-credit-card-2-front\"></i>",
  "Tunai": "<i class=\"bi bi-cash-stack\"></i>",
  "QRIS": "<i class=\"bi bi-phone\"></i>"
};

// ===========================
// STATE
// ===========================
const PAGE_SIZE = 5;
let currentPage = 1;
let activeFilter = "semua";
let filteredData = [...transactions];

// ===========================
// HELPERS
// ===========================
function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

function getStatusBadge(s) {
  if (s === "selesai") return `<span class="trx-badge trx-selesai">Selesai</span>`;
  if (s === "proses") return `<span class="trx-badge trx-proses">Proses</span>`;
  return `<span class="trx-badge trx-batal">Batal</span>`;
}

// ===========================
// RENDER TABLE
// ===========================
function renderTable() {
  const tbody = document.getElementById("tableBody");
  const start = (currentPage - 1) * PAGE_SIZE;
  const page = filteredData.slice(start, start + PAGE_SIZE);

  if (!page.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:36px;color:var(--gray-400)">Tidak ada transaksi ditemukan.</td></tr>`;
    return;
  }

  tbody.innerHTML = page.map(t => `
    <tr>
      <td><span class="order-id">${t.id}</span></td>
      <td>
        <div class="buyer-cell">
          <div class="buyer-ava" style="background:${t.color}">${t.initials}</div>
          <div>
            <div class="buyer-name">${t.nama}</div>
            <div class="buyer-class">${t.kelas}</div>
          </div>
        </div>
      </td>
      <td><span class="waktu-text">${t.waktu}</span></td>
      <td>
        <div class="metode-cell">
          <span class="metode-icon">${metodeIcon[t.metode] || "<i class=\"bi bi-credit-card-2-front\"></i>"}</span>
          ${t.metode}
        </div>
      </td>
      <td class="text-right"><span class="total-text">${formatRp(t.total)}</span></td>
      <td class="text-right">${getStatusBadge(t.status)}</td>
    </tr>
  `).join("");
}

// ===========================
// RENDER PAGINATION
// ===========================
function renderPagination() {
  const total = Math.ceil(filteredData.length / PAGE_SIZE);
  const nums = document.getElementById("pageNumbers");
  nums.innerHTML = Array.from({ length: total }, (_, i) => i + 1)
    .map(p => `<button class="page-btn ${p === currentPage ? "active" : ""}" onclick="goTo(${p})">${p}</button>`)
    .join("");
  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled = currentPage >= total;
}

function renderInfo() {
  const total = filteredData.length;
  const start = Math.min((currentPage - 1) * PAGE_SIZE + 1, total);
  const end = Math.min(currentPage * PAGE_SIZE, total);
  document.getElementById("tableInfo").textContent =
    total ? `Menampilkan ${start}–${end} dari ${total.toLocaleString("id-ID")} transaksi` : "Tidak ada transaksi";
}

function render() { renderTable(); renderPagination(); renderInfo(); }

function goTo(p) { currentPage = p; render(); }

function applyFilter() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  filteredData = transactions.filter(t => {
    const matchStatus = activeFilter === "semua" || t.status === activeFilter;
    const matchSearch = !search ||
      t.id.toLowerCase().includes(search) ||
      t.nama.toLowerCase().includes(search) ||
      t.metode.toLowerCase().includes(search);
    return matchStatus && matchSearch;
  });
  currentPage = 1;
  render();
}

// ===========================
// PAGINATION BUTTONS
// ===========================
document.getElementById("prevBtn").addEventListener("click", () => { if (currentPage > 1) { currentPage--; render(); } });
document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentPage < Math.ceil(filteredData.length / PAGE_SIZE)) { currentPage++; render(); }
});

// ===========================
// TABS
// ===========================
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    applyFilter();
  });
});

// ===========================
// SEARCH
// ===========================
document.getElementById("searchInput").addEventListener("input", applyFilter);

// ===========================
// HEADER BUTTONS
// ===========================
document.getElementById("btnFilter").addEventListener("click", () => alert("Filter\n\nPanel filter akan terbuka di sini."));
document.getElementById("btnExport").addEventListener("click", () => alert("Export PDF\n\nDokumen PDF akan diunduh."));

// ===========================
// LINE CHART (Canvas)
// ===========================
function drawLineChart() {
  const canvas = document.getElementById("trendChart");
  if (!canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const W = canvas.parentElement.offsetWidth;
  const H = 130;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const vals = trendData.map(d => d.value);
  const maxVal = Math.max(...vals);
  const minVal = Math.min(...vals);
  const padL = 12, padR = 12, padT = 16, padB = 20;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  function xPos(i) { return padL + (i / (trendData.length - 1)) * chartW; }
  function yPos(val) { return padT + chartH - ((val - minVal) / (maxVal - minVal || 1)) * chartH; }

  // Grid lines
  ctx.strokeStyle = "#F3F4F6";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padT + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(W - padR, y);
    ctx.stroke();
  }

  // Gradient fill
  const grad = ctx.createLinearGradient(0, padT, 0, H - padB);
  grad.addColorStop(0, "rgba(232,69,10,0.18)");
  grad.addColorStop(1, "rgba(232,69,10,0)");

  ctx.beginPath();
  ctx.moveTo(xPos(0), yPos(vals[0]));
  for (let i = 1; i < trendData.length; i++) {
    const x0 = xPos(i - 1), y0 = yPos(vals[i - 1]);
    const x1 = xPos(i), y1 = yPos(vals[i]);
    const cx = (x0 + x1) / 2;
    ctx.bezierCurveTo(cx, y0, cx, y1, x1, y1);
  }
  ctx.lineTo(xPos(trendData.length - 1), H - padB);
  ctx.lineTo(xPos(0), H - padB);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.moveTo(xPos(0), yPos(vals[0]));
  for (let i = 1; i < trendData.length; i++) {
    const x0 = xPos(i - 1), y0 = yPos(vals[i - 1]);
    const x1 = xPos(i), y1 = yPos(vals[i]);
    const cx = (x0 + x1) / 2;
    ctx.bezierCurveTo(cx, y0, cx, y1, x1, y1);
  }
  ctx.strokeStyle = "#E8450A";
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Dots + highlight label
  trendData.forEach((d, i) => {
    const x = xPos(i), y = yPos(d.value);

    // Dot
    ctx.beginPath();
    ctx.arc(x, y, d.highlight ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fillStyle = d.highlight ? "#E8450A" : "#fff";
    ctx.strokeStyle = "#E8450A";
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    // Highlight label
    if (d.highlight) {
      const label = "Rp " + (d.value / 1000000).toFixed(1) + "M";
      ctx.font = "bold 11px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#E8450A";
      ctx.textAlign = "center";
      ctx.fillText(label, x, y - 12);
    }
  });

  // X labels
  const labelEl = document.getElementById("chartXLabels");
  labelEl.innerHTML = trendData.map(d =>
    `<span class="x-label${d.highlight ? " highlight" : ""}">${d.day}</span>`
  ).join("");
}

// ===========================
// INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  render();
  drawLineChart();
  window.addEventListener("resize", drawLineChart);
});