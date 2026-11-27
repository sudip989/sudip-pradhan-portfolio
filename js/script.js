
// ============================================
// SUDIP PRADHAN - DEVELOPER PORTFOLIO
// MAIN JAVASCRIPT
// ============================================


// ============================================
// 1. GLOBAL SETTINGS
// ============================================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const canUseMouse = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;


// ============================================
// 2. CUSTOM CURSOR
// ============================================

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

if (canUseMouse && !prefersReducedMotion && cursorDot && cursorOutline) {

    let mouseX = 0;
    let mouseY = 0;

    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    let cursorFrame = null;

    function animateCursor() {
        if (document.hidden) {
            cursorFrame = null;
            return;
        }

        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        cursorFrame = requestAnimationFrame(animateCursor);
    }

    function handleCursorVisibility() {
        if (document.hidden) {
            if (cursorFrame !== null) {
                cancelAnimationFrame(cursorFrame);
                cursorFrame = null;
            }
            return;
        }

        if (cursorFrame === null) {
            cursorFrame = requestAnimationFrame(animateCursor);
        }
    }

    handleCursorVisibility();

    document.addEventListener(
        "visibilitychange",
        handleCursorVisibility
    );

    document.querySelectorAll("a, button, .project-card").forEach((element) => {

        element.addEventListener("mouseenter", () => {
            cursorOutline.classList.add("cursor-hover");
        });

        element.addEventListener("mouseleave", () => {
            cursorOutline.classList.remove("cursor-hover");
        });

    });
}


// ============================================
// 3. PARTICLE BACKGROUND
// ============================================

const particleCanvas = document.querySelector("#particles");

if (particleCanvas && !prefersReducedMotion) {

    const ctx = particleCanvas.getContext("2d");

    if (ctx) {

        let particles = [];
        let animationFrame = null;

        let canvasWidth = 0;
        let canvasHeight = 0;

        let particleCount = window.innerWidth < 768 ? 28 : 60;

        const connectionDistance = 120;

        let isAnimating = false;


        // PARTICLE CLASS

        class Particle {

            constructor() {
                this.x = Math.random() * canvasWidth;
                this.y = Math.random() * canvasHeight;

                this.size = Math.random() * 2 + 0.5;

                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
            }

            update() {

                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > canvasWidth) {
                    this.speedX *= -1;
                }

                if (this.y < 0 || this.y > canvasHeight) {
                    this.speedY *= -1;
                }

            }

            draw() {

                ctx.beginPath();

                ctx.arc(
                    this.x,
                    this.y,
                    this.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = "rgba(0, 229, 255, 0.65)";
                ctx.fill();

            }

        }


        // RESIZE CANVAS

        function resizeParticleCanvas() {

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            canvasWidth = window.innerWidth;
            canvasHeight = window.innerHeight;

            particleCanvas.width = canvasWidth * pixelRatio;
            particleCanvas.height = canvasHeight * pixelRatio;

            particleCanvas.style.width = `${canvasWidth}px`;
            particleCanvas.style.height = `${canvasHeight}px`;

            ctx.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );

            particleCount = window.innerWidth < 768 ? 28 : 60;

            particles = Array.from(
                { length: particleCount },
                () => new Particle()
            );

        }


        // CONNECT PARTICLES

        function connectParticles() {

            for (let i = 0; i < particles.length; i++) {

                for (let j = i + 1; j < particles.length; j++) {

                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;

                    const distance = Math.sqrt(
                        dx * dx + dy * dy
                    );

                    if (distance < connectionDistance) {

                        const opacity =
                            1 - distance / connectionDistance;

                        ctx.beginPath();

                        ctx.moveTo(
                            particles[i].x,
                            particles[i].y
                        );

                        ctx.lineTo(
                            particles[j].x,
                            particles[j].y
                        );

                        ctx.strokeStyle =
                            `rgba(0, 229, 255, ${opacity * 0.15})`;

                        ctx.lineWidth = 0.7;

                        ctx.stroke();

                    }

                }

            }

        }


        // ANIMATE PARTICLES

        function animateParticles() {

            if (document.hidden || isAnimating) return;

            isAnimating = true;

            const renderFrame = () => {

                if (document.hidden) {

                    isAnimating = false;
                    animationFrame = null;

                    return;

                }

                ctx.clearRect(
                    0,
                    0,
                    canvasWidth,
                    canvasHeight
                );

                particles.forEach((particle) => {
                    particle.update();
                    particle.draw();
                });

                connectParticles();

                animationFrame = requestAnimationFrame(renderFrame);

            };

            renderFrame();

        }


        // PAUSE ANIMATION

        function pauseParticles() {

            if (animationFrame !== null) {

                cancelAnimationFrame(animationFrame);
                animationFrame = null;

            }

            isAnimating = false;

        }


        // HANDLE TAB VISIBILITY

        function handleParticleVisibility() {

            if (document.hidden) {
                pauseParticles();
            } else {
                animateParticles();
            }

        }


        // INITIALIZE PARTICLES

        resizeParticleCanvas();
        animateParticles();

        window.addEventListener(
            "resize",
            resizeParticleCanvas,
            { passive: true }
        );

        document.addEventListener(
            "visibilitychange",
            handleParticleVisibility
        );

    }

}


