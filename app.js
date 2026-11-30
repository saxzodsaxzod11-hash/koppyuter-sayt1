// Boshlang'ich mahsulotlar bazasi (LocalStorage orqali saqlanadi)
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "ROG Strix Helios RTX 4090 Gaming PC",
    category: "Gaming kompyuterlar",
    price: 38500000,
    oldPrice: 42000000,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
    specs: "Intel Core i9-14900K | RTX 4090 24GB | 64GB DDR5 | 2TB NVMe SSD",
    description: "4K Ultra o'yinlar va og'ir 3D rendering ishlari uchun maxsus yig'ilgan flagman kompyuter."
  },
  {
    id: 2,
    name: "Andijon Office Pro i5-13400",
    category: "Ofis kompyuterlari",
    price: 6200000,
    oldPrice: 6900000,
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80",
    specs: "Intel Core i5-13400 | 16GB DDR4 | 512GB NVMe SSD | 24\" IPS Monitor",
    description: "Buxgalteriya, ofis dasturlari va kundalik ishlar uchun tezkor va jim ishlovchi to'plam."
  },
  {
    id: 3,
    name: "ASUS ROG Zephyrus G16 (2025)",
    category: "Gaming noutbuklar",
    price: 24900000,
    oldPrice: 27000000,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80",
    specs: "Core Ultra 9 | RTX 4070 8GB | 32GB RAM | 1TB SSD | 16\" OLED 240Hz",
    description: "Yupqa alyuminiy korpus va yuqori unumdorlikka ega premium o'yin noutbuki."
  },
  {
    id: 4,
    name: "Lenovo ThinkPad X1 Carbon Gen 12",
    category: "Biznes noutbuklar",
    price: 18400000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
    specs: "Intel Core Ultra 7 | 16GB LPDDR5X | 1TB SSD | 14\" 2.8K OLED",
    description: "Tadbirkorlar va dasturchilar uchun yengil (1.09 kg) va uzoq quvvat saqlovchi biznes noutbuk."
  },
  {
    id: 5,
    name: "Samsung Odyssey G7 32\" 240Hz",
    category: "Monitorlar",
    price: 7800000,
    oldPrice: 8500000,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    specs: "32\" QHD (2560x1440) | 240Hz | 1ms | HDR600 | Curved 1000R",
    description: "Kibersport darajasidagi tezlik va yorqin ranglarga ega egri ekranli monitor."
  },
  {
    id: 6,
    name: "AMD Ryzen 7 7800X3D Processor",
    category: "Protsessorlar",
    price: 5300000,
    oldPrice: 5750000,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80",
    specs: "8 Yadro / 16 Oqim | 5.0 GHz Boost | 104MB 3D V-Cache | AM5",
    description: "O'yinlar uchun dunyodagi eng tezkor va energiya tejamkor protsessor."
  },
  {
    id: 7,
    name: "MSI GeForce RTX 4070 Ti SUPER 16GB",
    category: "Videokartalar",
    price: 11900000,
    oldPrice: 12800000,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80",
    specs: "16GB GDDR6X | 256-bit | DLSS 3.5 | Ray Tracing | Triple Fan",
    description: "2K va 4K o'yinlar hamda sun'iy intellekt loyihalari uchun kuchli videokarta."
  },
  {
    id: 8,
    name: "Corsair Vengeance RGB 32GB DDR5",
    category: "RAM",
    price: 1650000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80",
    specs: "2x16GB DDR5 | 6000MHz CL30 | Intel XMP 3.0 & AMD EXPO",
    description: "Yuqori chastotali tezkor xotira modullari dinamik RGB yoritgich bilan."
  },
  {
    id: 9,
    name: "Samsung 990 PRO 2TB NVMe M.2 SSD",
    category: "SSD va HDD",
    price: 2350000,
    oldPrice: 2600000,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
    specs: "PCIe 4.0 x4 | O'qish: 7450 MB/s | Yozish: 6900 MB/s",
    description: "Operatsion tizim va o'yinlarni soniyalar ichida yuklovchi flagman SSD."
  },
  {
    id: 10,
    name: "Logitech G Pro X Superlight 2",
    category: "Klaviatura va sichqonchalar",
    price: 1890000,
    oldPrice: 2100000,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
    specs: "60g ultra yengil | HERO 2 32K Sensor | 2000Hz Polling | Simsiz",
    description: "Professional kibersportchilar tanlovi — ultra yengil simsiz sichqoncha."
  },
  {
    id: 11,
    name: "HyperX Cloud III Wireless Headset",
    category: "Gaming aksessuarlar",
    price: 1750000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
    specs: "120 soat batareya | DTS Spatial Audio | 53mm Drivers",
    description: "Tiniq mikrofon va uzoq vaqt qulay o'tiruvchi simsiz gaming quloqchin."
  }
];

