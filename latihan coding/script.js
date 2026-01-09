document.addEventListener('DOMContentLoaded', () => {
    // 0. PRELOADER
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 1000); // Tahan preloader selama 1 detik agar animasi terlihat
        });
    }

    // 1. INISIALISASI AOS
    AOS.init({
        once: true,
        offset: 50,
        duration: 800,
        easing: 'ease-out-cubic',
    });

    // 2. MOBILE MENU TOGGLE
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.mobile-nav-link');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 3. NAVBAR SCROLL EFFECT
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('py-2', 'shadow-md');
            navbar.classList.remove('py-4');
        } else {
            navbar.classList.add('py-4');
            navbar.classList.remove('py-2', 'shadow-md');
        }
    });

    // 4. LOGIKA PAYMENT MODAL
    const modal = document.getElementById('payment-modal');
    const closeBtn = document.getElementById('close-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const quantityInput = document.getElementById('quantity');
    const totalPriceElement = document.getElementById('total-price');
    const payBtn = document.getElementById('pay-btn');
    const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
    const qrisSection = document.getElementById('qris-section');
    const cashSection = document.getElementById('cash-section');
    
    const decreaseBtn = document.getElementById('decrease-qty');
    const increaseBtn = document.getElementById('increase-qty');

    let currentPrice = 0;

    window.openPaymentModal = (name, price, imageSrc) => {
        modal.classList.remove('hidden');
        // Reset animasi modal
        const modalContent = modal.querySelector('div.bg-white');
        modalContent.classList.remove('animate-fade-in');
        void modalContent.offsetWidth; // Trigger reflow
        modalContent.classList.add('animate-fade-in');
        
        modalImg.src = imageSrc;
        modalTitle.textContent = name;
        currentPrice = price;
        modalPrice.textContent = `Rp ${price.toLocaleString('id-ID')}`;
        quantityInput.value = 1;
        updateTotal();
    };

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === document.getElementById('modal-backdrop') || e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    if (increaseBtn && decreaseBtn && quantityInput) {
        increaseBtn.addEventListener('click', () => {
            quantityInput.value = parseInt(quantityInput.value) + 1;
            updateTotal();
        });

        decreaseBtn.addEventListener('click', () => {
            if (parseInt(quantityInput.value) > 1) {
                quantityInput.value = parseInt(quantityInput.value) - 1;
                updateTotal();
            }
        });

        quantityInput.addEventListener('input', updateTotal);
    }
    
    function updateTotal() {
        let qty = parseInt(quantityInput.value);
        if (isNaN(qty) || qty < 1) qty = 1;
        const total = currentPrice * qty;
        totalPriceElement.textContent = `Rp ${total.toLocaleString('id-ID')}`;
    }

    paymentMethods.forEach(method => {
        method.addEventListener('change', (e) => {
            if (e.target.value === 'qris') {
                qrisSection.classList.remove('hidden');
                cashSection.classList.add('hidden');
            } else {
                qrisSection.classList.add('hidden');
                cashSection.classList.remove('hidden');
            }
        });
    });

    if (payBtn) {
        payBtn.addEventListener('click', () => {
            const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
            const total = totalPriceElement.textContent;

            if (selectedMethod === 'qris') {
                alert(`Pembayaran QRIS sebesar ${total} Berhasil! Pesanan Anda sedang diproses.`);
            } else {
                alert(`Pesanan Dikonfirmasi! Silakan bayar ${total} di kasir.`);
            }
            
            modal.classList.add('hidden');
        });
    }



    // 5. RESERVATION FORM LOGIC
    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('res-name').value;
            const date = document.getElementById('res-date').value;
            const time = document.getElementById('res-time').value;
            const pax = document.getElementById('res-pax').value;

            // Formatter Tanggal (Optional, biar lebih rapi)
            const dateObj = new Date(date);
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const formattedDate = dateObj.toLocaleDateString('id-ID', options);

            alert(`✅ TERIMA KASIH ${name.toUpperCase()}!\n\nPermintaan reservasi meja berhasil dicatat:\n\n📅 Tanggal: ${formattedDate}\n⏰ Pukul: ${time}\n👥 Jumlah: ${pax} Orang\n\nKami akan mengirimkan detail konfirmasi via WhatsApp/Email. Ditunggu kedatangannya! ☕`);
            
            reservationForm.reset();
        });
    }

    lucide.createIcons();
});
