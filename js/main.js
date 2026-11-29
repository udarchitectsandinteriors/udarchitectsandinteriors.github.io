
// UD ARCHITECTS & INTERIORS
// Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // Close menu after clicking a link
        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }

    // Scroll reveal for future sections
    const revealElements = document.querySelectorAll(".scroll-reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => observer.observe(element));

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }

});
