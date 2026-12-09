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
    options: [
      {
        name: "Colour",
        values: [
          ["Natural Beige", "#d8c5a9"],
          ["Warm Taupe", "#a58b76"],
          ["Chocolate Brown", "#684a3b"],
          ["Olive", "#77765a"],
          ["Terracotta", "#ad684f"],
        ],
      },
      {
        name: "Upholstery",
        values: [
          ["Bouclé", "#ded1bd"],
          ["Linen", "#c9b99f"],
          ["Velvet", "#80604e"],
        ],
      },
    ],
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
    options: [
      {
        name: "Colour",
        values: [
          ["Warm Beige", "#d5c3a9"],
          ["Caramel", "#a87955"],
          ["Olive", "#77765a"],
        ],
      },
      {
        name: "Upholstery",
        values: [
          ["Linen", "#c9b99f"],
          ["Velvet", "#80604e"],
        ],
      },
    ],
  },
  {
    id: "forma-chair",
    name: "Forma Lounge Chair",
    category: "chairs",
    image: "images/furniture/forma-chair.jpg",
    price: "€680",
    description:
      "A refined wooden lounge chair that combines clean lines with a comfortable, sculptural silhouette.",
    material: "Solid wood",
    dimensions: "78 × 76 × 82 cm",
    options: [
      {
        name: "Wood Finish",
        values: [
          ["Natural Oak", "#c9a779"],
          ["Walnut", "#795438"],
          ["Dark Wood", "#3d3028"],
        ],
      },
    ],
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
    options: [
      {
        name: "Wood Finish",
        values: [
          ["Natural Oak", "#c6a77b"],
          ["Walnut", "#76513a"],
          ["Dark Wood", "#40332b"],
        ],
      },
      {
        name: "Upholstery",
        values: [
          ["Cream Fabric", "#e1d5c2"],
          ["Tan Leather", "#a87955"],
          ["Olive Fabric", "#77765a"],
        ],
      },
    ],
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
    options: [
      {
        name: "Colour",
        values: [
          ["Natural Cream", "#e6ddcf"],
          ["Sand", "#c9b99f"],
          ["Olive", "#77765a"],
          ["Terracotta", "#ad684f"],
        ],
      },
    ],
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
    options: [
      {
        name: "Frame Finish",
        values: [
          ["Natural Oak", "#c6a77b"],
          ["Walnut", "#76513a"],
          ["Black", "#383633"],
        ],
      },
      {
        name: "Seat Material",
        values: [
          ["Bouclé", "#ded1bd"],
          ["Linen", "#c9b99f"],
          ["Leather", "#a87955"],
        ],
      },
    ],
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
    options: [
      {
        name: "Metal Finish",
        values: [
          ["Matte Black", "#383633"],
          ["Brushed Steel", "#a7a6a1"],
          ["Olive", "#77765a"],
        ],
      },
    ],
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
    options: [
      {
        name: "Wood Finish",
        values: [
          ["Natural Oak", "#c6a77b"],
          ["Walnut", "#76513a"],
          ["Dark Espresso", "#40332b"],
        ],
      },
    ],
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
    options: [
      {
        name: "Stone Finish",
        values: [
          ["Ivory Travertine", "#e5d8c5"],
          ["Beige Travertine", "#cbb99f"],
          ["Dark Stone", "#81766b"],
        ],
      },
    ],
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
    options: [
      {
        name: "Metal Finish",
        values: [
          ["Brushed Brass", "#b69a62"],
          ["Matte Black", "#383633"],
          ["Chrome", "#bfc0bd"],
        ],
      },
      {
        name: "Shade",
        values: [
          ["Natural Linen", "#ded1bd"],
          ["Warm White", "#eee9df"],
          ["Black", "#383633"],
        ],
      },
    ],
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
    options: [
      {
        name: "Metal Finish",
        values: [
          ["Matte Black", "#383633"],
          ["Brushed Brass", "#b69a62"],
          ["Aged Steel", "#888782"],
        ],
      },
    ],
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
    options: [
      {
        name: "Ceramic Colour",
        values: [
          ["Ivory", "#e7dfd1"],
          ["Sand", "#cbb99f"],
          ["Terracotta", "#ad684f"],
          ["Olive", "#77765a"],
        ],
      },
    ],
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
    options: [
      {
        name: "Finish",
        values: [
          ["Ivory Stone", "#e7dfd1"],
          ["Sandstone", "#cbb99f"],
          ["Bronze", "#80604e"],
        ],
      },
    ],
  },
];

