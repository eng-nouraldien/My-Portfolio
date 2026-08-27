// وظيفة توليد الهيدر
function loadHeader() {
    const headerHTML = `
        <header>
            <nav>
                <div class="logo">SY <span>Tech.</span></div>
                <div class="nav-links">
                    <a href="index.html" class="nav-btn">Home</a>
                    <a href="about.html" class="nav-btn">About</a>
                    <a href="projects.html" class="nav-btn">Projects</a>
                    <a href="contact.html" class="nav-btn">Contact</a>
                </div>
            </nav>
        </header>
    `;
    document.getElementById('header-container').innerHTML = headerHTML;
}

// وظيفة توليد الفوتر
function loadFooter() {
    const footerHTML = `
        <footer>
            <p>&copy; 2026 SY Tech. All rights reserved.</p>
        </footer>
    `;
    document.getElementById('footer-container').innerHTML = footerHTML;
}

// وظيفة تفعيل الـ Scroll Animation
function initScrollAnimations() {
    // إعداد المراقب (Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // لو العنصر ظهر في الشاشة
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // نوقف مراقبة العنصر ده بعد ما يظهر عشان نوفر موارد المتصفح
                observer.unobserve(entry.target); 
            }
        });
    }, { 
        threshold: 0.1 // بيشتغل لما 10% من العنصر يظهر في الشاشة
    });

    // التعديل هنا: تم إضافة .fade-in-element في البداية
    const elementsToAnimate = document.querySelectorAll('.fade-in-element, .project-card, .hero-section h1, .hero-section p, .services-section h2, .contact-form');
    
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in-element'); // بنضيف كلاس الإخفاء المبدئي
        observer.observe(el); // بنبدأ نراقبه
    });
}

// تشغيل كل الوظائف لما الصفحة تحمل
document.addEventListener("DOMContentLoaded", () => {
    loadHeader();
    loadFooter();
    
    // بنعمل setTimeout بسيط عشان ندي فرصة للـ HTML إنه يترسم قبل ما نطبق الأنيميشن
    setTimeout(() => {
        initScrollAnimations();
    }, 100);
});

/* =========================================
   Modal & Slider Logic
   ========================================= */

// الداتا الخاصة بكل مشروع
const projectsData = {
    studentWell: {
        title: "Student Well Platform",
        desc: "A comprehensive healthcare web interface built for a hackathon. Features include responsive design, interactive UI, and high accessibility standards.",
        link: "https://eng-nouraldien.github.io/Student_Well/",
        images: Array.from({length: 15}, (_, i) => `Images/Student well/student-well-${i + 1}.png`)
    },
    emaar: {
        title: "Emaar Real Estate",
        desc: "A premium, high-performance corporate website designed for a real estate agency, featuring property galleries and a modern, sleek interface.",
        link: "https://eng-nouraldien.github.io/E3maar-Group/",
        images: Array.from({length: 4}, (_, i) => `Images/E3maar/E3mar-${i + 1}.png`)
    },
    restaurant: {
        title: "Gourmet Restaurant",
        desc: "An attractive and dynamic web platform for a restaurant, showcasing the digital menu, booking system interface, and engaging visuals.",
        link: "https://eng-nouraldien.github.io/Resturant_Website/",
        images: Array.from({length: 7}, (_, i) => `Images/Resturant/restaurant-${i + 1}.jpg`)
    }
};

let currentProjectImages = [];
let currentImageIndex = 0;

// دالة لفتح النافذة المنبثقة
function openModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    currentProjectImages = project.images;
    currentImageIndex = 0; // بنبدأ من أول صورة دايماً

    // بنحط الداتا في الـ HTML
    document.getElementById('modal-title').innerText = project.title;
    document.getElementById('modal-desc').innerText = project.desc;
    
    // إعداد زرار اللينك
    const linkElement = document.getElementById('modal-link');
    if (project.link) {
        linkElement.href = project.link;
        linkElement.style.display = 'inline-block';
    } else {
        linkElement.style.display = 'none'; // بنخفي الزرار لو مفيش لينك
    }

    updateModalImage();

    // إظهار النافذة
    const modal = document.getElementById('project-modal');
    modal.style.display = 'flex';
}

// دالة تقليب الصور
function changeSlide(direction) {
    currentImageIndex += direction;
    
    // لو وصل لآخر صورة ورجعنا، يجيب أول صورة والعكس
    if (currentImageIndex < 0) {
        currentImageIndex = currentProjectImages.length - 1;
    } else if (currentImageIndex >= currentProjectImages.length) {
        currentImageIndex = 0;
    }
    
    updateModalImage();
}

// دالة تحديث مسار الصورة
function updateModalImage() {
    document.getElementById('modal-img').src = currentProjectImages[currentImageIndex];
}

// دالة قفل النافذة المنبثقة
function closeModal() {
    document.getElementById('project-modal').style.display = 'none';
}

// لو العميل داس بره مربع النافذة، تقفل أوتوماتيك
window.onclick = function(event) {
    const modal = document.getElementById('project-modal');
    if (event.target === modal) {
        closeModal();
    }
}