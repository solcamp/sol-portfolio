/* =====================================================
   SOL CAMPBELL PORTFOLIO
   MAIN JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. PRELOADER
    // ==========================================

    const preloader = document.getElementById("preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("loaded");
        }
    }

    // Hide after the page has finished loading.
    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, { once: true });
    }

    // Safety fallback in case something takes too long.
    setTimeout(hidePreloader, 4000);


    // ==========================================
    // 2. MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";

        });

        // Close menu when a navigation link is clicked.
        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "&#9776;";

            });

        });

        // Close menu when clicking outside.
        document.addEventListener("click", event => {

            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = "&#9776;";
            }

        });

    }


    // ==========================================
    // 3. ACTIVE NAVIGATION ON SCROLL
    // ==========================================

    const navLinks = document.querySelectorAll(
        "#navMenu a[href^='#'], .nav-menu a[href^='#'], nav a[href^='#']"
    );

    const sections = document.querySelectorAll("main section[id], body > section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    // ==========================================
    // 4. AUTOMATIC FOOTER YEAR
    // ==========================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 5. PHOTOGRAPHY GALLERY FILTERS
    // ==========================================

    const filterButtons = document.querySelectorAll(
        ".filter-btn[data-filter]"
    );

    const galleryItems = document.querySelectorAll(
        ".gallery-item[data-category]"
    );

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            // Update active filter button.
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Filter gallery images.
            galleryItems.forEach(item => {

                const category = item.dataset.category;

                const shouldShow =
                    selectedFilter === "all" ||
                    category === selectedFilter;

                item.hidden = !shouldShow;

            });

        });

    });


    // ==========================================
    // 6. PHOTOGRAPHY LIGHTBOX
    // ==========================================

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    const galleryButtons = document.querySelectorAll(
        ".gallery-image-button[data-lightbox], [data-lightbox][data-image]"
    );

    let previousFocus = null;

    function openLightbox(button) {

        if (!lightbox || !lightboxImage) return;

        const imagePath = button.dataset.image;
        const caption = button.dataset.caption || "Photography by Sol";

        if (!imagePath) return;

        previousFocus = document.activeElement;

        lightboxImage.src = imagePath;
        lightboxImage.alt = caption;

        if (lightboxCaption) {
            lightboxCaption.textContent = caption;
        }

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (lightboxClose) {
            lightboxClose.focus();
        }

    }

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (lightboxImage) {
            lightboxImage.removeAttribute("src");
        }

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }

    }

    galleryButtons.forEach(button => {

        button.addEventListener("click", () => {
            openLightbox(button);
        });

    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }

    // Close with Escape key.
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            lightbox &&
            lightbox.classList.contains("active")
        ) {
            closeLightbox();
        }

    });


    // ==========================================
    // 7. SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .about-visual, " +
        ".skill-card, .project-card, .featured-project, " +
        ".gallery-item, .journey-item, .social-card, " +
        ".contact-info, .contact-form"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");
            revealObserver.observe(element);

        });

    }


    // ==========================================
    // 8. CONTACT FORM VALIDATION
    // ==========================================

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const phoneInput = document.getElementById("phone");

    // Phone number is mandatory.
    if (phoneInput) {
        phoneInput.required = true;
    }

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (formStatus) {
                formStatus.textContent = "";
            }

            // Check all HTML required fields.
            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                if (formStatus) {
                    formStatus.textContent =
                        "Please complete all required fields.";
                }

                return;

            }

            // Validate phone number.
            if (phoneInput) {

                const phoneDigits = phoneInput.value.replace(/\D/g, "");

                if (phoneDigits.length < 7 || phoneDigits.length > 15) {

                    phoneInput.setCustomValidity(
                        "Please enter a valid phone number."
                    );

                    phoneInput.reportValidity();

                    phoneInput.setCustomValidity("");

                    if (formStatus) {
                        formStatus.textContent =
                            "Please enter a valid phone number.";
                    }

                    return;

                }

            }

            if (formStatus) {

                formStatus.textContent =
                    "Your details are valid. The contact form still needs an email service or backend before messages can be delivered.";

            }

        });

    }


    // ==========================================
    // 9. SMOOTH SCROLL FOR INTERNAL LINKS
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ==========================================
    // 10. BACK TO TOP
    // ==========================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ==========================================
    // 11. IMAGE LOADING
    // ==========================================

    document.querySelectorAll("img").forEach(image => {

        if (!image.hasAttribute("loading")) {
            image.loading = "lazy";
        }

        image.addEventListener("error", () => {
            console.warn("Could not load image:", image.src);
        });

    });


    // ==========================================
    // 12. CONSOLE MESSAGE
    // ==========================================

    console.log(
        "%cSOL CAMPBELL PORTFOLIO",
        "color: #d6ad60; font-size: 20px; font-weight: bold;"
    );

    console.log(
        "%cWeb Developer | Photographer | Creative",
        "color: #ffffff; font-size: 12px;"
    );

});