/* =================================
   PRODUCT VARIANT IMAGE MAPPING
================================= */

const productVariantImages = {
  "novaro-sofa": {
    "Natural Beige": {
      Bouclé: "images/furniture/novaro-sofa-beige-boucle.jpg",
      Linen: "images/furniture/novaro-sofa-beige-linen.jpg",
      Velvet: "images/furniture/novaro-sofa-beige-velvet.jpg",
    },
    "Warm Taupe": {
      Bouclé: "images/furniture/novaro-sofa-taupe-boucle.jpg",
      Linen: "images/furniture/novaro-sofa-taupe-linen.jpg",
      Velvet: "images/furniture/novaro-sofa-taupe-velvet.jpg",
    },
    "Chocolate Brown": {
      Bouclé: "images/furniture/novaro-sofa-chocolate-boucle.jpg",
      Linen: "images/furniture/novaro-sofa-chocolate-linen.jpg",
      Velvet: "images/furniture/novaro-sofa-chocolate-velvet.jpg",
    },
    Olive: {
      Bouclé: "images/furniture/novaro-sofa-olive-boucle.jpg",
      Linen: "images/furniture/novaro-sofa-olive-linen.jpg",
      Velvet: "images/furniture/novaro-sofa-olive-velvet.jpg",
    },
    Terracotta: {
      Bouclé: "images/furniture/novaro-sofa-terracotta-boucle.jpg",
      Linen: "images/furniture/novaro-sofa-terracotta-linen.jpg",
      Velvet: "images/furniture/novaro-sofa-terracotta-velvet.jpg",
    },
  },
  "retro-sofa": {
    "Warm Beige": {
      Linen: "images/furniture/retro-sofa-beige-linen.jpg",
      Velvet: "images/furniture/retro-sofa-beige-velvet.jpg",
    },
    Caramel: {
      Linen: "images/furniture/retro-sofa-caramel-linen.jpg",
      Velvet: "images/furniture/retro-sofa-caramel-velvet.jpg",
    },
    Olive: {
      Linen: "images/furniture/retro-sofa-olive-linen.jpg",
      Velvet: "images/furniture/retro-sofa-olive-velvet.jpg",
    },
  },
  "forma-chair": {
    "Natural Oak": "images/furniture/forma-chair-natural-oak.jpg",
    Walnut: "images/furniture/forma-chair-walnut.jpg",
    "Dark Wood": "images/furniture/forma-chair-dark-wood.jpg",
  },
  "mid-century-chair": {
    "Natural Oak": {
      "Cream Fabric":
        "images/furniture/mid-century-chair-natural-oak-cream.jpg",
      "Tan Leather": "images/furniture/mid-century-chair-natural-oak-tan.jpg",
      "Olive Fabric":
        "images/furniture/mid-century-chair-natural-oak-olive.jpg",
    },
    Walnut: {
      "Cream Fabric": "images/furniture/mid-century-chair-walnut-cream.jpg",
      "Tan Leather": "images/furniture/mid-century-chair-walnut-tan.jpg",
      "Olive Fabric": "images/furniture/mid-century-chair-walnut-olive.jpg",
    },
    "Dark Wood": {
      "Cream Fabric": "images/furniture/mid-century-chair-dark-wood-cream.jpg",
      "Tan Leather": "images/furniture/mid-century-chair-dark-wood-tan.jpg",
      "Olive Fabric": "images/furniture/mid-century-chair-dark-wood-olive.jpg",
    },
  },
  "boucle-armchair": {
    "Natural Cream": "images/furniture/boucle-armchair-natural-cream.jpg",
    Sand: "images/furniture/boucle-armchair-sand.jpg",
    Olive: "images/furniture/boucle-armchair-olive.jpg",
    Terracotta: "images/furniture/boucle-armchair-terracotta.jpg",
  },
  "sculptural-chair": {
    "Natural Oak": {
      Bouclé: "images/furniture/sculptural-chair-natural-oak-boucle.jpg",
      Linen: "images/furniture/sculptural-chair-natural-oak-linen.jpg",
      Leather: "images/furniture/sculptural-chair-natural-oak-leather.jpg",
    },
    Walnut: {
      Bouclé: "images/furniture/sculptural-chair-walnut-boucle.jpg",
      Linen: "images/furniture/sculptural-chair-walnut-linen.jpg",
      Leather: "images/furniture/sculptural-chair-walnut-leather.jpg",
    },
    Black: {
      Bouclé: "images/furniture/sculptural-chair-black-boucle.jpg",
      Linen: "images/furniture/sculptural-chair-black-linen.jpg",
      Leather: "images/furniture/sculptural-chair-black-leather.jpg",
    },
  },
  "industrial-chair": {
    "Matte Black": "images/furniture/industrial-chair-matte-black.jpg",
    "Brushed Steel": "images/furniture/industrial-chair-brushed-steel.jpg",
    Olive: "images/furniture/industrial-chair-olive.jpg",
  },
  "coffee-table": {
    "Natural Oak": "images/furniture/atelier-coffee-table-natural-oak.jpg",
    Walnut: "images/furniture/atelier-coffee-table-walnut.jpg",
    "Dark Espresso": "images/furniture/atelier-coffee-table-dark-espresso.jpg",
  },
  "travertine-table": {
    "Ivory Travertine": "images/furniture/travertine-side-table-ivory.jpg",
    "Beige Travertine": "images/furniture/travertine-side-table-beige.jpg",
    "Dark Stone": "images/furniture/travertine-side-table-dark-stone.jpg",
  },
  lighting: {
    "Brushed Brass": {
      "Natural Linen":
        "images/furniture/arc-floor-lamp-brass-natural-linen.jpg",
      "Warm White": "images/furniture/arc-floor-lamp-brass-warm-white.jpg",
      Black: "images/furniture/arc-floor-lamp-brass-black.jpg",
    },
    "Matte Black": {
      "Natural Linen":
        "images/furniture/arc-floor-lamp-black-natural-linen.jpg",
      "Warm White": "images/furniture/arc-floor-lamp-black-warm-white.jpg",
      Black: "images/furniture/arc-floor-lamp-black-black.jpg",
    },
    Chrome: {
      "Natural Linen":
        "images/furniture/arc-floor-lamp-chrome-natural-linen.jpg",
      "Warm White": "images/furniture/arc-floor-lamp-chrome-warm-white.jpg",
      Black: "images/furniture/arc-floor-lamp-chrome-black.jpg",
    },
  },
  "industrial-pendant": {
    "Matte Black": "images/furniture/industrial-pendant-light-matte-black.jpg",
    "Brushed Brass":
      "images/furniture/industrial-pendant-light-brushed-brass.jpg",
    "Aged Steel": "images/furniture/industrial-pendant-light-aged-steel.jpg",
  },
  "ceramic-vase": {
    Ivory: "images/furniture/organic-vase-ivory.jpg",
    Sand: "images/furniture/organic-vase-sand.jpg",
    Terracotta: "images/furniture/organic-vase-terracotta.jpg",
    Olive: "images/furniture/organic-vase-olive.jpg",
  },
  "abstract-sculpture": {
    "Ivory Stone": "images/furniture/abstract-sculpture-ivory-stone.jpg",
    Sandstone: "images/furniture/abstract-sculpture-sandstone.jpg",
    Bronze: "images/furniture/abstract-sculpture-bronze.jpg",
  },
};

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
const modalAddToCart = document.getElementById("modalAddToCart");

