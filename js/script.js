
// PHISHGUARD - MAIN JAVASCRIPT FILE

document.addEventListener("DOMContentLoaded", function () {

    // Select all navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    // Select all sections connected to navigation links
    const sections = document.querySelectorAll(
        "#intro, #email, #websites, #social, #examples, #safety, #quiz"
    );

    // Highlight the active navigation link
    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    }

    // Update navigation when scrolling
    window.addEventListener("scroll", updateActiveLink);

    // Run once when the page loads
    updateActiveLink();

    console.log("PhishGuard website loaded successfully!");
});
