document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. إعدادات الناف بار والأقسام (ScrollSpy) ---
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section'); // جلب جميع السكاشن
    const navLinks = document.querySelectorAll('.nav-links li a, .side-menu ul li a'); // جلب كل الروابط

    const handleNavbarAndScrollSpy = () => {
        // أ) تغيير خلفية الناف بار عند النزول
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // ب) نظام ScrollSpy: تحديث الرابط النشط (Active) بناءً على مكان السكرول
        let currentSectionId = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // إذا كان المستخدم داخل حدود السكشن (مع طرح 200 بكسل كإزاحة للهيدر)
            if (window.scrollY >= sectionTop - 200) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(currentSectionId)) {
                link.classList.add("active");
            }
        });
    };

    window.addEventListener('scroll', handleNavbarAndScrollSpy);
    handleNavbarAndScrollSpy(); // تشغيل أولي عند تحميل الصفحة


    // --- 2. التحكم في القائمة الجانبية (Mobile Menu) ---
    const menuBtn = document.getElementById('menu-btn');
    const sideMenu = document.getElementById('side-menu');
    const closeBtn = document.getElementById('close-btn');
    const body = document.body;

    const openMenu = () => {
        sideMenu.classList.add('open');
        body.style.overflow = 'hidden'; 
    };

    const closeMenu = () => {
        sideMenu.classList.remove('open');
        body.style.overflow = 'auto'; 
    };

    if(menuBtn) menuBtn.addEventListener('click', openMenu);
    if(closeBtn) closeBtn.addEventListener('click', closeMenu);

    // إغلاق المنيو عند الضغط على أي رابط ونقل الـ active يدوياً
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });


    // --- 3. أنيميشن ظهور العناصر (Scroll Reveal) ---
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 


    // --- 4. معرض الصور والفيديوهات (Gallery Filter) ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.classList.remove('hide');
                    item.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // تعريف أنيميشن fadeIn برمجياً
    const style = document.createElement('style');
    style.innerHTML = `
    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }`;
    document.head.appendChild(style);


    // --- 5. نموذج التواصل (Contact Form) ---
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('شكراً لتواصلك معنا! سيقوم فريق مؤسسة راك بالرد عليك خلال أقرب وقت ممكن.');
            contactForm.reset();
        });
    }

});