const productCustomization = document.getElementById("productCustomization");
const customizationOptions = document.getElementById("customizationOptions");
const customizationNote = document.getElementById("customizationNote");

/* =================================
   STATE
================================= */

let currentFilter = "all";
let showFavoritesOnly = false;
let activeProduct = null;
let previousFocus = null;
let currentSelections = {};

const favorites = new Set();

const storageKey = "thelb-product-customizations";
const cartStorageKey = "thelb-shopping-cart";

/* =================================
   PRICE HELPERS
================================= */

function getProductPrice(price) {
  return Number(price.replace(/[^\d.-]/g, ""));
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(price);
}

/* =================================
   CART STORAGE
================================= */

function loadCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(cartStorageKey));
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    updateCartCount();
    return true;
  } catch (error) {
    console.error("Could not save cart:", error);
    return false;
  }
}

function updateCartCount() {
  const cart = loadCart();
  const count = cart.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0,
  );

  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = count;
  });
}

/* =================================
   ADD TO CART
================================= */

function addToCart(product, selections) {
  const cart = loadCart();
  const selectedOptions = { ...selections };

  const existingItem = cart.find((item) => {
    return (
      item.productId === product.id &&
      JSON.stringify(item.options) === JSON.stringify(selectedOptions)
    );
  });

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      cartId:
        product.id +
        "-" +
        Date.now() +
        "-" +
        Math.random().toString(36).slice(2, 8),
      productId: product.id,
      name: product.name,
      image: getImageForSelections(product, selectedOptions),
      price: getProductPrice(product.price),
      priceLabel: product.price,
      quantity: 1,
      options: selectedOptions,
    });
  }

  if (!saveCart(cart)) {
    alert("Your item could not be added. Please try again.");
    return;
  }

  if (modalAddToCart && activeProduct?.id === product.id) {
    const originalText = "Add to Cart";
    modalAddToCart.textContent = "Added to Cart ✓";
    modalAddToCart.disabled = true;

    setTimeout(() => {
      modalAddToCart.textContent = originalText;
      modalAddToCart.disabled = false;
    }, 1200);
  }
}

