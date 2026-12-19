// RAXEN responsive mobile navigation

document.addEventListener("DOMContentLoaded", function () {
    const headers = document.querySelectorAll(".main-header");

    headers.forEach(function (header) {
        const menuToggle = header.querySelector(".menu-toggle");
        const navLinks = header.querySelector(".nav-links");

        if (!menuToggle || !navLinks) {
            console.warn("RAXEN navigation: menu button or links not found.");
            return;
        }

        function closeMenu() {
            navLinks.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
            menuToggle.textContent = "☰";
        }

        function toggleMenu() {
            const isOpen = navLinks.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
            menuToggle.textContent = isOpen ? "×" : "☰";
        }

        menuToggle.addEventListener("click", toggleMenu);

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        document.addEventListener("click", function (event) {
            if (!header.contains(event.target)) {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    });
});
