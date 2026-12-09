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
                    <a href="reels.html" class="nav-btn">Reels</a>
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
        
        <!-- الزرار العائم للتواصل -->
        <a href="contact.html" class="floating-btn">Let's Talk</a>
    `;
    document.getElementById('footer-container').innerHTML = footerHTML;
}

// وظيفة تفعيل الـ Scroll Animation
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, { 
        threshold: 0.1 
    });

    const elementsToAnimate = document.querySelectorAll('.fade-in-element, .project-card, .hero-section h1, .hero-section p, .services-section h2, .contact-form');
    
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in-element');
        observer.observe(el);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadHeader();
    loadFooter();
    
    setTimeout(() => {
        initScrollAnimations();
    }, 100);
});

/* =========================================
   Modal & Slider Logic (محدث لدعم الفيديو والصور)
   ========================================= */

// الداتا الخاصة بكل مشروع
const projectsData = {
    studentWell: {
        title: "Student Well Platform",
        desc: "A comprehensive healthcare web interface built for a hackathon. Features include responsive design, interactive UI, and high accessibility standards.",
        link: "https://eng-nouraldien.github.io/Student_Well/",
        btnText: "Visit Live Site",
        media: Array.from({length: 15}, (_, i) => ({ type: 'image', src: `Images/Student well/student-well-${i + 1}.png` }))
    },
    emaar: {
        title: "Emaar Real Estate",
        desc: "A premium, high-performance corporate website designed for a real estate agency, featuring property galleries and a modern, sleek interface.",
        link: "https://eng-nouraldien.github.io/E3maar-Group/",
        btnText: "Visit Live Site",
        media: Array.from({length: 4}, (_, i) => ({ type: 'image', src: `Images/E3maar/E3mar-${i + 1}.png` }))
    },
    restaurant: {
        title: "Gourmet Restaurant",
        desc: "An attractive and dynamic web platform for a restaurant, showcasing the digital menu, booking system interface, and engaging visuals.",
        link: "https://eng-nouraldien.github.io/Resturant_Website/",
        btnText: "Visit Live Site",
        media: Array.from({length: 7}, (_, i) => ({ type: 'image', src: `Images/Resturant/restaurant-${i + 1}.jpg` }))
    },
    reels: {
        title: "Reels Page",
        desc: "A short-form video page built into the portfolio, showing the edited reels and the channel's latest shorts.",
        link: "reels.html",
        btnText: "Visit the Reels Page",
        media: [{ type: 'image', src: 'Images/Reels/reels-page.jpg' }]
    },
    pharmacy: {
        title: "Pharmacy Query Automation",
        desc: "An intelligent automated workflow built to handle complex data processing using multi-agent systems and custom scripting.\n\n* Note: Live demo is available upon request to manage API usage.",
        link: "contact.html", // يحول العميل لصفحة التواصل
        btnText: "Request Live Demo", // نص الزرار المخصص
        media: [
            { type: 'video', src: 'Images/Pharmacy Automation/video.mp4' },
            { type: 'image', src: 'Images/Pharmacy Automation/photo.jpg' }
        ]
    }
};

let currentProjectMedia = [];
let currentMediaIndex = 0;

// دالة لفتح النافذة المنبثقة
function openModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    currentProjectMedia = project.media;
    currentMediaIndex = 0; // بنبدأ من أول ملف دايماً

    document.getElementById('modal-title').innerText = project.title;
    document.getElementById('modal-desc').innerText = project.desc;
    
    // إعداد زرار اللينك وتغيير النص
    const linkElement = document.getElementById('modal-link');
    if (project.link) {
        linkElement.href = project.link;
        linkElement.innerText = project.btnText;
        linkElement.style.display = 'inline-block';
    } else {
        linkElement.style.display = 'none';
    }

    updateModalMedia();

    const modal = document.getElementById('project-modal');
    modal.style.display = 'flex';
}

// دالة تقليب الميديا
function changeSlide(direction) {
    currentMediaIndex += direction;
    
    if (currentMediaIndex < 0) {
        currentMediaIndex = currentProjectMedia.length - 1;
    } else if (currentMediaIndex >= currentProjectMedia.length) {
        currentMediaIndex = 0;
    }
    
    updateModalMedia();
}

// دالة تحديث العرض (صورة ولا فيديو)
function updateModalMedia() {
    const mediaItem = currentProjectMedia[currentMediaIndex];
    const imgElement = document.getElementById('modal-img');
    const videoElement = document.getElementById('modal-video');

    if (mediaItem.type === 'video') {
        imgElement.style.display = 'none';
        videoElement.src = mediaItem.src;
        videoElement.style.display = 'block';
    } else {
        videoElement.pause(); // نوقف الفيديو لو شغال
        videoElement.style.display = 'none';
        imgElement.src = mediaItem.src;
        imgElement.style.display = 'block';
    }
}

// دالة قفل النافذة المنبثقة
function closeModal() {
    document.getElementById('project-modal').style.display = 'none';
    document.getElementById('modal-video').pause(); // يوقف الفيديو لو النافذة اتقفلت
}

// لو العميل داس بره مربع النافذة، تقفل أوتوماتيك
window.onclick = function(event) {
    const modal = document.getElementById('project-modal');
    if (event.target === modal) {
        closeModal();
    }
}