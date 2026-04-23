const menuItems = [
  {
    id: 1,
    name: "Paneer Tikka Bowl",
    price: 220,
    description: "Smoky paneer, herbed rice, and fresh vegetables."
  },
  {
    id: 2,
    name: "Veggie Burger",
    price: 180,
    description: "Loaded with crispy patty, lettuce, and house sauce."
  },
  {
    id: 3,
    name: "Margherita Pizza",
    price: 260,
    description: "Stone-baked crust with mozzarella and basil."
  },
  {
    id: 4,
    name: "White Sauce Pasta",
    price: 210,
    description: "Creamy pasta finished with herbs and roasted garlic."
  },
  {
    id: 5,
    name: "Club Sandwich",
    price: 150,
    description: "Toasted layers stacked with veggies and cheese."
  },
  {
    id: 6,
    name: "Chocolate Shake",
    price: 120,
    description: "Cold chocolate milkshake topped with cocoa flakes."
  }
];

const cartStorageKey = "food-ordering-cart";
const orderStorageKey = "food-order-history";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function sanitize(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function createFoodImage(label) {
  const safeLabel = sanitize(label);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffd39f" />
          <stop offset="100%" stop-color="#c55a11" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" rx="36" fill="url(#bg)" />
      <circle cx="620" cy="140" r="80" fill="rgba(255,255,255,0.18)" />
      <circle cx="170" cy="460" r="120" fill="rgba(255,255,255,0.14)" />
      <text x="70" y="285" font-size="56" font-family="Segoe UI, Arial, sans-serif" font-weight="700" fill="#ffffff">${safeLabel}</text>
      <text x="70" y="355" font-size="28" font-family="Segoe UI, Arial, sans-serif" fill="#fff7ef">Fresh and ready to order</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function currency(amount) {
  return `Rs. ${amount}`;
}

function getCart() {
  return readStorage(cartStorageKey, []);
}

function setCart(cart) {
  writeStorage(cartStorageKey, cart);
}

function renderMenu() {
  const menuGrid = document.getElementById("menuGrid");
  if (!menuGrid) {
    return;
  }

  menuGrid.innerHTML = menuItems
    .map(
      (item) => `
        <article class="menu-card">
          <img src="${createFoodImage(item.name)}" alt="${sanitize(item.name)}">
          <h3>${sanitize(item.name)}</h3>
          <p>${sanitize(item.description)}</p>
          <div class="card-footer">
            <span class="price">${currency(item.price)}</span>
            <button class="btn btn-primary" type="button" data-add-id="${item.id}">Add to Cart</button>
          </div>
        </article>
      `
    )
    .join("");

  menuGrid.querySelectorAll("[data-add-id]").forEach((button) => {
    button.addEventListener("click", () => addToCart(Number(button.dataset.addId)));
  });
}

function addToCart(itemId) {
  const cart = getCart();
  const item = menuItems.find((entry) => entry.id === itemId);
  if (!item) {
    return;
  }

  const existing = cart.find((entry) => entry.id === itemId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  setCart(cart);
  renderCart();
}

function updateQuantity(itemId, delta) {
  const cart = getCart()
    .map((item) => item.id === itemId ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item)
    .filter((item) => item.quantity > 0);

  setCart(cart);
  renderCart();
}

function removeFromCart(itemId) {
  const cart = getCart().filter((item) => item.id !== itemId);
  setCart(cart);
  renderCart();
}

function clearCart() {
  setCart([]);
  renderCart();
}

function renderCart() {
  const cartBody = document.getElementById("cartBody");
  const subtotalAmount = document.getElementById("subtotalAmount");
  const deliveryAmount = document.getElementById("deliveryAmount");
  const grandTotalAmount = document.getElementById("grandTotalAmount");
  if (!cartBody || !subtotalAmount || !deliveryAmount || !grandTotalAmount) {
    return;
  }

  const cart = getCart();
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = cart.length > 0 ? 40 : 0;
  const grandTotal = subtotal + delivery;

  if (cart.length === 0) {
    cartBody.innerHTML = `<tr><td colspan="5" class="empty-state">Your cart is empty.</td></tr>`;
  } else {
    cartBody.innerHTML = cart
      .map(
        (item) => `
          <tr>
            <td>${sanitize(item.name)}</td>
            <td>${currency(item.price)}</td>
            <td>
              <div class="qty-control">
                <button class="qty-btn" type="button" data-qty-action="decrease" data-item-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" type="button" data-qty-action="increase" data-item-id="${item.id}">+</button>
              </div>
            </td>
            <td>${currency(item.price * item.quantity)}</td>
            <td><button class="remove-btn" type="button" data-remove-id="${item.id}">Remove</button></td>
          </tr>
        `
      )
      .join("");
  }

  subtotalAmount.textContent = currency(subtotal);
  deliveryAmount.textContent = currency(delivery);
  grandTotalAmount.textContent = currency(grandTotal);

  cartBody.querySelectorAll("[data-qty-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const itemId = Number(button.dataset.itemId);
      const delta = button.dataset.qtyAction === "increase" ? 1 : -1;
      updateQuantity(itemId, delta);
    });
  });

  cartBody.querySelectorAll("[data-remove-id]").forEach((button) => {
    button.addEventListener("click", () => removeFromCart(Number(button.dataset.removeId)));
  });
}

function setError(fieldName, message) {
  const errorNode = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorNode) {
    errorNode.textContent = message;
  }
}

