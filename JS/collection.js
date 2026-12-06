/* =================================
   THELB COLLECTION
================================= */

/* =================================
   PRODUCT DATA
================================= */

const products = [
  {
    id: "novaro-sofa",
    name: "Novaro Sofa",
    category: "sofas",
    image: "images/furniture/novaro-sofa.jpg",
    price: "€1,650",
    description:
      "A contemporary statement sofa designed to bring warmth, comfort and character to your living space.",
    material: "Textured upholstery and solid wood frame",
    dimensions: "220 × 95 × 82 cm",
  },
  {
    id: "retro-sofa",
    name: "Retro Two-Seater Sofa",
    category: "sofas",
    image: "images/furniture/retro-sofa.jpg",
    price: "€1,280",
    description:
      "A relaxed two-seater inspired by timeless retro design, with soft lines and inviting proportions.",
    material: "Upholstery and wooden legs",
    dimensions: "180 × 88 × 78 cm",
  },
  {
    id: "forma-chair",
    name: "Forma Lounge Chair",
    category: "chairs",
    image: "images/furniture/forma-chair.jpg",
    price: "€680",
    description:
      "A refined lounge chair that combines clean lines with a comfortable, sculptural silhouette.",
    material: "Wood and upholstered fabric",
    dimensions: "78 × 76 × 82 cm",
  },
  {
    id: "mid-century-chair",
    name: "Mid-Century Lounge Chair",
    category: "chairs",
    image: "images/furniture/mid-century-chair.jpg",
    price: "€790",
    description:
      "A classic-inspired lounge chair with a distinctive profile and a warm, timeless feel.",
    material: "Solid wood and fabric upholstery",
    dimensions: "75 × 80 × 84 cm",
  },
  {
    id: "boucle-armchair",
    name: "Bouclé Armchair",
    category: "chairs",
    image: "images/furniture/boucle-armchair.jpg",
    price: "€860",
    description:
      "A soft, welcoming armchair with a rounded silhouette and tactile bouclé texture.",
    material: "Bouclé upholstery and wood frame",
    dimensions: "82 × 79 × 76 cm",
  },
  {
    id: "sculptural-chair",
    name: "Sculptural Dining Chair",
    category: "chairs",
    image: "images/furniture/sculptural-chair.jpg",
    price: "€540",
    description:
      "An expressive dining chair that adds an architectural touch to a dining area.",
    material: "Moulded frame and upholstered seat",
    dimensions: "54 × 56 × 78 cm",
  },
  {
    id: "industrial-chair",
    name: "Industrial Metal Chair",
    category: "chairs",
    image: "images/furniture/industrial-chair.jpg",
    price: "€420",
    description:
      "A practical chair with a bold industrial character and a simple, functional shape.",
    material: "Metal frame and finished seat",
    dimensions: "48 × 52 × 82 cm",
  },
  {
    id: "coffee-table",
    name: "Atelier Coffee Table",
    category: "tables",
    image: "images/furniture/coffee-table.jpg",
    price: "€520",
    description:
      "A versatile coffee table with balanced proportions, designed to anchor a living room.",
    material: "Wood",
    dimensions: "110 × 60 × 40 cm",
  },
  {
    id: "travertine-table",
    name: "Travertine Side Table",
    category: "tables",
    image: "images/furniture/travertine-table.jpg",
    price: "€460",
    description:
      "A sculptural side table with natural stone character and a calm, understated presence.",
    material: "Travertine stone",
    dimensions: "45 × 45 × 50 cm",
  },
  {
    id: "lighting",
    name: "Arc Floor Lamp",
    category: "lighting",
    image: "images/furniture/lighting.jpg",
    price: "€290",
    description:
      "A graceful floor lamp that brings soft ambient lighting and a distinctive shape to a room.",
    material: "Metal and fabric shade",
    dimensions: "40 × 40 × 175 cm",
  },
  {
    id: "industrial-pendant",
    name: "Industrial Pendant Light",
    category: "lighting",
    image: "images/furniture/industrial-pendant.jpg",
    price: "€350",
    description:
      "A statement pendant light with an industrial-inspired finish, ideal above a dining table.",
    material: "Metal",
    dimensions: "38 cm diameter",
  },
  {
    id: "ceramic-vase",
    name: "Organic Ceramic Vase",
    category: "decor",
    image: "images/furniture/ceramic-vase.jpg",
    price: "€95",
    description:
      "An organic decorative vase that adds a subtle artistic detail to shelves and tabletops.",
    material: "Hand-finished ceramic",
    dimensions: "24 × 18 cm",
  },
  {
    id: "abstract-sculpture",
    name: "Abstract Sculpture",
    category: "decor",
    image: "images/furniture/abstract-sculpture.jpg",
    price: "€180",
    description:
      "A contemporary decorative sculpture designed to bring texture and visual interest to a space.",
    material: "Decorative stone composite",
    dimensions: "30 × 18 × 12 cm",
  },
];

