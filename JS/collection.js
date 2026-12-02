const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("searchInput");

const favoriteButtons = document.querySelectorAll(".favorite-btn");
const favoritesFilter = document.getElementById("favoritesFilter");
const favoritesCount = document.getElementById("favoritesCount");

const noResults = document.getElementById("noResults");

let currentFilter = "all";
let showFavoritesOnly = false;

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();

  let visibleProducts = 0;

  productCards.forEach((card) => {
    const category = card.dataset.category;
    const productName = card.querySelector("h3").textContent.toLowerCase();

    const matchesCategory =
      currentFilter === "all" || category === currentFilter;

    const matchesSearch = productName.includes(searchText);

    const isFavorite = card
      .querySelector(".favorite-btn")
      .classList.contains("active");

    const matchesFavorites = !showFavoritesOnly || isFavorite;

    if (matchesCategory && matchesSearch && matchesFavorites) {
      card.style.display = "block";
      visibleProducts++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.style.display = visibleProducts === 0 ? "block" : "none";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    filterProducts();
  });
});

searchInput.addEventListener("input", filterProducts);

favoriteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");

    if (button.classList.contains("active")) {
      button.textContent = "♥";
    } else {
      button.textContent = "♡";
    }

    updateFavoritesCount();
    filterProducts();
  });
});

function updateFavoritesCount() {
  const totalFavorites = document.querySelectorAll(
    ".favorite-btn.active",
  ).length;

  favoritesCount.textContent = totalFavorites;
}

favoritesFilter.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;

  favoritesFilter.classList.toggle("active");

  filterProducts();
});
