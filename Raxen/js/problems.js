
const problemSearch = document.getElementById("problemSearch");
const categoryFilter = document.getElementById("categoryFilter");
const problemCards = document.querySelectorAll(".guide-card");
const noResults = document.getElementById("noResults");

function filterProblems() {
    const searchText = problemSearch.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    problemCards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else { 
            card.style.display = "none";
        }
    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";
}

problemSearch.addEventListener("input", filterProblems);
categoryFilter.addEventListener("change", filterProblems);
