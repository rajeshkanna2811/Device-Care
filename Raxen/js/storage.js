
const STORAGE_KEY = "raxen_favourites";

// Get all saved favourites
function getFavourites() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Save a guide to favourites
function addFavourite(guide) {
    const favourites = getFavourites();

    const alreadyExists = favourites.some(
        item => item.id === guide.id 
    );

    if (alreadyExists) {
        return false;
    }

    favourites.push(guide);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favourites) 
    );

    return true;
}

// Remove a guide from favourites
function removeFavourite(id) {
    const favourites = getFavourites();

    const updatedFavourites = favourites.filter(
        item => item.id !== id
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedFavourites)
    );
}

// Check whether a guide is already saved
function isFavourite(id) {
    return getFavourites().some(
        item => item.id === id
    );
}