function getImageForSelections(product, selections) {
  let imagePath = productVariantImages[product.id];

  if (!imagePath) return product.image;

  for (const group of product.options) {
    imagePath = imagePath?.[selections[group.name]];
    if (!imagePath) return product.image;
  }

  return typeof imagePath === "string" ? imagePath : product.image;
}

/* =================================
   CUSTOMIZATION STORAGE
================================= */

function getDefaultSelections(product) {
  const selections = {};

  product.options.forEach((group) => {
    selections[group.name] = group.values[0][0];
  });

  return selections;
}

function loadAllCustomizations() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch (error) {
    return {};
  }
}

function getProductSelections(product) {
  const saved = loadAllCustomizations();
  const defaults = getDefaultSelections(product);
  const stored = saved[product.id] || {};
  const selections = { ...defaults };

  product.options.forEach((group) => {
    const savedValue = stored[group.name];
    const validValue = group.values.some(([value]) => value === savedValue);

    if (validValue) selections[group.name] = savedValue;
  });

  return selections;
}

function saveProductSelections() {
  if (!activeProduct) return;

  const allCustomizations = loadAllCustomizations();
  allCustomizations[activeProduct.id] = { ...currentSelections };

  try {
    localStorage.setItem(storageKey, JSON.stringify(allCustomizations));
    customizationNote.textContent =
      "Your selected options have been saved for your design.";
  } catch (error) {
    customizationNote.textContent =
      "Your selection could not be saved in this browser.";
    console.error("Could not save customization:", error);
  }
}

/* =================================
   PRODUCT IMAGES
================================= */

function getProductVariantImage() {
  if (!activeProduct) return "";
  return getImageForSelections(activeProduct, currentSelections);
}

function updateProductImage() {
  if (!activeProduct) return;

  const imagePath = getProductVariantImage();

  modalImage.onerror = () => {
    modalImage.onerror = null;
    modalImage.src = activeProduct.image;
    customizationNote.textContent =
      "Your options are saved, but this variant photo could not be loaded. Check its filename.";
  };

  modalImage.src = imagePath;
  modalImage.alt = activeProduct.name;

  customizationNote.textContent =
    "Your selected options will be saved for your design.";
}

/* =================================
   CUSTOMIZATION DISPLAY
================================= */

function renderCustomization(product) {
  if (!product.options || product.options.length === 0) {
    productCustomization.hidden = true;
    return;
  }

  productCustomization.hidden = false;

  customizationOptions.innerHTML = product.options
    .map((group, groupIndex) => {
      const selectedValue = currentSelections[group.name];

      const buttons = group.values
        .map(([value, swatch]) => {
          const isActive = value === selectedValue;

          return `
        <button
          type="button"
          class="custom-option ${isActive ? "active" : ""}"
          data-option-group="${groupIndex}"
          data-option-value="${value}"
          aria-pressed="${isActive}"
          title="${value}"
        >
          <span class="custom-option-swatch" style="--swatch: ${swatch}" aria-hidden="true"></span>
          <span>${value}</span>
        </button>
      `;
        })
        .join("");

      return `
      <div class="customization-section">
        <h3>${group.name}</h3>
        <p class="selected-option">${selectedValue}</p>
        <div class="custom-options">${buttons}</div>
      </div>
    `;
    })
    .join("");

  updateMaterialDescription();
}

