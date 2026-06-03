/* ============================================
   SAHABAT TOBA 99 — INTERACTIVE SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);

    // ===== FILTER TABS =====
    const filterBar = document.getElementById('filterBar');
    const productGrid = document.getElementById('productGrid');

    if (filterBar && productGrid) {
        const filterTabs = filterBar.querySelectorAll('.filter-tab');
        const productCards = productGrid.querySelectorAll('.product-card');

        filterTabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                // Update active tab
                filterTabs.forEach(function (t) {
                    t.classList.remove('active');
                });
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                // Filter cards
                productCards.forEach(function (card) {
                    const category = card.getAttribute('data-category') || '';

                    if (filter === 'semua') {
                        card.classList.remove('hidden');
                    } else if (category.includes(filter)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    // ===== SCROLL REVEAL =====
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    }

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

        // ===== MOBILE MENU =====
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    let backdrop = null;

    function createBackdrop() {
        backdrop = document.createElement('div');
        backdrop.className = 'mobile-backdrop';
        document.body.appendChild(backdrop);
    }

    function openMenu() {
        mobileMenuBtn.classList.add('active');
        navLinks.classList.add('open');
        if (!backdrop) createBackdrop();
        requestAnimationFrame(function () {
            backdrop.classList.add('active');
        });
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('open');
        if (backdrop) backdrop.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function () {
            if (navLinks.classList.contains('open')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    // Tutup menu saat link diklik
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            closeMenu();
        });
    });

    // Tutup menu saat backdrop diklik
    document.addEventListener('click', function (e) {
        if (e.target.classList && e.target.classList.contains('mobile-backdrop')) {
            closeMenu();
        }
    });

    // Tutup menu dengan Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
    });

    // ===== WHATSAPP BUTTONS — ISI PESAN OTOMATIS =====
    var waNumber = '6287776598660';

    document.querySelectorAll('.product-card .btn-wa').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var card = btn.closest('.product-card');
            var name = card.querySelector('.product-name');
            var price = card.querySelector('.product-price');
            var namaProduk = name ? name.textContent.trim() : '';
            var hargaProduk = price ? price.textContent.trim() : '';

            var message = encodeURIComponent(
                'Halo Sahabat Toba 99! 👋\n\n' +
                'Saya mau pesan:\n' +
                '• ' + namaProduk + ' — ' + hargaProduk + '\n\n' +
                'Mohon info ketersediaan dan totalnya ya. Terima kasih!'
            );

            window.open('https://wa.me/' + waNumber + '?text=' + message, '_blank');
        });
    });



});