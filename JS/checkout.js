// ========================================
// THELB CHECKOUT
// ========================================

const CART_KEY = "thelb-shopping-cart";

const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");
const placeOrderButton = document.querySelector(".place-order-button");

const cardDemoPanel = document.getElementById("cardDemoPanel");
const paymentOptions = document.querySelectorAll('input[name="paymentMethod"]');

// ========================================
// CART STORAGE
// ========================================

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    console.error("Could not load cart:", error);
    return [];
  }
}

// ========================================
// FORMATTING
// ========================================

function formatPrice(price) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(price);
}

// ========================================
// CART COUNTER
// ========================================

function updateCartCount() {
  const cart = getCart();

  const totalItems = cart.reduce((total, item) => {
    return total + (Number(item.quantity) || 0);
  }, 0);

  document.querySelectorAll(".cart-count").forEach((counter) => {
    counter.textContent = totalItems;
  });
}

// ========================================
// PAYMENT METHOD SELECTION
// ========================================

function updatePaymentSelection() {
  paymentOptions.forEach((option) => {
    const label = option.closest(".payment-option");

    label.classList.toggle("selected", option.checked);
  });

  const selectedPayment = document.querySelector(
    'input[name="paymentMethod"]:checked',
  );

  if (cardDemoPanel) {
    cardDemoPanel.hidden = selectedPayment?.value !== "card";
  }

  placeOrderButton.textContent =
    selectedPayment?.value === "card" ? "Complete Demo Payment" : "Place Order";
}

paymentOptions.forEach((option) => {
  option.addEventListener("change", updatePaymentSelection);
});

// ========================================
// RENDER CHECKOUT PRODUCTS
// ========================================

function renderCheckout() {
  const cart = getCart();

  checkoutItems.replaceChildren();

  if (cart.length === 0) {
    checkoutItems.innerHTML = `
      <p class="empty-checkout">
        Your cart is empty.
        <a href="collection.html">Explore our collection</a>
      </p>
    `;

    checkoutSubtotal.textContent = formatPrice(0);
    checkoutTotal.textContent = formatPrice(0);

    placeOrderButton.disabled = true;
    placeOrderButton.textContent = "Your Cart Is Empty";

    return;
  }

  let subtotal = 0;

  cart.forEach((item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    const itemTotal = price * quantity;

    subtotal += itemTotal;

    const itemElement = document.createElement("div");
    itemElement.className = "checkout-item";

    const details = document.createElement("div");
    details.className = "checkout-item-name";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const quantityText = document.createElement("p");
    quantityText.textContent = `Quantity: ${quantity}`;

    details.append(name, quantityText);

    if (item.options && Object.keys(item.options).length > 0) {
      Object.entries(item.options).forEach(([key, value]) => {
        const option = document.createElement("p");
        option.textContent = `${key}: ${value}`;
        details.appendChild(option);
      });
    }

    const priceElement = document.createElement("span");
    priceElement.className = "checkout-item-price";
    priceElement.textContent = formatPrice(itemTotal);

    itemElement.append(details, priceElement);
    checkoutItems.appendChild(itemElement);
  });

  checkoutSubtotal.textContent = formatPrice(subtotal);
  checkoutTotal.textContent = formatPrice(subtotal);

  placeOrderButton.disabled = false;

  updatePaymentSelection();
}

// ========================================
// ORDER CONFIRMATION
// ========================================

function showOrderConfirmation(customer, total, paymentMethod) {
  checkoutForm.innerHTML = `
    <div class="order-confirmation">

      <p class="checkout-eyebrow">
        THELB / ORDER CONFIRMED
      </p>

      <h2>Thank you, ${escapeHTML(customer.firstName)}.</h2>

      <p>
        Your demonstration order has been placed successfully.
      </p>

      <p>
        Delivery details:
        <strong>
          ${escapeHTML(customer.address)},
          ${escapeHTML(customer.city)},
          ${escapeHTML(customer.country)}
        </strong>
      </p>

      <p>
        Email:
        <strong>${escapeHTML(customer.email)}</strong>
      </p>

      <p>
        Payment Method:
        <strong>${escapeHTML(paymentMethod)}</strong>
      </p>

      <h3>Order Total: ${formatPrice(total)}</h3>

      <p class="confirmation-note">
        This is a demonstration order. No real order has
        been submitted and no payment has been collected.
      </p>

      <a href="collection.html" class="continue-shopping">
        Continue Shopping
      </a>

    </div>
  `;

  localStorage.removeItem(CART_KEY);

  updateCartCount();
}

// ========================================
// ORDER SUBMISSION
// ========================================

checkoutForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const cart = getCart();

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  if (!checkoutForm.reportValidity()) {
    return;
  }

  const selectedPayment = document.querySelector(
    'input[name="paymentMethod"]:checked',
  );

  if (!selectedPayment) {
    alert("Please select a payment method.");
    return;
  }

  const formData = new FormData(checkoutForm);

  const customer = {
    email: formData.get("email"),
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    address: formData.get("address"),
    city: formData.get("city"),
    postalCode: formData.get("postalCode"),
    country: formData.get("country"),
    phone: formData.get("phone"),
  };

  const total = cart.reduce((sum, item) => {
    return sum + (Number(item.price) || 0) * (Number(item.quantity) || 0);
  }, 0);

  let paymentMethod;

  if (selectedPayment.value === "card") {
    // Simulated payment only. No real transaction occurs.
    paymentMethod = "Card Payment (Demo)";
  } else {
    paymentMethod = "Cash on Delivery";
  }

  showOrderConfirmation(customer, total, paymentMethod);
});

// ========================================
// BASIC HTML ESCAPING
// ========================================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

// ========================================
// INITIALIZE
// ========================================

renderCheckout();
updateCartCount();
updatePaymentSelection();
