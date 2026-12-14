
// =========================
// 1. LANGUAGE SWITCHER
// =========================

const languageBtn = document.getElementById("languageBtn");

let currentLanguage =
    localStorage.getItem("portfolioLanguage") || "ID";

const translations = {
    ID: {
        "nav-home": "Beranda",
        "nav-about": "Tentang",
        "nav-projects": "Proyek",
        "nav-contact": "Kontak",

        "hero-label": "HALO, SAYA MAHASISWA TEKNIK INFORMATIKA",
        "hero-line1": "Mengeksplorasi",
        "hero-line2": "Persimpangan",
        "hero-line3": "AI & Desain.",

        "hero-description":
            "Saya senang belajar, mengeksplorasi ide, dan membangun pengalaman digital yang bermakna melalui teknologi dan desain.",

        "hero-projects": "Lihat Proyek ↗",
        "hero-cv": "Unduh CV ↓",

        "about-title": "Sedikit tentang saya.",
        "about-description":
            "Saya mahasiswa Teknik Informatika yang tertarik pada Artificial Intelligence dan UI/UX Design. Saya senang mengeksplorasi teknologi dan mengembangkan kemampuan melalui proyek akademik maupun pribadi.",
        "about-link": "Mari terhubung ↗",

        "projects-title": "Proyek Unggulan.",
        "projects-description":
            "Beberapa proyek dan eksplorasi yang pernah saya kerjakan.",

        "project-one-description":
            "Proyek computer vision menggunakan YOLOv8.",

        "project-two-description":
            "Proyek pengembangan website akademik.",

        "project-three-description":
            "Proyek sistem pendeteksi wajah.",

        "project-note":
            "Proyek lainnya akan segera ditambahkan.",

        "contact-title":
            "Mari menciptakan sesuatu yang bermakna.",

        "contact-description":
            "Saya terbuka untuk kesempatan magang, kolaborasi, dan pengalaman belajar baru.",

        "contact-button": "Hubungi Saya ↗",

        "about-label": "KENALI SAYA LEBIH DEKAT",
        "about-intro":
            "Halo, saya M Takhlis Griska Rafi. Mahasiswa Teknik Informatika yang tertarik mengeksplorasi Artificial Intelligence, UI/UX Design, dan teknologi digital.",

        "profile-label": "PERKENALAN",
        "profile-title": "Belajar, Mengeksplorasi, dan Berkarya.",
        "profile-description":
            "Saya merupakan mahasiswa S1 Teknik Informatika di Universitas Negeri Surabaya.\n\nSaya memiliki ketertarikan pada Artificial Intelligence dan UI/UX Design. Melalui proyek akademik, penelitian, dan eksplorasi desain, saya terus mengembangkan pengetahuan dan keterampilan teknis.\n\nSaya senang mempelajari hal baru, bekerja sama dengan orang lain, dan mengembangkan ide menjadi pengalaman digital yang bermakna.",

        "education-title": "Pendidikan Saya.",
        "education-major": "S1 Teknik Informatika",
        "education-status": "Mahasiswa Aktif",

        "interests-title": "Bidang yang Saya Eksplorasi.",
        "interests-description":
            "Bidang yang mendorong saya untuk terus belajar dan mengembangkan kemampuan.",
        "interest-ai":
            "Mengeksplorasi artificial intelligence, machine learning, dan computer vision melalui proyek akademik dan penelitian.",
        "interest-uiux":
            "Tertarik membuat antarmuka pengguna dan mengeksplorasi proses desain yang menghasilkan pengalaman pengguna yang bermakna.",

        "skills-title": "Keterampilan dan Tools.",
        "skills-description":
            "Teknologi dan tools yang telah saya eksplorasi melalui pembelajaran dan proyek.",
        "softskills-title": "Selain Keterampilan Teknis.",

        "about-cta-title": "Tertarik untuk bekerja sama?",
        "about-cta-description":
            "Silakan hubungi saya untuk kolaborasi, kesempatan magang, atau sekadar berdiskusi.",
        "about-cta-button": "Hubungi Saya ↗",

        "projects-label": "04 — KARYA PILIHAN",
        "projects-intro":
            "Kumpulan proyek, eksperimen, dan hal-hal yang telah saya pelajari.",

        "filter-all": "Semua",
        "filter-ai": "AI / Machine Learning",
        "filter-web": "Pengembangan Web",
        "filter-design": "UI/UX Design",

        "detail-parking":
            "Proyek akademik kelompok yang mengeksplorasi dan mengevaluasi model YOLO untuk manajemen parkir.",
        "role-parking":
            "Kontribusi saya: Eksplorasi dan evaluasi model.",

        "detail-siakadu":
            "Proyek kelompok untuk mengembangkan website pembelajaran akademik yang terinspirasi dari SIAKADU.",
        "role-siakadu":
            "Kontribusi saya: Pengembangan frontend.",

        "detail-face":
            "Proyek kelompok pengolahan citra digital menggunakan Haar Cascade untuk mendeteksi wajah.",
        "role-face":
            "Kontribusi saya: Pembuatan baseline.",

        "detail-oishigiri":
            "Proyek kelompok kewirausahaan berupa rancangan website jual beli makanan untuk UMKM.",
        "role-oishigiri":
            "Kontribusi saya: Desain UI/UX dan logo.",

        "detail-cropping":
            "Proyek riset yang membandingkan model smart cropping dan mengeksplorasi penambahan fitur.",
        "role-cropping":
            "Kontribusi saya: Perbandingan model dan pengembangan fitur.",

        "project-cta-title":
            "Punya ide proyek yang menarik?",
        "project-cta-description":
            "Saya selalu tertarik untuk belajar, berkolaborasi, dan mengeksplorasi ide baru.",
        "project-cta-button":
            "Hubungi Saya ↗",

        "contact-label": "MARI TERHUBUNG",
        "contact-intro":
            "Punya pertanyaan, peluang kerja sama, atau sekadar ingin menyapa? Saya senang mendengarnya.",

        "contact-info-label": "INFORMASI KONTAK",
        "contact-info-title": "Mari mulai percakapan.",
        "contact-info-description":
            "Silakan hubungi saya untuk kolaborasi, kesempatan magang, atau diskusi profesional.",

        "form-label": "KIRIM PESAN",
        "form-title": "Sampaikan pesan Anda.",
        "form-name-label": "Nama Anda",
        "form-email-label": "Email Anda",
        "form-subject-label": "Subjek",
        "form-message-label": "Pesan Anda",
        "form-submit": "Kirim Pesan ↗",
        "form-note":
            "Formulir ini akan membuka aplikasi email Anda.",

        "closing-title":
            "Terima kasih telah mengunjungi portofolio saya.",
        "closing-description":
            "Saya menantikan kesempatan untuk terhubung dengan Anda."
    },

    EN: {
        "nav-home": "Home",
        "nav-about": "About",
        "nav-projects": "Projects",
        "nav-contact": "Contact",

        "hero-label": "HELLO, I'M AN INFORMATICS STUDENT",
        "hero-line1": "Exploring the",
        "hero-line2": "Intersection of",
        "hero-line3": "AI & Design.",

        "hero-description":
            "I enjoy learning, exploring ideas, and building meaningful digital experiences through technology and design.",

        "hero-projects": "Explore Projects ↗",
        "hero-cv": "Download CV ↓",

        "about-title": "A little about myself.",
        "about-description":
            "I am an Informatics Student interested in Artificial Intelligence and UI/UX Design. I enjoy exploring technology and developing my skills through academic and personal projects.",
        "about-link": "Let's connect ↗",

        "projects-title": "Featured Projects.",
        "projects-description":
            "Some projects and explorations I've worked on.",

        "project-one-description":
            "Computer vision project using YOLOv8.",

        "project-two-description":
            "An academic website development project.",

        "project-three-description":
            "A face detection system project.",

        "project-note":
            "More projects will be added soon.",

        "contact-title":
            "Let's create something meaningful.",

        "contact-description":
            "I'm open to internship opportunities, collaboration, and new learning experiences.",

        "contact-button": "Get in Touch ↗",

        "about-label": "GET TO KNOW ME",
        "about-intro":
            "Hello, I'm M Takhlis Griska Rafi. An Informatics Student interested in exploring Artificial Intelligence, UI/UX Design, and digital technology.",

        "profile-label": "INTRODUCTION",
        "profile-title": "Learning, Exploring, and Creating.",
        "profile-description":
            "I am an undergraduate Informatics Student at Universitas Negeri Surabaya.\n\nI have an interest in Artificial Intelligence and UI/UX Design. Through academic projects, research, and design exploration, I continue to develop my knowledge and technical skills.\n\nI enjoy learning new things, collaborating with others, and turning ideas into meaningful digital experiences.",

        "education-title": "My Education.",
        "education-major": "Bachelor's Degree in Informatics Engineering",
        "education-status": "Undergraduate Student",

        "interests-title": "Areas I'm Exploring.",
        "interests-description":
            "Fields that inspire me to keep learning and developing my skills.",
        "interest-ai":
            "Exploring artificial intelligence, machine learning, and computer vision through academic projects and research.",
        "interest-uiux":
            "Interested in creating user interfaces and exploring design processes that provide meaningful user experiences.",

        "skills-title": "Skills & Tools.",
        "skills-description":
            "Technologies and tools I have explored through learning and projects.",
        "softskills-title": "Beyond Technical Skills.",

        "about-cta-title": "Interested in working together?",
        "about-cta-description":
            "Feel free to reach out for collaboration, internship opportunities, or conversations.",
        "about-cta-button": "Get in Touch ↗",

        "projects-label": "04 — SELECTED WORK",
        "projects-intro":
            "A collection of projects, experiments, and things I've learned along the way.",

        "filter-all": "All",
        "filter-ai": "AI / Machine Learning",
        "filter-web": "Web Development",
        "filter-design": "UI/UX Design",

        "detail-parking":
            "A group academic project exploring and evaluating YOLO models for parking management.",
        "role-parking":
            "My contribution: Model exploration and evaluation.",

        "detail-siakadu":
            "A group project developing an academic learning website inspired by SIAKADU.",
        "role-siakadu":
            "My contribution: Frontend development.",

        "detail-face":
            "A group digital image processing project using Haar Cascade for face detection.",
        "role-face":
            "My contribution: Baseline development.",

        "detail-oishigiri":
            "A group entrepreneurship project designing a food marketplace for local businesses.",
        "role-oishigiri":
            "My contribution: UI/UX design and logo.",

        "detail-cropping":
            "A research project comparing smart cropping models and exploring additional features.",
        "role-cropping":
            "My contribution: Model comparison and feature development.",

        "project-cta-title":
            "Have an interesting project in mind?",
        "project-cta-description":
            "I'm always interested in learning, collaborating, and exploring new ideas.",
        "project-cta-button":
            "Get in Touch ↗",

        "contact-label": "LET'S CONNECT",
        "contact-intro":
            "Have a question, an opportunity, or just want to say hello? I'd love to hear from you.",

        "contact-info-label": "CONTACT INFORMATION",
        "contact-info-title": "Let's start a conversation.",
        "contact-info-description":
            "Feel free to contact me for collaboration, internship opportunities, or professional discussions.",

        "form-label": "SEND A MESSAGE",
        "form-title": "Drop me a message.",
        "form-name-label": "Your Name",
        "form-email-label": "Your Email",
        "form-subject-label": "Subject",
        "form-message-label": "Your Message",
        "form-submit": "Send Message ↗",
        "form-note":
            "This form will open your email application.",

        "closing-title":
            "Thanks for visiting my portfolio.",
        "closing-description":
            "I look forward to connecting with you."
    }
};