// ============================================
// 4. NAVBAR SCROLL EFFECT
// ============================================

const navbar = document.querySelector(".navbar");

function updateNavbar() {

    if (!navbar) return;

    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

}

window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
);

updateNavbar();


// ============================================
// 5. MOBILE NAVIGATION
// ============================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ============================================
// 6. GSAP ANIMATIONS
// ============================================

if (
    typeof gsap !== "undefined" &&
    typeof ScrollTrigger !== "undefined" &&
    !prefersReducedMotion
) {

    gsap.registerPlugin(ScrollTrigger);


    // ----------------------------------------
    // HERO ANIMATION
    // ----------------------------------------

    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    heroTimeline

        .from(".hero-content", {
            y: 35,
            duration: 1,
            opacity: 0
        })

        .from(".hero-decoration", {
            scale: 0.85,
            duration: 1.2,
            opacity: 0
        }, "-=0.6")

        .from(".hero-footer", {
            y: 15,
            duration: 0.7,
            opacity: 0
        }, "-=0.5");


    // ----------------------------------------
    // ORBIT ANIMATION
    // ----------------------------------------

    gsap.to(".orbit-one", {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none"
    });

    gsap.to(".orbit-two", {
        rotation: -360,
        duration: 35,
        repeat: -1,
        ease: "none"
    });


    // ----------------------------------------
    // SECTION REVEAL ANIMATION
    // ----------------------------------------

    const revealGroups = [

        ".about-content",
        ".education-card",
        ".about-visual",

        ".skill-card",

        ".project-card",

        ".experience-card",

        ".research-card",

        ".hobby-card",

        ".certification-card",

        ".contact-card",

        ".footer"

    ];


    revealGroups.forEach((selector) => {

        const elements = document.querySelectorAll(selector);

        if (!elements.length) return;

        elements.forEach((element, index) => {

            gsap.fromTo(

                element,

                {
                    y: 30,
                    opacity: 0
                },

                {
                    y: 0,
                    opacity: 1,

                    duration: 0.7,

                    delay: Math.min(index * 0.08, 0.32),

                    ease: "power2.out",

                    immediateRender: false,

                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                        once: true
                    }

                }

            );

        });

    });


    // ----------------------------------------
    // SCROLL REFRESH
    // ----------------------------------------

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    if (document.fonts && document.fonts.ready) {

        document.fonts.ready.then(() => {
            ScrollTrigger.refresh();
        });

    }

}


// ============================================
// 7. SMOOTH ANCHOR NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        let targetElement = null;

        try {

            targetElement = document.getElementById(
                decodeURIComponent(targetId.slice(1))
            );

        } catch (error) {

            // Leave malformed or unsupported hash links
            // to the browser.

            return;

        }

        if (!targetElement) return;

        event.preventDefault();

        targetElement.scrollIntoView({

            behavior: prefersReducedMotion ? "auto" : "smooth",

            block: "start"

        });


        // Keyboard accessibility

        if (!targetElement.hasAttribute("tabindex")) {

            targetElement.setAttribute("tabindex", "-1");

        }

        targetElement.focus({
            preventScroll: true
        });


        // Update URL

        window.history.replaceState(
            null,
            "",
            targetId
        );

    });

});


