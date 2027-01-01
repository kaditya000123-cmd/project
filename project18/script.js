const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1499,
    category: "Electronics",
    emoji: "🎧",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2299,
    category: "Electronics",
    emoji: "⌚",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 999,
    category: "Electronics",
    emoji: "🔊",
  },
  {
    id: 4,
    name: "Casual T-Shirt",
    price: 599,
    category: "Fashion",
    emoji: "👕",
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 1799,
    category: "Fashion",
    emoji: "👟",
  },
  { id: 6, name: "Backpack", price: 899, category: "Fashion", emoji: "🎒" },
  { id: 7, name: "Coffee Mug", price: 249, category: "Home", emoji: "☕" },
  { id: 8, name: "Desk Lamp", price: 749, category: "Home", emoji: "💡" },
  { id: 9, name: "Plant Pot", price: 399, category: "Home", emoji: "🪴" },
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productMessage = document.getElementById("productMessage");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartPanel = document.getElementById("cartPanel");
const cartToggle = document.getElementById("cartToggle");
const checkoutBtn = document.getElementById("checkoutBtn");

// Cart ko browser se load karo
function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem("shopCart"));

    if (!Array.isArray(savedCart)) {
      return [];
    }

    return savedCart.filter(function (item) {
      return (
        products.some(function (product) {
          return product.id === item.id;
        }) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
    });
  } catch (error) {
    return [];
  }
}

let cart = loadCart();

// Price ko rupees mein dikhane ke liye
function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

// Products ko screen par dikhana
function displayProducts() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filteredProducts = products.filter(function (product) {
    const matchesName = product.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesName && matchesCategory;
  });

  productList.innerHTML = "";

  productMessage.innerText = filteredProducts.length + " product(s) found";

  if (filteredProducts.length === 0) {
    productList.innerHTML =
      '<p class="empty-message">No products found. Try another search.</p>';
    return;
  }

  filteredProducts.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <div class="product-bottom">
                    <strong>${formatPrice(product.price)}</strong>
                    <button class="add-button" data-add="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;

    productList.appendChild(card);
  });
}

// Cart ko browser mein save karna
function saveCart() {
  localStorage.setItem("shopCart", JSON.stringify(cart));
}

// Kisi product ko cart mein add karna
function addToCart(productId) {
  const existingItem = cart.find(function (item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1,
    });
  }

  updateCart();
}

// Quantity change karna
function changeQuantity(productId, change) {
  const item = cart.find(function (item) {
    return item.id === productId;
  });

  if (!item) {
    return;
  }

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(function (cartItem) {
      return cartItem.id !== productId;
    });
  }

  updateCart();
}

// Product ko poori tarah remove karna
function removeFromCart(productId) {
  cart = cart.filter(function (item) {
    return item.id !== productId;
  });

  updateCart();
}

// Cart ki details aur total update karna
function updateCart() {
  saveCart();

  cartItems.innerHTML = "";

  let totalPrice = 0;
  let totalQuantity = 0;

  cart.forEach(function (item) {
    const product = products.find(function (product) {
      return product.id === item.id;
    });

    if (!product) {
      return;
    }

    totalPrice += product.price * item.quantity;
    totalQuantity += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
            <div>
                <h3>${product.emoji} ${product.name}</h3>
                <p>${formatPrice(product.price)} each</p>

                <div class="quantity-controls">
                    <button data-decrease="${product.id}" aria-label="Decrease quantity">−</button>
                    <span>${item.quantity}</span>
                    <button data-increase="${product.id}" aria-label="Increase quantity">+</button>
                </div>

                <button class="remove-button" data-remove="${product.id}">
                    Remove
                </button>
            </div>

            <strong>${formatPrice(product.price * item.quantity)}</strong>
        `;

    cartItems.appendChild(cartItem);
  });

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-message">Your cart is empty. Add a product!</p>';
  }

  cartCount.innerText = totalQuantity;
  cartTotal.innerText = formatPrice(totalPrice);
}

// Product buttons: event delegation
productList.addEventListener("click", function (event) {
  const button = event.target.closest("[data-add]");

  if (button) {
    const productId = Number(button.dataset.add);
    addToCart(productId);
  }
});

// Cart buttons: event delegation
cartItems.addEventListener("click", function (event) {
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const removeButton = event.target.closest("[data-remove]");

  if (increaseButton) {
    changeQuantity(Number(increaseButton.dataset.increase), 1);
  } else if (decreaseButton) {
    changeQuantity(Number(decreaseButton.dataset.decrease), -1);
  } else if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }
});

// Search aur category filter
searchInput.addEventListener("input", displayProducts);
categoryFilter.addEventListener("change", displayProducts);

// Cart par click karne se cart tak scroll hoga
cartToggle.addEventListener("click", function () {
  cartPanel.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});

// Demo checkout
checkoutBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const confirmed = confirm(
    "Place demo order for " + cartTotal.innerText + "?",
  );

  if (confirmed) {
    alert("Demo order placed successfully!");

    cart = [];
    updateCart();
  }
});

// App start
displayProducts();
updateCart();