/* =================================
   ELEMENTS
================================= */

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

const favoritesFilter = document.getElementById("favoritesFilter");
const favoritesCount = document.getElementById("favoritesCount");
const noResults = document.getElementById("noResults");

const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const modalMaterial = document.getElementById("modalMaterial");
const modalDimensions = document.getElementById("modalDimensions");
const modalFavorite = document.getElementById("modalFavorite");

/* =================================
   STATE
================================= */

let currentFilter = "all";
let showFavoritesOnly = false;
let activeProduct = null;
let previousFocus = null;

const favorites = new Set();

/* =================================
   RENDER PRODUCTS
================================= */

function renderProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      currentFilter === "all" || product.category === currentFilter;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    const matchesFavorites = !showFavoritesOnly || favorites.has(product.id);

    return matchesCategory && matchesSearch && matchesFavorites;
  });

  productGrid.innerHTML = filteredProducts
    .map((product) => {
      const isFavorite = favorites.has(product.id);

      return `
        <article class="product-card" data-product="${product.id}">
          <div class="product-image">
            <img
              src="${product.image}"
              alt="${product.name}"
              loading="lazy"
            />

            <button
              class="favorite-btn ${isFavorite ? "active" : ""}"
              data-favorite="${product.id}"
              aria-label="${isFavorite ? "Remove from" : "Add to"} favorites"
              aria-pressed="${isFavorite}"
            >
              ${isFavorite ? "♥" : "♡"}
            </button>
          </div>

          <div class="product-info">
            <p>${product.category.toUpperCase()}</p>
            <h3>${product.name}</h3>
            <span>${product.price}</span>

            <button
              class="product-details-trigger"
              data-details="${product.id}"
            >
              View Details
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  noResults.hidden = filteredProducts.length !== 0;

  updateFavoritesCount();
}

/* =================================
   FAVORITES
================================= */

function updateFavoritesCount() {
  favoritesCount.textContent = favorites.size;
}

function toggleFavorite(productId) {
  if (favorites.has(productId)) {
    favorites.delete(productId);
  } else {
    favorites.add(productId);
  }

  renderProducts();

  if (activeProduct && activeProduct.id === productId) {
    updateModalFavorite();
  }
}

/* =================================
   PRODUCT DETAILS MODAL
================================= */

function openProductModal(productId, trigger) {
  const product = products.find((item) => item.id === productId);

  if (!product) return;

  activeProduct = product;
  previousFocus = trigger;

  modalImage.src = product.image;
  modalImage.alt = product.name;

  modalCategory.textContent = product.category.toUpperCase();
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.price;
  modalDescription.textContent = product.description;
  modalMaterial.textContent = product.material;
  modalDimensions.textContent = product.dimensions;

  updateModalFavorite();

  productModal.classList.add("show");
  productModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  closeModal.focus();
}

function updateModalFavorite() {
  if (!activeProduct) return;

  const isFavorite = favorites.has(activeProduct.id);

  modalFavorite.textContent = isFavorite
    ? "♥ Added to Favorites"
    : "♡ Add to Favorites";

  modalFavorite.classList.toggle("active", isFavorite);
}

function hideProductModal() {
  productModal.classList.remove("show");
  productModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  activeProduct = null;

  if (previousFocus) {
    previousFocus.focus();
    previousFocus = null;
  }
}

/* =================================
   PRODUCT GRID EVENTS
================================= */

productGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");

  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
    return;
  }

  if (detailsButton) {
    openProductModal(detailsButton.dataset.details, detailsButton);
  }
});

/* =================================
   CATEGORY FILTERS
================================= */

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    renderProducts();
  });
});

/* =================================
   SEARCH
================================= */

searchInput.addEventListener("input", renderProducts);

/* =================================
   FAVORITES FILTER
================================= */

favoritesFilter.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;

  favoritesFilter.classList.toggle("active", showFavoritesOnly);

  renderProducts();
});

/* =================================
   MODAL EVENTS
================================= */

modalFavorite.addEventListener("click", () => {
  if (!activeProduct) return;

  toggleFavorite(activeProduct.id);
});

closeModal.addEventListener("click", hideProductModal);

productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    hideProductModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && productModal.classList.contains("show")) {
    hideProductModal();
  }
});

/* =================================
   INITIALIZE
================================= */

renderProducts();
