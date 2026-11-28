
const products = [
  {
    id: 1,
    name: "Oversized Graphic Tee",
    category: "T-Shirts",
    price: 18000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
  },
  {
    id: 2,
    name: "Vintage Street Tee",
    category: "T-Shirts",
    price: 22000,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700"
  },
  {
    id: 3,
    name: "Baggy Denim Jeans",
    category: "Jeans",
    price: 35000,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
  },
  {
    id: 4,
    name: "Classic Denim Jacket",
    category: "Jackets",
    price: 45000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"
  },
  {
    id: 5,
    name: "Oversized Hoodie",
    category: "Hoodies",
    price: 32000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
  },
  {
    id: 6,
    name: "Street Cargo Pants",
    category: "Cargo",
    price: 30000,
    image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=700"
  },
  {
    id: 7,
    name: "Classic Sports Jersey",
    category: "Jerseys",
    price: 25000,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700"
  },
  {
    id: 8,
    name: "Urban Sneakers",
    category: "Sneakers",
    price: 55000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
  },
  {
    id: 9,
    name: "Retro Varsity Jacket",
    category: "Jackets",
    price: 60000,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
  },
  {
    id: 10,
    name: "Streetwear Cap",
    category: "Accessories",
    price: 12000,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700"
  },
  {
    id: 11,
    name: "Y2K Hoodie",
    category: "Hoodies",
    price: 38000,
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=700"
  },
  {
    id: 12,
    name: "Retro Basketball Jersey",
    category: "Jerseys",
    price: 28000,
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=700"
  }
];

let cart = [];
let currentFilter = "All";

const productGrid = document.getElementById("productGrid");

function formatPrice(price) {
  return "₦" + price.toLocaleString("en-NG");
}

function renderProducts() {
  const search = document
    .getElementById("searchInput")
    .value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      currentFilter === "All" ||
      product.category === currentFilter;

    const matchesSearch =
      product.name.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    productGrid.innerHTML =
      "<p>No products found. Try another search.</p>";
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}"
             alt="${product.name}"
             loading="lazy">
      </div>

      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>

        <div class="product-bottom">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="add-btn" data-add="${product.id}">
            ADD +
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function updateCart() {
  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;

  const cartItems = document.getElementById("cartItems");

  if (!cart.length) {
    cartItems.innerHTML = "<p>Your bag is empty.</p>";
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>${formatPrice(item.price)} × ${item.quantity}</p>
        </div>

        <button class="remove-btn"
                data-remove="${item.id}">
          REMOVE
        </button>
      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartTotal").textContent =
    formatPrice(total);
}

// Add products to bag
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  const product = products.find(
    item => item.id === Number(button.dataset.add)
  );

  const existing = cart.find(
    item => item.id === product.id
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();

  button.textContent = "ADDED ✓";
});

// Remove products
document.getElementById("cartItems")
  .addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");

    if (!button) return;

    cart = cart.filter(
      item => item.id !== Number(button.dataset.remove)
    );

    updateCart();
  });

// Category filters
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    currentFilter = button.dataset.filter;

    renderProducts();
  });
});

// Collection buttons
document.querySelectorAll(".collection-card").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.category;

    document.querySelectorAll(".filter").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.filter === currentFilter
      );
    });

    renderProducts();

    document.getElementById("shop").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Search
document.getElementById("searchInput")
  .addEventListener("input", renderProducts);

// Shopping bag
document.getElementById("cartButton")
  .addEventListener("click", () => {
    document.getElementById("cartOverlay")
      .classList.add("open");
  });

document.getElementById("closeCart")
  .addEventListener("click", () => {
    document.getElementById("cartOverlay")
      .classList.remove("open");
  });

document.getElementById("cartOverlay")
  .addEventListener("click", event => {
    if (event.target.id === "cartOverlay") {
      event.currentTarget.classList.remove("open");
    }
  });

// Mobile menu
document.getElementById("menuButton")
  .addEventListener("click", () => {
    document.querySelector(".header nav")
      .classList.toggle("show");
  });

// Checkout placeholder
document.getElementById("checkoutButton")
  .addEventListener("click", () => {
    if (!cart.length) {
      alert("Your shopping bag is empty.");
      return;
    }

    alert(
      "Your bag is ready! Connect a backend and payment provider to accept orders."
    );
  });

renderProducts();
updateCart();