// ============================================
// 8. ACCESSIBILITY SUPPORT
// ============================================

if (prefersReducedMotion) {

    document.documentElement.classList.add("reduce-motion");

}


// ============================================
// 9. CONSOLE MESSAGE
// ============================================

console.log(
    "%cSudip Pradhan | Developer Portfolio",
    "color: #00e5ff; font-size: 16px; font-weight: bold;"
);

console.log(
    "%cThanks for visiting!",
    "color: #7c5cff; font-size: 12px;"
);


// ============================================
// 10. CERTIFICATE PREVIEW FUNCTIONALITY
// ============================================

const certificateModal = document.querySelector("#certificateModal");

const certificateModalImage = document.querySelector(
    "#certificateModalImage"
);

const certificateModalClose = document.querySelector(
    "#certificateModalClose"
);

const certificateButtons = document.querySelectorAll(
    ".certificate-preview-button"
);

let lastFocusedElement = null;

let previousBodyOverflow = "";


// --------------------------------------------
// OPEN CERTIFICATE
// --------------------------------------------

function openCertificate(button) {

    if (!certificateModal || !certificateModalImage) return;

    const imagePath = button.dataset.certificate;

    const imageAlt = button.dataset.alt || "Certificate preview";

    if (!imagePath) return;

    lastFocusedElement = button;

    previousBodyOverflow = document.body.style.overflow;

    certificateModalImage.src = imagePath;

    certificateModalImage.alt = imageAlt;

    certificateModal.classList.add("is-open");

    certificateModal.setAttribute("aria-hidden", "false");

    certificateModal.setAttribute("aria-modal", "true");

    document.body.style.overflow = "hidden";

    if (certificateModalClose) {
        certificateModalClose.focus();
    }

}


// --------------------------------------------
// CLOSE CERTIFICATE
// --------------------------------------------

function closeCertificate() {

    if (!certificateModal || !certificateModalImage) return;

    certificateModal.classList.remove("is-open");

    certificateModal.setAttribute("aria-hidden", "true");

    certificateModal.setAttribute("aria-modal", "false");

    document.body.style.overflow = previousBodyOverflow;

    certificateModalImage.removeAttribute("src");

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }

}


// --------------------------------------------
// CERTIFICATE BUTTON EVENTS
// --------------------------------------------

certificateButtons.forEach((button) => {

    button.addEventListener("click", () => {

        openCertificate(button);

    });

});


// --------------------------------------------
// CLOSE BUTTON EVENT
// --------------------------------------------

if (certificateModalClose) {

    certificateModalClose.addEventListener(
        "click",
        closeCertificate
    );

}


// --------------------------------------------
// CLOSE WHEN CLICKING OUTSIDE THE IMAGE
// --------------------------------------------

if (certificateModal) {

    certificateModal.addEventListener("click", (event) => {

        if (event.target === certificateModal) {

            closeCertificate();

        }

    });

}


// --------------------------------------------
// CLOSE USING ESCAPE KEY
// --------------------------------------------

document.addEventListener("keydown", (event) => {

    if (
        !certificateModal ||
        !certificateModal.classList.contains("is-open")
    ) {
        return;
    }


    // Close with Escape

    if (event.key === "Escape") {

        closeCertificate();

        return;

    }


    // Keep keyboard focus inside the certificate dialog

    if (event.key === "Tab") {

        const focusableElements = certificateModal.querySelectorAll(

            'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'

        );


        if (!focusableElements.length) {

            event.preventDefault();

            certificateModalClose?.focus();

            return;

        }


        const firstElement = focusableElements[0];

        const lastElement = focusableElements[
            focusableElements.length - 1
        ];


        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {

            event.preventDefault();

            lastElement.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {

            event.preventDefault();

            firstElement.focus();

        }

    }

});