const CATEGORIES = [
  "Barchasi",
  "Gaming kompyuterlar",
  "Ofis kompyuterlari",
  "Gaming noutbuklar",
  "Biznes noutbuklar",
  "Monitorlar",
  "Protsessorlar",
  "Videokartalar",
  "RAM",
  "SSD va HDD",
  "Klaviatura va sichqonchalar",
  "Gaming aksessuarlar"
];

// State
let products = JSON.parse(localStorage.getItem("ako_products")) || DEFAULT_PRODUCTS;
let cart = JSON.parse(localStorage.getItem("ako_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("ako_wishlist")) || [];
let orders = JSON.parse(localStorage.getItem("ako_orders")) || [];
let currentUser = JSON.parse(localStorage.getItem("ako_user")) || null;
let selectedCategory = "Barchasi";
let currentPage = 1;
const itemsPerPage = 8;

// Format UZS
function formatUZS(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Toast
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// Theme Toggle
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  document.getElementById("themeToggle").textContent = isDark ? "🌙" : "☀️";
}

function toggleMobileMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

function navigateTo(sectionId) {
  document.getElementById("navLinks").classList.remove("show");
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function filterByNav(group) {
  document.getElementById("navLinks").classList.remove("show");
  if (group === "Kompyuterlar") selectedCategory = "Gaming kompyuterlar";
  else if (group === "Noutbuklar") selectedCategory = "Gaming noutbuklar";
  else if (group === "Ehtiyot qismlar") selectedCategory = "Protsessorlar";
  else if (group === "Aksessuarlar") selectedCategory = "Gaming aksessuarlar";
  currentPage = 1;
  renderCategories();
  renderProducts();
}

// Render Categories
function renderCategories() {
  const bar = document.getElementById("categoryBar");
  bar.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-chip ${cat === selectedCategory ? "active" : ""}" onclick="selectCategory('${cat}')">
      ${cat}
    </button>
  `).join("");
}

function selectCategory(cat) {
  selectedCategory = cat;
  currentPage = 1;
  renderCategories();
  renderProducts();
}

// Render Products + Search + Sort + Pagination
function renderProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const sort = document.getElementById("sortSelect").value;

  let filtered = products.filter(p => {
    const matchCat = selectedCategory === "Barchasi" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(query) || p.specs.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  if (currentPage > totalPages) currentPage = 1;
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

  const grid = document.getElementById("productsGrid");
  if (paginated.length === 0) {
    grid.innerHTML = `<p class="text-muted">Hech qanday mahsulot topilmadi.</p>`;
  } else {
    grid.innerHTML = paginated.map(p => {
      const isFav = wishlist.includes(p.id);
      const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
      return `
        <article class="product-card glass">
          <div class="product-img-wrap">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ""}
            <button class="fav-btn" onclick="toggleWishlist(${p.id})" title="Sevimlilarga qo'shish">
              ${isFav ? "❤️" : "🤍"}
            </button>
          </div>
          <div class="product-body">
            <span class="product-cat">${p.category}</span>
            <h3 class="product-title">${p.name}</h3>
            <p class="product-specs">${p.specs}</p>
            <div class="price-box">
              ${p.oldPrice ? `<span class="old-price">${formatUZS(p.oldPrice)}</span>` : ""}
              <span class="current-price">${formatUZS(p.price)}</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-glow btn-sm" onclick="addToCart(${p.id})">🛒 Savatchaga</button>
              <button class="btn btn-outline btn-sm" onclick="openProductDetail(${p.id})">Batafsil</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const pag = document.getElementById("pagination");
  if (totalPages <= 1) {
    pag.innerHTML = "";
    return;
  }
  let html = "";
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="btn btn-sm ${i === currentPage ? "btn-glow" : "btn-outline"}" onclick="goToPage(${i})">${i}</button>`;
  }
  pag.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  renderProducts();
}

// Wishlist
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Sevimlilardan olib tashlandi");
  } else {
    wishlist.push(id);
    showToast("Sevimlilarga qo'shildi ❤️");
  }
  localStorage.setItem("ako_wishlist", JSON.stringify(wishlist));
  updateBadges();
  renderProducts();
}

function openWishlistModal() {
  const favItems = products.filter(p => wishlist.includes(p.id));
  openModal(`
    <h3>❤️ Sevimli mahsulotlar (${favItems.length})</h3>
    <div style="margin-top:16px; display:grid; gap:10px;">
      ${favItems.length === 0 ? "<p>Sevimlilar ro'yxati bo'sh.</p>" : favItems.map(p => `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" />
          <div style="flex:1">
            <strong>${p.name}</strong>
            <div style="color:var(--primary)">${formatUZS(p.price)}</div>
          </div>
          <button class="btn btn-glow btn-sm" onclick="addToCart(${p.id})">Savatchaga</button>
        </div>
      `).join("")}
    </div>
  `);
}

// Cart
function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });

  localStorage.setItem("ako_cart", JSON.stringify(cart));
  updateBadges();
  renderCart();
  showToast("Mahsulot savatchaga qo'shildi!");
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  localStorage.setItem("ako_cart", JSON.stringify(cart));
  updateBadges();
  renderCart();
}

function toggleCart() {
  document.getElementById("cartDrawer").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = `<p class="text-muted">Savatchangiz hozircha bo'sh.</p>`;
  } else {
    container.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return "";
      total += product.price * item.qty;
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div style="flex:1">
            <strong style="font-size:0.9rem">${product.name}</strong>
            <div style="color:var(--primary); font-weight:700">${formatUZS(product.price)}</div>
            <div class="qty-controls">
              <button class="btn btn-outline btn-sm" onclick="changeQty(${product.id}, -1)">-</button>
              <span>${item.qty}</span>
              <button class="btn btn-outline btn-sm" onclick="changeQty(${product.id}, 1)">+</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cartTotal").textContent = formatUZS(total);
}

function updateBadges() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("authBtn").textContent = currentUser ? currentUser.name.split(" ")[0] : "Kirish";
}

// Product Detail Modal
function openProductDetail(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  openModal(`
    <div style="display:grid; gap:16px;">
      <img src="${p.image}" alt="${p.name}" style="width:100%; height:260px; object-fit:cover; border-radius:14px;" />
      <span class="pill">${p.category}</span>
      <h2>${p.name}</h2>
      <p style="color:var(--text-muted)">${p.description}</p>
      <div class="glass" style="padding:14px; border-radius:12px;">
        <strong>Texnik xususiyatlari:</strong>
        <p style="margin-top:6px; color:var(--primary)">${p.specs}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <strong style="font-size:1.35rem; color:var(--primary)">${formatUZS(p.price)}</strong>
        <button class="btn btn-glow" onclick="addToCart(${p.id}); closeModalForce()">🛒 Savatchaga qo'shish</button>
      </div>
    </div>
  `);
}

// Checkout
function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("Avval savatchaga mahsulot qo'shing!");
    return;
  }
  toggleCart();
  openModal(`
    <h3>📦 Buyurtmani rasmiylashtirish</h3>
    <form onsubmit="submitOrder(event)" style="display:grid; gap:12px; margin-top:16px;">
      <input type="text" id="custName" class="input" placeholder="To'liq ismingiz" value="${currentUser ? currentUser.name : ""}" required />
      <input type="tel" id="custPhone" class="input" placeholder="+998 88 049 48 82" value="${currentUser ? currentUser.phone : ""}" required />
      <input type="text" id="custAddress" class="input" placeholder="Yetkazib berish manzili (Shahar, tuman, ko'cha)" required />
      <button type="submit" class="btn btn-glow">Buyurtmani tasdiqlash</button>
    </form>
  `);
}

