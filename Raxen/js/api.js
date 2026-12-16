
const searchInput = document.getElementById("knowledgeSearch");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("knowledgeResults");
const apiStatus = document.getElementById("apiStatus");

const SEARCH_API =
    "https://en.wikipedia.org/w/rest.php/v1/search/page";

const SUMMARY_API =
    "https://en.wikipedia.org/api/rest_v1/page/summary/";

async function searchKnowledge() {
    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        apiStatus.textContent = "Please enter a topic.";
        return;
    }

    searchButton.disabled = true;
    apiStatus.textContent = "Searching...";
    resultsContainer.innerHTML = "";

    try {
        // Search for matching articles
        const searchURL =
            `${SEARCH_API}?q=${encodeURIComponent(searchTerm)}&limit=5`;

        const searchResponse = await fetch(searchURL);

        if (!searchResponse.ok) {
            throw new Error("Search request failed.");
        }

        const searchData = await searchResponse.json();

        if (!searchData.pages || searchData.pages.length === 0) {
            apiStatus.textContent = "No results found.";
            return;
        }

        // Get summaries for matching articles
        const articles = await Promise.all(
            searchData.pages.map(async (page) => {
                try {
                    const summaryURL =
                        SUMMARY_API + encodeURIComponent(page.key);

                    const response = await fetch(summaryURL);

                    if (!response.ok) return null;

                    return await response.json();

                } catch (error) {
                    console.error("Article error:", error);
                    return null;
                }
            })
        );

        const validArticles = articles.filter(
            article => article && article.extract
        );

        if (validArticles.length === 0) {
            apiStatus.textContent = "Could not load article summaries.";
            return;
        }

        validArticles.forEach(article => {
            const card = document.createElement("article");
            card.className = "guide-card";

            const title = document.createElement("h2");
            title.textContent = article.title;

            const description = document.createElement("p");
            description.textContent =
                article.description || "Technology topic";

            const extract = document.createElement("p");
            extract.textContent = article.extract;

            const link = document.createElement("a");
            link.href = article.content_urls.desktop.page;
            link.textContent = "Read Full Article";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(title, description, extract, link);
            resultsContainer.appendChild(card);
        });

        apiStatus.textContent =
            `${validArticles.length} results found.`;

    } catch (error) {
        console.error("API Error:", error);

        apiStatus.textContent =
            "API request failed. Check your internet connection or try again.";

    } finally {
        searchButton.disabled = false;
    }
}

searchButton.addEventListener("click", searchKnowledge);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchKnowledge();
    }
});
