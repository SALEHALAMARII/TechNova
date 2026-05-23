/* ===============================
   TechNova Store Logic
   Vanilla JavaScript only
================================ */

const WHATSAPP_PHONE = "967780595696"; // عدل رقم المتجر هنا بدون علامة +

const categories = [
  { name: "Smartphones", title: "هواتف ذكية", icon: "📱", desc: "أحدث أجهزة iPhone وAndroid" },
  { name: "Laptops", title: "لابتوبات", icon: "💻", desc: "أجهزة عمل ودراسة وألعاب" },
  { name: "Cameras", title: "كاميرات", icon: "📷", desc: "تصوير ومراقبة بجودة عالية" },
  { name: "Headphones", title: "سماعات", icon: "🎧", desc: "صوت نقي وتصميم فاخر" },
  { name: "Gaming", title: "ألعاب", icon: "🎮", desc: "إكسسوارات وتجهيزات جيمينج" },
  { name: "Accessories", title: "إكسسوارات", icon: "⌚", desc: "ساعات وشواحن وملحقات" }
];

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Smartphones",
    price: 1199,
    oldPrice: 1349,
    discount: "خصم 11%",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80",
    specs: ["شاشة Super Retina XDR", "سعة 256GB", "كاميرا احترافية 48MP", "شريحة A17 Pro"]
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    category: "Smartphones",
    price: 1099,
    oldPrice: 1249,
    discount: "خصم 12%",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80",
    specs: ["شاشة Dynamic AMOLED", "قلم S Pen", "كاميرا 200MP", "بطارية تدوم طويلاً"]
  },
  {
    id: 3,
    name: "MacBook Pro M3",
    category: "Laptops",
    price: 1899,
    oldPrice: 2099,
    discount: "خصم 10%",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    specs: ["معالج Apple M3", "ذاكرة 16GB", "SSD 512GB", "شاشة Liquid Retina"]
  },
  {
    id: 4,
    name: "Dell XPS 13 Plus",
    category: "Laptops",
    price: 1399,
    oldPrice: 1549,
    discount: "خصم 10%",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    specs: ["Intel Core i7", "RAM 16GB", "SSD 1TB", "تصميم نحيف فاخر"]
  },
  {
    id: 5,
    name: "Sony Alpha Camera",
    category: "Cameras",
    price: 849,
    oldPrice: 999,
    discount: "خصم 15%",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    specs: ["دقة عالية", "تصوير 4K", "عدسة احترافية", "مناسبة لصناعة المحتوى"]
  },
  {
    id: 6,
    name: "AirPods Max",
    category: "Headphones",
    price: 549,
    oldPrice: 629,
    discount: "خصم 13%",
    image: "https://images.unsplash.com/photo-1600086827875-a63b01f1335c?auto=format&fit=crop&w=900&q=80",
    specs: ["عزل ضوضاء نشط", "صوت محيطي", "تصميم معدني فاخر", "بطارية قوية"]
  },
  {
    id: 7,
    name: "PlayStation 5 Console",
    category: "Gaming",
    price: 599,
    oldPrice: 699,
    discount: "خصم 14%",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=80",
    specs: ["أداء فائق", "تخزين SSD", "يد تحكم DualSense", "دعم ألعاب 4K"]
  },
  {
    id: 8,
    name: "Apple Watch Ultra",
    category: "Accessories",
    price: 799,
    oldPrice: 899,
    discount: "خصم 11%",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
    specs: ["هيكل Titanium", "مقاومة للماء", "تتبع صحي ورياضي", "بطارية محسّنة"]
  }
];

let cart = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const elements = {
  categoriesGrid: $("#categoriesGrid"),
  productsGrid: $("#productsGrid"),
  cartDrawer: $("#cartDrawer"),
  cartItems: $("#cartItems"),
  cartTotal: $("#cartTotal"),
  cartCount: $("#cartCount"),
  mobileCartCount: $("#mobileCartCount"),
  productModal: $("#productModal"),
  modalContent: $("#modalContent"),
  navLinks: $("#navLinks")
};

function formatPrice(price) {
  return `$${price.toLocaleString("en-US")}`;
}

function renderCategories() {
  elements.categoriesGrid.innerHTML = categories.map(category => `
    <article class="category-card" data-category="${category.name}">
      <div class="category-icon">${category.icon}</div>
      <div>
        <h3>${category.title}</h3>
        <p>${category.desc}</p>
      </div>
    </article>
  `).join("");

  $$(".category-card").forEach(card => {
    card.addEventListener("click", () => {
      const category = card.dataset.category;
      filterProducts(category);
      document.getElementById("products").scrollIntoView({ behavior: "smooth" });
      updateActiveFilter(category);
    });
  });
}