function changeLanguage(language) {

    localStorage.setItem("portfolioLanguage", language);

    currentLanguage = language;

    document.querySelectorAll("[data-id]").forEach(element => {

        const key = element.getAttribute("data-id");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });

    languageBtn.textContent =
        language === "ID" ? "ID / EN" : "EN / ID";

    document.documentElement.lang =
        language === "ID" ? "id" : "en";
}

changeLanguage(currentLanguage);

languageBtn.addEventListener("click", () => {

    const newLanguage =
        currentLanguage === "ID" ? "EN" : "ID";

    changeLanguage(newLanguage);

});

// =========================
// 2. MOBILE NAVIGATION
// =========================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/* =========================
   3. PROJECT FILTER
========================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-page-grid .project-card");

const projectCount =
    document.getElementById("projectCount");


function filterProjects(category) {

    let visibleProjects = 0;

    projectCards.forEach(card => {

        const cardCategory =
            card.getAttribute("data-category");

        const shouldShow =
            category === "all" ||
            cardCategory === category;

        card.classList.toggle("hidden", !shouldShow);

        if (shouldShow) {
            visibleProjects++;
        }

    });

    if (projectCount) {
        projectCount.textContent =
            `Showing ${visibleProjects} projects`;
    }

}

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category =
            button.getAttribute("data-filter");

        // Ubah tombol yang aktif
        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        // Tampilkan proyek sesuai kategori
        filterProjects(category);

    });

});

/* =========================
   CONTACT FORM
========================= */


// Tutup menu setelah link diklik

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});