
const favouritesGrid = document.getElementById("favouritesGrid");
const emptyMessage = document.getElementById("emptyMessage");

// Display all saved guides
function displayFavourites() {
    const favourites = getFavourites();

    favouritesGrid.innerHTML = "";

    if (favourites.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    favourites.forEach(guide => {
        const card = document.createElement("article");

        card.className = "guide-card";

        const title = document.createElement("h2");
        title.textContent = guide.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + guide.category;

        const description = document.createElement("p");
        description.textContent = guide.description;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove Favourite";

        removeButton.addEventListener("click", () => {
            removeFavourite(guide.id);
            displayFavourites();
        });
 
        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(description);
        card.appendChild(removeButton);

        favouritesGrid.appendChild(card);
    });
}

// Load favourites when page opens
displayFavourites();