function clearErrors(form) {
  form.querySelectorAll(".error-text").forEach((item) => {
    item.textContent = "";
  });
}

function validateOrderForm() {
  const values = {
    customerName: document.getElementById("customerName")?.value.trim() || "",
    phoneNumber: document.getElementById("phoneNumber")?.value.trim() || "",
    emailAddress: document.getElementById("emailAddress")?.value.trim() || "",
    deliveryAddress: document.getElementById("deliveryAddress")?.value.trim() || ""
  };

  let isValid = true;

  if (!/^[A-Za-z ]{3,}$/.test(values.customerName)) {
    setError("customerName", "Enter a valid full name with at least 3 letters.");
    isValid = false;
  }

  if (!/^\d{10}$/.test(values.phoneNumber)) {
    setError("phoneNumber", "Phone number must be exactly 10 digits.");
    isValid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.emailAddress)) {
    setError("emailAddress", "Enter a valid email address.");
    isValid = false;
  }

  if (values.deliveryAddress.length < 8) {
    setError("deliveryAddress", "Address must be at least 8 characters long.");
    isValid = false;
  }

  if (getCart().length === 0) {
    const messageNode = document.getElementById("formMessage");
    if (messageNode) {
      messageNode.textContent = "Add at least one item to cart before placing an order.";
      messageNode.className = "form-message error";
    }
    isValid = false;
  }

  return { isValid, values };
}

function setupOrderForm() {
  const orderForm = document.getElementById("orderForm");
  if (!orderForm) {
    return;
  }

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(orderForm);

    const messageNode = document.getElementById("formMessage");
    if (messageNode) {
      messageNode.textContent = "";
      messageNode.className = "form-message";
    }

    const { isValid, values } = validateOrderForm();
    if (!isValid) {
      return;
    }

    const orders = readStorage(orderStorageKey, []);
    orders.push({
      ...values,
      cart: getCart(),
      createdAt: new Date().toISOString()
    });
    writeStorage(orderStorageKey, orders);

    clearCart();
    orderForm.reset();
    if (messageNode) {
      messageNode.textContent = "Order placed successfully.";
      messageNode.className = "form-message success";
    }
  });
}

function setupLoginForm() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) {
    return;
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(loginForm);

    const email = document.getElementById("loginEmail")?.value.trim() || "";
    const password = document.getElementById("loginPassword")?.value || "";
    const loginMessage = document.getElementById("loginMessage");
    if (loginMessage) {
      loginMessage.textContent = "";
      loginMessage.className = "form-message";
    }

    let valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("loginEmail", "Enter a valid email address.");
      valid = false;
    }

    if (password.length < 6) {
      setError("loginPassword", "Password must be at least 6 characters.");
      valid = false;
    }

    if (!valid) {
      return;
    }

    if (email === "user@gmail.com" && password === "123456") {
      if (loginMessage) {
        loginMessage.textContent = "Login successful.";
        loginMessage.className = "form-message success";
      }
      setTimeout(() => {
        window.location.href = "index.html";
      }, 800);
      return;
    }

    if (loginMessage) {
      loginMessage.textContent = "Incorrect email or password.";
      loginMessage.className = "form-message error";
    }
  });
}

function setupNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  if (!menuToggle || !siteNav) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupClearCart() {
  const clearCartBtn = document.getElementById("clearCartBtn");
  if (!clearCartBtn) {
    return;
  }

  clearCartBtn.addEventListener("click", clearCart);
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  renderCart();
  setupNavigation();
  setupOrderForm();
  setupLoginForm();
  setupClearCart();
});
