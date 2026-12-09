/* =========================================
   THELB CART MANAGEMENT
========================================= */

const cartStorageKey = "thelb-shopping-cart";

const cartItemsContainer = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const cartSummary = document.getElementById("cartSummary");

const cartItemCount = document.getElementById("cartItemCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");

/* =========================================
   STORAGE
========================================= */

function loadCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(cartStorageKey));
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    console.error("Could not load cart:", error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    return true;
  } catch (error) {
    console.error("Could not save cart:", error);
    return false;
  }
}

/* =========================================
   FORMATTING
========================================= */

function formatPrice(price) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(price);
}

function getCartQuantity(cart) {
  return cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
}

/* =========================================
   CART COUNT
========================================= */

function updateCartCount(cart) {
  const count = getCartQuantity(cart);

  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = count;
  });
}

/* =========================================
   RENDER CART
========================================= */

function renderCart() {
  const cart = loadCart();

  updateCartCount(cart);

  const itemCount = getCartQuantity(cart);

  cartItemCount.textContent = itemCount === 1 ? "1 item" : `${itemCount} items`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "";
    emptyCart.hidden = false;
    cartSummary.classList.add("empty");

    cartSubtotal.textContent = formatPrice(0);
    cartTotal.textContent = formatPrice(0);

    return;
  }

  emptyCart.hidden = true;
  cartSummary.classList.remove("empty");

  cartItemsContainer.innerHTML = cart
    .map((item) => {
      const options = Object.entries(item.options || {})
        .map(([name, value]) => `${name}: ${value}`)
        .join(" · ");

      const lineTotal = Number(item.price) * Number(item.quantity);

      return `
        <article class="cart-item" data-cart-id="${item.cartId}">
          <div class="cart-item-image">
            <img
              src="${item.image}"
              alt="${item.name}"
              onerror="this.onerror=null;this.src='images/furniture/novaro-sofa.jpg';"
            />
          </div>

          <div class="cart-item-info">
            <p class="cart-item-category">THELB COLLECTION</p>
            <h3>${item.name}</h3>

            ${options ? `<p class="cart-item-options">${options}</p>` : ""}

            <span class="cart-item-price">
              ${formatPrice(Number(item.price))}
            </span>

            <div class="cart-item-controls">
              <div class="quantity-control">
                <button
                  type="button"
                  data-quantity-action="decrease"
                  data-cart-id="${item.cartId}"
                  aria-label="Decrease quantity"
                >−</button>

                <span>${item.quantity}</span>

                <button
                  type="button"
                  data-quantity-action="increase"
                  data-cart-id="${item.cartId}"
                  aria-label="Increase quantity"
                >+</button>
              </div>

              <button
                type="button"
                class="remove-item"
                data-remove-item="${item.cartId}"
              >
                Remove
              </button>
            </div>
          </div>

          <div class="cart-line-total">
            ${formatPrice(lineTotal)}
          </div>
        </article>
      `;
    })
    .join("");

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity),
    0,
  );

  cartSubtotal.textContent = formatPrice(subtotal);
  cartTotal.textContent = formatPrice(subtotal);
}

/* =========================================
   QUANTITY AND REMOVE EVENTS
========================================= */

cartItemsContainer.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity-action]");

  const removeButton = event.target.closest("[data-remove-item]");

  if (quantityButton) {
    const cartId = quantityButton.dataset.cartId;
    const action = quantityButton.dataset.quantityAction;

    const cart = loadCart();
    const item = cart.find((entry) => entry.cartId === cartId);

    if (!item) return;

    if (action === "increase") {
      item.quantity += 1;
    } else if (action === "decrease") {
      item.quantity -= 1;
    }

    const updatedCart = cart.filter((entry) => entry.quantity > 0);

    if (saveCart(updatedCart)) {
      renderCart();
    }

    return;
  }

  if (removeButton) {
    const cartId = removeButton.dataset.removeItem;

    const updatedCart = loadCart().filter((item) => item.cartId !== cartId);

    if (saveCart(updatedCart)) {
      renderCart();
    }
  }
});

/* =========================================
   CHECKOUT
========================================= */

checkoutButton.addEventListener("click", () => {
  const cart = loadCart();

  if (cart.length === 0) {
    return;
  }

  window.location.href = "checkout.html";
});

/* =========================================
   INITIALIZE
========================================= */

renderCart();