function updateMaterialDescription() {
  if (!activeProduct) return;

  const selections = Object.entries(currentSelections)
    .map(([name, value]) => `${name}: ${value}`)
    .join(" · ");

  modalMaterial.textContent = selections
    ? `${activeProduct.material} · ${selections}`
    : activeProduct.material;
}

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
            data-details="${product.id}"
            role="button"
            tabindex="0"
            aria-label="View details for ${product.name}"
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

          <div class="product-card-actions">
            <button class="product-details-trigger" data-details="${product.id}">
              View Details
            </button>

            <button class="card-add-to-cart" data-add-cart="${product.id}">
              Add to Cart
            </button>
          </div>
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

function updateModalFavorite() {
  if (!activeProduct) return;

  const isFavorite = favorites.has(activeProduct.id);

  modalFavorite.textContent = isFavorite
    ? "♥ Added to Favorites"
    : "♡ Add to Favorites";
  modalFavorite.classList.toggle("active", isFavorite);
}

/* =================================
   PRODUCT DETAILS MODAL
================================= */

function openProductModal(productId, trigger) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  activeProduct = product;
  previousFocus = trigger;

  modalImage.onerror = null;
  modalCategory.textContent = product.category.toUpperCase();
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.price;
  modalDescription.textContent = product.description;
  modalMaterial.textContent = product.material;
  modalDimensions.textContent = product.dimensions;

  currentSelections = getProductSelections(product);

  renderCustomization(product);
  updateProductImage();
  updateModalFavorite();

  modalAddToCart.textContent = "Add to Cart";
  modalAddToCart.disabled = false;

  productModal.classList.add("show");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  closeModal.focus();
}

function hideProductModal() {
  productModal.classList.remove("show");
  productModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  activeProduct = null;
  modalImage.onerror = null;

  if (previousFocus) {
    previousFocus.focus();
    previousFocus = null;
  }
}

/* =================================
   CUSTOMIZATION EVENTS
================================= */

productCustomization.addEventListener("click", (event) => {
  if (!activeProduct) return;

  const optionButton = event.target.closest(".custom-option");
  if (!optionButton) return;

  const groupIndex = Number(optionButton.dataset.optionGroup);
  const group = activeProduct.options[groupIndex];
  if (!group) return;

  const selectedValue = optionButton.dataset.optionValue;
  const validOption = group.values.some(([value]) => value === selectedValue);

  if (!validOption) return;

  currentSelections[group.name] = selectedValue;

  renderCustomization(activeProduct);
  updateProductImage();
  saveProductSelections();
});

/* =================================
   PRODUCT GRID EVENTS
================================= */

productGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const addButton = event.target.closest("[data-add-cart]");
  const detailsButton = event.target.closest("[data-details]");

  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
    return;
  }

  if (addButton) {
    const product = products.find(
      (item) => item.id === addButton.dataset.addCart,
    );
    if (!product) return;

    addToCart(product, getProductSelections(product));

    const originalText = addButton.textContent;
    addButton.textContent = "Added ✓";
    addButton.disabled = true;

    setTimeout(() => {
      addButton.textContent = originalText;
      addButton.disabled = false;
    }, 1200);

    return;
  }

  if (detailsButton) {
    openProductModal(detailsButton.dataset.details, detailsButton);
  }
});

/* =================================
   PRODUCT IMAGE KEYBOARD SUPPORT
================================= */

productGrid.addEventListener("keydown", (event) => {
  const productImage = event.target.closest(".product-image img[data-details]");
  if (!productImage) return;

  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openProductModal(productImage.dataset.details, productImage);
  }
});

/* =================================
   CATEGORY FILTERS
================================= */

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));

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

modalAddToCart.addEventListener("click", () => {
  if (!activeProduct) return;
  addToCart(activeProduct, currentSelections);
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
updateCartCount();
