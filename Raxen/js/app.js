
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const searchTerm = searchInput.value.trim();

        if (searchTerm === "") {
            searchMessage.textContent = "Please enter a problem to search.";
            return;
        }

        window.location.href =
            `pages/problems.html?search=${encodeURIComponent(searchTerm)}`;
    });
}
function saveGuide(id, title, category, description) {
    const guide = {
        id,
        title,
        category,  
        description
    };

    const saved = addFavourite(guide);

    if (saved) {
        alert("Guide added to favourites!");
    } else {
        alert("This guide is already in favourites.");
    }
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}
