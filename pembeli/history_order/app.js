/* =============================================
   CampusCanteen – Pesanan Saya
   app.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ─────────────────────────────────────────
       DATA
    ───────────────────────────────────────── */
    const allOrders = [
        {
            id: '#ORD-2023-8912',
            name: 'Nasi Goreng Spesial',
            extra: '+ 2 menu lainnya',
            img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=80&h=80&fit=crop',
            date: '24 Okt 2023, 12:15',
            total: 'Rp 35.000',
            status: 'menunggu',
            statusLabel: 'Menunggu Pembayaran',
        },
        {
            id: '#ORD-2023-8890',
            name: 'Ayam Geprek Sambal Matah',
            extra: 'Porsi Jumbo',
            img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=80&h=80&fit=crop',
            date: '23 Okt 2023, 11:45',
            total: 'Rp 28.000',
            status: 'bayar',
            statusLabel: 'Sudah Bayar',
        },
        {
            id: '#ORD-2023-8854',
            name: 'Salad Buah Segar',
            extra: '+ Jus Alpukat',
            img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=80&h=80&fit=crop',
            date: '22 Okt 2023, 13:00',
            total: 'Rp 42.500',
            status: 'selesai',
            statusLabel: 'Selesai',
        },
        {
            id: '#ORD-2023-8820',
            name: 'Mie Ayam Bakso',
            extra: 'Tambah Pangsit',
            img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=80&h=80&fit=crop',
            date: '21 Okt 2023, 12:30',
            total: 'Rp 22.000',
            status: 'selesai',
            statusLabel: 'Selesai',
        },
        {
            id: '#ORD-2023-8801',
            name: 'Soto Ayam Lamongan',
            extra: 'Nasi Terpisah',
            img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=80&h=80&fit=crop',
            date: '20 Okt 2023, 11:00',
            total: 'Rp 18.000',
            status: 'selesai',
            statusLabel: 'Selesai',
        },
        {
            id: '#ORD-2023-8799',
            name: 'Gado-Gado',
            extra: 'Tambah Tahu Tempe',
            img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=80&h=80&fit=crop',
            date: '19 Okt 2023, 13:15',
            total: 'Rp 15.000',
            status: 'bayar',
            statusLabel: 'Sudah Bayar',
        },
        {
            id: '#ORD-2023-8750',
            name: 'Rendang Padang',
            extra: '+ Sayur Nangka',
            img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=80&h=80&fit=crop',
            date: '18 Okt 2023, 12:00',
            total: 'Rp 30.000',
            status: 'selesai',
            statusLabel: 'Selesai',
        },
        {
            id: '#ORD-2023-8720',
            name: 'Es Campur',
            extra: 'Tambah Cincau',
            img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=80&fit=crop',
            date: '17 Okt 2023, 14:00',
            total: 'Rp 12.000',
            status: 'menunggu',
            statusLabel: 'Menunggu Pembayaran',
        },
        {
            id: '#ORD-2023-8700',
            name: 'Bakso Mercon',
            extra: 'Level Pedas 3',
            img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=80&h=80&fit=crop',
            date: '16 Okt 2023, 12:45',
            total: 'Rp 25.000',
            status: 'selesai',
            statusLabel: 'Selesai',
        },
    ];

    /* ─────────────────────────────────────────
       STATE
    ───────────────────────────────────────── */
    const ROWS_PER_PAGE = 3;
    let currentPage = 1;
    let activeFilter = 'all';
    let searchQuery = '';

    /* ─────────────────────────────────────────
       ELEMENTS
    ───────────────────────────────────────── */
    const ordersBody = document.getElementById('ordersBody');
    const emptyState = document.getElementById('emptyState');
    const tableInfo = document.getElementById('tableInfo');
    const paginationEl = document.getElementById('pagination');
    const searchInput = document.getElementById('searchInput');
    const btnFilter = document.getElementById('btnFilter');
    const filterDropdown = document.getElementById('filterDropdown');
    const filterOpts = document.querySelectorAll('.filter-opt');

    /* ─────────────────────────────────────────
       FILTER & SEARCH
    ───────────────────────────────────────── */
    function getFiltered() {
        return allOrders.filter(o => {
            const matchStatus = activeFilter === 'all' || o.status === activeFilter;
            const matchSearch = o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                o.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchStatus && matchSearch;
        });
    }

    /* ─────────────────────────────────────────
       BADGE CLASS
    ───────────────────────────────────────── */
    function badgeClass(status) {
        if (status === 'menunggu') return 'badge badge-menunggu';
        if (status === 'bayar') return 'badge badge-bayar';
        if (status === 'selesai') return 'badge badge-selesai';
        return 'badge';
    }

    /* ─────────────────────────────────────────
       RENDER TABLE
    ───────────────────────────────────────── */
    function renderTable() {
        const filtered = getFiltered();
        const total = filtered.length;
        const start = (currentPage - 1) * ROWS_PER_PAGE;
        const end = Math.min(start + ROWS_PER_PAGE, total);
        const pageData = filtered.slice(start, end);

        ordersBody.innerHTML = '';

        if (pageData.length === 0) {
            emptyState.style.display = 'block';
            tableInfo.textContent = 'Tidak ada pesanan ditemukan.';
        } else {
            emptyState.style.display = 'none';
            tableInfo.textContent = `Menampilkan ${start + 1}-${end} dari ${total} pesanan`;

            pageData.forEach(o => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
          <td><span class="order-id">${o.id}</span></td>
          <td>
            <div class="item-cell">
              <img src="${o.img}" alt="${o.name}" onerror="this.src='https://via.placeholder.com/44x44?text=🍽'"/>
              <div>
                <div class="item-name">${o.name}</div>
                <div class="item-extra">${o.extra}</div>
              </div>
            </div>
          </td>
          <td><span class="order-date">${o.date}</span></td>
          <td><span class="order-total">${o.total}</span></td>
          <td><span class="${badgeClass(o.status)}">${o.statusLabel}</span></td>
          <td>
            <button class="btn-aksi" title="Lihat Detail">
              <i class="bi bi-eye"></i>
            </button>
          </td>
        `;
                ordersBody.appendChild(tr);
            });
        }

        renderPagination(total);
    }

    /* ─────────────────────────────────────────
       RENDER PAGINATION
    ───────────────────────────────────────── */
    function renderPagination(total) {
        const totalPages = Math.ceil(total / ROWS_PER_PAGE);
        paginationEl.innerHTML = '';

        // Prev button
        const prev = document.createElement('button');
        prev.className = 'page-btn arrow';
        prev.innerHTML = '<i class="bi bi-chevron-left"></i>';
        prev.disabled = currentPage === 1;
        prev.addEventListener('click', () => { currentPage--; renderTable(); });
        paginationEl.appendChild(prev);

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.className = 'page-btn' + (i === currentPage ? ' active' : '');
            btn.textContent = i;
            btn.addEventListener('click', () => { currentPage = i; renderTable(); });
            paginationEl.appendChild(btn);
        }

        // Next button
        const next = document.createElement('button');
        next.className = 'page-btn arrow';
        next.innerHTML = '<i class="bi bi-chevron-right"></i>';
        next.disabled = currentPage === totalPages || totalPages === 0;
        next.addEventListener('click', () => { currentPage++; renderTable(); });
        paginationEl.appendChild(next);
    }

    /* ─────────────────────────────────────────
       EVENTS
    ───────────────────────────────────────── */

    // Search
    searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        currentPage = 1;
        renderTable();
    });

    // Filter toggle
    btnFilter.addEventListener('click', (e) => {
        e.stopPropagation();
        filterDropdown.classList.toggle('show');
        btnFilter.classList.toggle('active');
    });

    // Close filter when clicking outside
    document.addEventListener('click', (e) => {
        if (!filterDropdown.contains(e.target) && e.target !== btnFilter) {
            filterDropdown.classList.remove('show');
            btnFilter.classList.remove('active');
        }
    });

    // Filter options
    filterOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            filterOpts.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            activeFilter = opt.dataset.status;
            currentPage = 1;
            filterDropdown.classList.remove('show');
            btnFilter.classList.remove('active');
            renderTable();
        });
    });

    /* ─────────────────────────────────────────
       INIT
    ───────────────────────────────────────── */
    renderTable();

});