// UD ARCHITECTS & INTERIORS
// Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // 1. Smooth Page Fade-In
    requestAnimationFrame(() => {
        document.body.classList.add("page-loaded");
    });

    // Smooth Page Fade-Out on Internal Navigation
    document.querySelectorAll("a[href]").forEach(link => {
        const href = link.getAttribute("href");
        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            href.startsWith("http") ||
            link.target === "_blank"
        ) {
            return;
        }

        link.addEventListener("click", (e) => {
            e.preventDefault();
            document.body.classList.add("page-exiting");
            setTimeout(() => {
                window.location.href = href;
            }, 320);
        });
    });

    // Fix Safari/Chrome back-button cache freeze
    window.addEventListener("pageshow", (e) => {
        if (e.persisted) {
            document.body.classList.remove("page-exiting");
            document.body.classList.add("page-loaded");
        }
    });

    // 2. Mobile Navigation
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 3. Scroll Reveal
    const revealElements = document.querySelectorAll(".scroll-reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add("visible"));
    }

    // 4. Portfolio Category Filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    if (filterButtons.length && galleryItems.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                filterButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.dataset.filter;
                galleryItems.forEach(item => {
                    const category = item.dataset.category;
                    if (filter === "all" || category === filter) {
                        item.classList.remove("hidden");
                    } else {
                        item.classList.add("hidden");
                    }
                });
            });
        });
    }

    // 5. Lightbox Gallery Viewer
    const lightbox = document.getElementById("lightbox");
    if (lightbox && galleryItems.length) {
        const lbImg = document.getElementById("lightboxImg");
        const lbTitle = document.getElementById("lightboxTitle");
        const lbDesc = document.getElementById("lightboxDesc");
        const lbClose = document.getElementById("lightboxClose");
        const lbPrev = document.getElementById("lightboxPrev");
        const lbNext = document.getElementById("lightboxNext");
        let currentIndex = 0;

        const getVisibleItems = () =>
            Array.from(galleryItems).filter(item => !item.classList.contains("hidden"));

        const openLightbox = (index) => {
            const visible = getVisibleItems();
            if (!visible.length) return;
            currentIndex = (index + visible.length) % visible.length;
            const target = visible[currentIndex];
            const img = target.querySelector("img");

            lbImg.src = img.src;
            lbImg.alt = img.alt;
            lbTitle.textContent = target.dataset.title || "";
            lbDesc.textContent = target.dataset.details || "";
            lightbox.classList.add("open");
            document.body.style.overflow = "hidden";
        };

        const closeLightbox = () => {
            lightbox.classList.remove("open");
            document.body.style.overflow = "";
        };

        galleryItems.forEach(item => {
            item.addEventListener("click", () => {
                const visible = getVisibleItems();
                const idx = visible.indexOf(item);
                openLightbox(idx);
            });
        });

        lbClose?.addEventListener("click", closeLightbox);
        lbPrev?.addEventListener("click", () => openLightbox(currentIndex - 1));
        lbNext?.addEventListener("click", () => openLightbox(currentIndex + 1));

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener("keydown", (e) => {
            if (!lightbox.classList.contains("open")) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
            if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
        });
    }

    // 6. Contact Form -> Direct WhatsApp Inquiry
    const inquiryForm = document.getElementById("inquiryForm");
    if (inquiryForm) {
        inquiryForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("clientName").value.trim();
            const phone = document.getElementById("clientPhone").value.trim();
            const service = document.getElementById("projectType").value;
            const location = document.getElementById("projectLocation").value.trim();
            const message = document.getElementById("projectMessage").value.trim();

            // Replace with your friend's real 10-digit Indian WhatsApp number (with 91 prefix, no +)
            const studioWhatsApp = "919876543210";

            const text =
                `Hello UD Architects & Interiors,%0A%0A` +
                `*New Project Inquiry*%0A` +
                `*Name:* ${encodeURIComponent(name)}%0A` +
                `*Phone:* ${encodeURIComponent(phone)}%0A` +
                `*Service:* ${encodeURIComponent(service)}%0A` +
                `*Location:* ${encodeURIComponent(location || "Not specified")}%0A` +
                `*Brief:* ${encodeURIComponent(message)}`;

            const status = document.getElementById("formStatus");
            if (status) {
                status.textContent = "Opening WhatsApp with your project brief...";
            }

            window.open(`https://wa.me/${studioWhatsApp}?text=${text}`, "_blank");
        });
    }
});