function submitOrder(e) {
  e.preventDefault();
  const phone = document.getElementById("custPhone").value.trim();
  const uzPhoneRegex = /^(\+998|998|88|90|91|93|94|95|97|98|99|33|50|77)[\s-]?\d{2,3}[\s-]?\d{2,3}[\s-]?\d{2}[\s-]?\d{2}$/;
  if (!uzPhoneRegex.test(phone)) {
    showToast("Iltimos, O'zbekiston telefon raqamini to'g'ri kiriting!");
    return;
  }

  const total = cart.reduce((sum, item) => {
    const p = products.find(prod => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const newOrder = {
    id: "AKO-" + Math.floor(100000 + Math.random() * 900000),
    customer: document.getElementById("custName").value,
    phone,
    address: document.getElementById("custAddress").value,
    total,
    status: "Yangi buyurtma",
    date: new Date().toLocaleDateString("uz-UZ")
  };

  orders.unshift(newOrder);
  localStorage.setItem("ako_orders", JSON.stringify(orders));
  cart = [];
  localStorage.setItem("ako_cart", JSON.stringify(cart));
  updateBadges();
  closeModalForce();
  showToast(`✅ Buyurtmangiz qabul qilindi! Raqam: ${newOrder.id}`);
}

// Auth Modal (Login / Register / Profile)
function openAuthModal() {
  if (currentUser) {
    openModal(`
      <h3>👤 Shaxsiy kabinet</h3>
      <p style="margin:10px 0;"><strong>Ism:</strong> ${currentUser.name}</p>
      <p style="margin:10px 0;"><strong>Telefon:</strong> ${currentUser.phone}</p>
      <p style="margin:10px 0;"><strong>Email:</strong> ${currentUser.email}</p>
      <h4 style="margin-top:18px;">Buyurtmalar tarixi (${orders.length})</h4>
      <div style="display:grid; gap:8px; margin:10px 0;">
        ${orders.length === 0 ? "<p class='text-muted'>Hali buyurtmalar yo'q.</p>" : orders.map(o => `
          <div class="glass" style="padding:10px; border-radius:10px; font-size:0.88rem;">
            <strong>${o.id}</strong> — ${formatUZS(o.total)} <span style="color:var(--primary)">(${o.status})</span>
          </div>
        `).join("")}
      </div>
      <button class="btn btn-outline w-full" onclick="logoutUser()">Chiqish</button>
    `);
    return;
  }

  openModal(`
    <h3>🔐 Kirish / Ro'yxatdan o'tish</h3>
    <form onsubmit="handleRegister(event)" style="display:grid; gap:12px; margin-top:16px;">
      <input type="text" id="regName" class="input" placeholder="To'liq ismingiz" required />
      <input type="tel" id="regPhone" class="input" placeholder="+998 88 049 48 82" required />
      <input type="email" id="regEmail" class="input" placeholder="Email manzilingiz" required />
      <input type="password" id="regPass" class="input" placeholder="Parol (kamida 6 belgi)" minlength="6" required />
      <button type="submit" class="btn btn-glow">Davom etish</button>
    </form>
  `);
}

function handleRegister(e) {
  e.preventDefault();
  currentUser = {
    name: document.getElementById("regName").value,
    phone: document.getElementById("regPhone").value,
    email: document.getElementById("regEmail").value
  };
  localStorage.setItem("ako_user", JSON.stringify(currentUser));
  updateBadges();
  closeModalForce();
  showToast(`Xush kelibsiz, ${currentUser.name}!`);
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("ako_user");
  updateBadges();
  closeModalForce();
  showToast("Tizimdan chiqdingiz.");
}

// Admin Panel (Mahsulot qo'shish va buyurtmalarni boshqarish)
function openAdminModal() {
  openModal(`
    <h3>⚙️ Admin Boshqaruv Paneli</h3>
    <p class="text-muted" style="font-size:0.85rem; margin-bottom:14px;">Yangi mahsulot qo'shish va buyurtmalarni kuzatish</p>
    <form onsubmit="addNewProduct(event)" style="display:grid; gap:10px;">
      <input type="text" id="pName" class="input" placeholder="Mahsulot nomi" required />
      <select id="pCat" class="input">
        ${CATEGORIES.filter(c => c !== "Barchasi").map(c => `<option value="${c}">${c}</option>`).join("")}
      </select>
      <input type="number" id="pPrice" class="input" placeholder="Narxi (so'mda)" required />
      <input type="url" id="pImg" class="input" placeholder="Rasm URL manzili (https://...)" required />
      <input type="text" id="pSpecs" class="input" placeholder="Texnik xususiyatlari" required />
      <button type="submit" class="btn btn-glow">+ Mahsulot qo'shish</button>
    </form>

    <h4 style="margin-top:20px;">So'nggi buyurtmalar (${orders.length})</h4>
    <div style="display:grid; gap:8px; margin-top:8px;">
      ${orders.length === 0 ? "<p class='text-muted'>Buyurtmalar mavjud emas.</p>" : orders.map((o, idx) => `
        <div class="glass" style="padding:10px; border-radius:10px; font-size:0.85rem; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>${o.id}</strong> | ${o.customer} (${o.phone})<br/>
            <span>${formatUZS(o.total)} — <b>${o.status}</b></span>
          </div>
          <button class="btn btn-outline btn-sm" onclick="cycleOrderStatus(${idx})">Holatni o'zgartirish</button>
        </div>
      `).join("")}
    </div>
  `);
}

function addNewProduct(e) {
  e.preventDefault();
  const newProd = {
    id: Date.now(),
    name: document.getElementById("pName").value,
    category: document.getElementById("pCat").value,
    price: Number(document.getElementById("pPrice").value),
    oldPrice: null,
    image: document.getElementById("pImg").value,
    specs: document.getElementById("pSpecs").value,
    description: "ANDIJON KOMPYUTER OLAMI rasmiy kafolatli mahsuloti."
  };
  products.unshift(newProd);
  localStorage.setItem("ako_products", JSON.stringify(products));
  renderProducts();
  closeModalForce();
  showToast("✅ Yangi mahsulot katalogga qo'shildi!");
}

function cycleOrderStatus(index) {
  const statuses = ["Yangi buyurtma", "Tasdiqlandi", "Yetkazib berilmoqda", "Yetkazildi"];
  const currentIdx = statuses.indexOf(orders[index].status);
  orders[index].status = statuses[(currentIdx + 1) % statuses.length];
  localStorage.setItem("ako_orders", JSON.stringify(orders));
  openAdminModal();
  showToast("Buyurtma holati yangilandi!");
}

function handleContactSubmit(e) {
  e.preventDefault();
  e.target.reset();
  showToast("✅ Xabaringiz yuborildi! Tez orada bog'lanamiz.");
}

// Modal Helpers
function openModal(html) {
  document.getElementById("modalContent").innerHTML = `
    <div style="display:flex; justify-content:flex-end;">
      <button class="icon-btn" onclick="closeModalForce()">✕</button>
    </div>
    ${html}
  `;
  document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal(e) {
  if (e.target.id === "modalBackdrop") closeModalForce();
}

function closeModalForce() {
  document.getElementById("modalBackdrop").classList.remove("open");
}

// Init
renderCategories();
renderProducts();
updateBadges();