// WAIT FOR HTML TO LOAD
document.addEventListener("DOMContentLoaded", () => {

    // SELECT ALL SECTIONS
    const sections = document.querySelectorAll("section");

    // SELECT NAVIGATION LINKS
    const navLinks = document.querySelectorAll(".nav-links a");

    // REVEAL ANIMATION
    sections.forEach((section) => {
        section.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach((section) => {
        observer.observe(section);
    });


    // ACTIVE NAVIGATION LINK
    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach((section) => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    });


    // AUTOMATIC FOOTER YEAR
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.innerHTML =
            `&copy; ${new Date().getFullYear()} | Aspiring Software Engineer`;
    }

});