function renderProducts(productList = products) {
  elements.productsGrid.innerHTML = productList.map(product => `
    <article class="product-card">
      <span class="discount-badge">${product.discount}</span>
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-content">
        <span class="product-category">${getArabicCategory(product.category)}</span>
        <h3>${product.name}</h3>
        <div class="price-row">
          <span class="price">${formatPrice(product.price)}</span>
          <span class="old-price">${formatPrice(product.oldPrice)}</span>
        </div>
        <div class="product-actions">
          <button class="add-btn" onclick="addToCart(${product.id})">أضف للسلة</button>
          <button class="details-btn" onclick="openProductModal(${product.id})" aria-label="عرض التفاصيل">⌕</button>
        </div>
      </div>
    </article>
  `).join("");
}

function getArabicCategory(category) {
  const match = categories.find(item => item.name === category);
  return match ? match.title : category;
}

function filterProducts(category) {
  const filtered = category === "all" ? products : products.filter(product => product.category === category);
  renderProducts(filtered);
}

function updateActiveFilter(category) {
  $$("#filterTabs button").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === category);
  });
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
  showCartPulse();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function changeQuantity(productId, action) {
  const item = cart.find(product => product.id === productId);
  if (!item) return;

  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;

  if (item.quantity <= 0) removeFromCart(productId);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  elements.cartCount.textContent = totalItems;
  elements.mobileCartCount.textContent = totalItems;
  elements.cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    elements.cartItems.innerHTML = `<p class="empty-cart">السلة فارغة حالياً. أضف بعض المنتجات لبدء الطلب.</p>`;
    return;
  }

  elements.cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-info">
        <h4>${item.name}</h4>
        <span>${formatPrice(item.price)} × ${item.quantity}</span>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQuantity(${item.id}, 'decrease')">−</button>
          <strong>${item.quantity}</strong>
          <button class="qty-btn" onclick="changeQuantity(${item.id}, 'increase')">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">حذف</button>
    </div>
  `).join("");
}

function openCart() {
  elements.cartDrawer.classList.add("open");
  elements.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  elements.cartDrawer.classList.remove("open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
}

function openProductModal(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  elements.modalContent.innerHTML = `
    <div class="modal-product">
      <img src="${product.image}" alt="${product.name}">
      <div>
        <span class="eyebrow">${getArabicCategory(product.category)}</span>
        <h2>${product.name}</h2>
        <div class="price-row">
          <span class="price">${formatPrice(product.price)}</span>
          <span class="old-price">${formatPrice(product.oldPrice)}</span>
        </div>
        <ul class="specs">
          ${product.specs.map(spec => `<li>${spec}</li>`).join("")}
        </ul>
        <button class="primary-btn" onclick="addToCart(${product.id}); closeProductModal(); openCart();">
          أضف للسلة
        </button>
      </div>
    </div>
  `;

  elements.productModal.classList.add("open");
  elements.productModal.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  elements.productModal.classList.remove("open");
  elements.productModal.setAttribute("aria-hidden", "true");
}

function generateWhatsappMessage() {
  if (cart.length === 0) {
    return "السلام عليكم، أريد الاستفسار عن منتجات المتجر.";
  }

  const lines = cart.map(item => `- ${item.name} | الكمية: ${item.quantity} | السعر: ${formatPrice(item.price * item.quantity)}`);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return [
    "السلام عليكم",
    "أريد طلب المنتجات التالية:",
    "",
    ...lines,
    "",
    `الإجمالي: ${formatPrice(total)}`,
    "",
    "يرجى تأكيد توفر المنتجات وطريقة التوصيل."
  ].join("\n");
}

function orderViaWhatsapp() {
  const message = encodeURIComponent(generateWhatsappMessage());
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${message}`;
  window.open(url, "_blank");
}

function showCartPulse() {
  const sticky = document.querySelector(".mobile-sticky");
  if (!sticky) return;
  sticky.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.03)" }, { transform: "scale(1)" }],
    { duration: 280, easing: "ease-out" }
  );
}

function setupEvents() {
  $("#menuToggle").addEventListener("click", () => {
    elements.navLinks.classList.toggle("open");
  });

  $$("#navLinks a").forEach(link => {
    link.addEventListener("click", () => elements.navLinks.classList.remove("open"));
  });

  $("#openCartBtn").addEventListener("click", openCart);
  $("#heroCartBtn").addEventListener("click", openCart);
  $("#mobileCartBtn").addEventListener("click", openCart);
  $("#closeCartBtn").addEventListener("click", closeCart);

  $("#whatsappBtn").addEventListener("click", orderViaWhatsapp);
  $("#mobileWhatsappBtn").addEventListener("click", orderViaWhatsapp);
  $("#bannerWhatsappBtn").addEventListener("click", orderViaWhatsapp);

  $("#closeModalBtn").addEventListener("click", closeProductModal);

  elements.cartDrawer.addEventListener("click", (event) => {
    if (event.target === elements.cartDrawer) closeCart();
  });

  elements.productModal.addEventListener("click", (event) => {
    if (event.target === elements.productModal) closeProductModal();
  });

  $$("#filterTabs button").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      updateActiveFilter(filter);
      filterProducts(filter);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCart();
      closeProductModal();
    }
  });
}

function init() {
  renderCategories();
  renderProducts();
  updateCartUI();
  setupEvents();
}

document.addEventListener("DOMContentLoaded", init);
