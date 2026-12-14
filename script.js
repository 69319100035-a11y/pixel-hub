document.addEventListener('DOMContentLoaded', () => {
    // 1. ระบบเปิด-ปิดเมนูบนมือถือ (Hamburger Menu)
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    // ปิดเมนูอัตโนมัติเมื่อกดเลือกลิงก์บนมือถือ
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    // 2. ไฮไลต์เมนูตามตำแหน่งการเลื่อนหน้าจอ (Scroll Spy)
    const sections = document.querySelectorAll('section, footer');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. ปุ่มคัดลอกรหัสโปรโมชั่น
    const copyPromoBtn = document.getElementById('copyPromoBtn');
    const promoCode = document.getElementById('promoCode');

    if (copyPromoBtn && promoCode) {
        copyPromoBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(promoCode.textContent).then(() => {
                const originalText = copyPromoBtn.textContent;
                copyPromoBtn.textContent = 'คัดลอกแล้ว!';
                setTimeout(() => {
                    copyPromoBtn.textContent = originalText;
                }, 2000);
            });
        });
    }

    // 4. ระบบปุ่มสนใจสั่งซื้อ (เปิด Modal รับข้อมูลลูกค้า)
    const orderButtons = document.querySelectorAll('.btn-order');
    const orderModal = document.getElementById('orderModal');
    const closeModal = document.getElementById('closeModal');
    const modalProductDetail = document.getElementById('modalProductDetail');
    const orderForm = document.getElementById('orderForm');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.getAttribute('data-product');
            const productPrice = btn.getAttribute('data-price');
            modalProductDetail.textContent = `สินค้าที่เลือก: ${productName} (ราคา ฿${productPrice})`;
            orderModal.classList.add('show');
        });
    });

    closeModal.addEventListener('click', () => {
        orderModal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('show');
        }
    });

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('custName').value;
        alert(`ขอบคุณคุณ ${name} ระบบได้รับข้อมูลการสั่งซื้อเรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุด`);
        orderForm.reset();
        orderModal.classList.remove('show');
    });
});