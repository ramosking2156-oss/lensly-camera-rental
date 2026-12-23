const products = [
  {
    id: 1,
    category: "كاميرات",
    name: "Sony A7 IV",
    nameEn: "Sony A7 IV",
    price: 850,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    category: "عدسات",
    name: "Canon RF 24-70mm",
    nameEn: "Canon RF 24-70mm",
    price: 420,
    image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    category: "إضاءة",
    name: "Aputure 300D II",
    nameEn: "Aputure 300D II",
    price: 390,
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    category: "كاميرات",
    name: "Fujifilm X-T5",
    nameEn: "Fujifilm X-T5",
    price: 760,
    image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    category: "صوت",
    name: "Rode Wireless GO II",
    nameEn: "Rode Wireless GO II",
    price: 220,
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    category: "عدسات",
    name: "Sigma 85mm f/1.4",
    nameEn: "Sigma 85mm f/1.4",
    price: 350,
    image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    category: "كاميرات",
    name: "Canon EOS R6 Mark II",
    nameEn: "Canon EOS R6 Mark II",
    price: 920,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    category: "عدسات",
    name: "Sony FE 16-35mm",
    nameEn: "Sony FE 16-35mm",
    price: 480,
    image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 9,
    category: "إضاءة",
    name: "Godox SL60W",
    nameEn: "Godox SL60W",
    price: 180,
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 10,
    category: "صوت",
    name: "Sennheiser MKE 600",
    nameEn: "Sennheiser MKE 600",
    price: 260,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 11,
    category: "كاميرات",
    name: "Nikon Z8",
    nameEn: "Nikon Z8",
    price: 1100,
    image: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 12,
    category: "إضاءة",
    name: "Nanlite PavoTube II",
    nameEn: "Nanlite PavoTube II",
    price: 300,
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85"
  }
];

const grid = document.getElementById("productGrid");
const cart = [];
let currentLanguage = "ar";

function renderProducts(items) {
  grid.innerHTML = items.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${currentLanguage === "ar" ? product.name : product.nameEn}" loading="lazy" />
        <div class="availability">${currentLanguage === "ar" ? "متاح" : "Available"}</div>
      </div>
      <div class="product-info">
        <div class="product-category">${currentLanguage === "ar" ? product.category : translateCategory(product.category)}</div>
        <h3>${currentLanguage === "ar" ? product.name : product.nameEn}</h3>
        <div class="product-bottom">
          <div class="price"><strong>${product.price}</strong> <span>${currentLanguage === "ar" ? "جنيه / يوم" : "EGP / day"}</span></div>
          <button class="add-btn" data-id="${product.id}" aria-label="${currentLanguage === "ar" ? "إضافة" : "Add"} ${currentLanguage === "ar" ? product.name : product.nameEn} ${currentLanguage === "ar" ? "للسلة" : "to cart"}">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function translateCategory(category) {
  return {
    "كاميرات": "Cameras",
    "عدسات": "Lenses",
    "إضاءة": "Lighting",
    "صوت": "Audio"
  }[category] || "All";
}

renderProducts(products);

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.category;
    renderProducts(category === "الكل" ? products : products.filter(product => product.category === category));
  });
});

document.getElementById("viewAll").addEventListener("click", () => {
  document.querySelectorAll(".category").forEach(item => item.classList.remove("active"));
  document.querySelector('[data-category="الكل"]').classList.add("active");
  renderProducts(products);
  document.getElementById("catalog").scrollIntoView();
});

grid.addEventListener("click", event => {
  const button = event.target.closest(".add-btn");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.id));
  if (!cart.some(item => item.id === product.id)) cart.push(product);
  updateCart();
  openCart();
});

function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;
  const cartItems = document.getElementById("cartItems");
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">السلة فارغة حاليًا</p>';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${currentLanguage === "ar" ? item.name : item.nameEn}" />
      <div><strong>${currentLanguage === "ar" ? item.name : item.nameEn}</strong><span>${item.price} ${currentLanguage === "ar" ? "جنيه / يوم" : "EGP / day"}</span></div>
      <button class="remove-item" data-id="${item.id}" aria-label="${currentLanguage === "ar" ? "إزالة" : "Remove"} ${currentLanguage === "ar" ? item.name : item.nameEn}">×</button>
    </div>
  `).join("");
}

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  const id = Number(button.dataset.id);
  const index = cart.findIndex(item => item.id === id);
  if (index !== -1) cart.splice(index, 1);
  updateCart();
});

const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");
function openCart() {
  cartDrawer.classList.add("open");
  backdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  backdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
backdrop.addEventListener("click", closeCart);

const searchOverlay = document.getElementById("searchOverlay");
document.getElementById("searchButton").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  setTimeout(() => document.getElementById("searchInput").focus(), 250);
});
document.getElementById("closeSearch").addEventListener("click", () => {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
});

document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  renderProducts(products.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.nameEn.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query) ||
    translateCategory(product.category).toLowerCase().includes(query)
  ));
  document.getElementById("catalog").scrollIntoView();
  if (!query) renderProducts(products);
});

document.getElementById("menuButton").addEventListener("click", event => {
  const links = document.getElementById("navLinks");
  const open = links.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
});

const translations = {
  ar: {
    title: "Mahmoud Essam - تأجير معدات التصوير",
    navEquipment: "المعدات",
    navHow: "كيف يعمل",
    navContact: "تواصل معنا",
    eyebrow: "معدات احترافية تحت تصرفك",
    headingStart: "التقط رؤيتك،",
    headingEnd: "من غير قلق المعدات.",
    heroText: "اختار من مجموعة مختارة بعناية من الكاميرات والعدسات والإضاءة، واستأجرها لليوم أو للمشروع كله.",
    browse: "تصفح المعدات",
    knowHow: "اعرف كيف يعمل",
    safety: "فحص سلامة المعدات",
    ready: "جاهزة للاستخدام 100%",
    categories: ["الكل", "كاميرات", "عدسات", "إضاءة", "صوت"],
    popular: "المعدات الأكثر طلبًا",
    catalogHeading: "جاهزة لمشروعك القادم",
    viewAll: "عرض الكل",
    searchLabel: "دور على المعدات",
    searchPlaceholder: "مثال: Sony A7 IV",
    cartTitle: "سلة التأجير",
    emptyCart: "السلة فارغة حاليًا",
    checkout: "متابعة الحجز",
    footer: "كل ما تحتاجه لرؤية أوضح ولقطة أفضل.",
    langCode: "EN"
  },
  en: {
    title: "Lensly - Camera Rental",
    navEquipment: "Equipment",
    navHow: "How it works",
    navContact: "Contact",
    eyebrow: "Professional gear within reach",
    headingStart: "Capture your vision,",
    headingEnd: "without equipment worries.",
    heroText: "Choose from a curated collection of cameras, lenses and lighting, and rent it for a day or for the entire project.",
    browse: "Browse equipment",
    knowHow: "How it works",
    safety: "Equipment safety check",
    ready: "100% ready to use",
    categories: ["All", "Cameras", "Lenses", "Lighting", "Audio"],
    popular: "Most requested equipment",
    catalogHeading: "Ready for your next project",
    viewAll: "View all",
    searchLabel: "Search equipment",
    searchPlaceholder: "Example: Sony A7 IV",
    cartTitle: "Rental cart",
    emptyCart: "Your cart is currently empty",
    checkout: "Continue booking",
    footer: "Everything you need for a clearer vision and a better shot.",
    langCode: "AR"
  }
};

function setLanguage(language) {
  currentLanguage = language;
  const text = translations[language];
  const isArabic = language === "ar";

  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = text.title;
  document.getElementById("languageCode").textContent = text.langCode;

  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks[0].textContent = text.navEquipment;
  navLinks[1].textContent = text.navHow;
  navLinks[2].textContent = text.navContact;

  document.querySelector(".hero h1").innerHTML = `${text.headingStart}<br /><em>${text.headingEnd}</em>`;
  document.querySelector(".hero-content > p").textContent = text.heroText;
  document.querySelector(".hero-actions .primary-btn").innerHTML = `${text.browse} <span>${isArabic ? "←" : "→"}</span>`;
  document.querySelector(".hero-actions .text-btn").textContent = text.knowHow;
  document.querySelectorAll(".eyebrow")[0].innerHTML = `<span></span>${text.eyebrow}`;
  document.querySelector(".floating-card strong").textContent = text.safety;
  document.querySelector(".floating-card span").textContent = text.ready;

  document.querySelectorAll(".category").forEach((button, index) => {
    button.textContent = text.categories[index];
    button.dataset.category = isArabic
      ? ["الكل", "كاميرات", "عدسات", "إضاءة", "صوت"][index]
      : ["الكل", "كاميرات", "عدسات", "إضاءة", "صوت"][index];
  });

  document.querySelector(".catalog .section-heading h2").textContent = text.catalogHeading;
  document.querySelector(".catalog .eyebrow").innerHTML = `<span></span>${text.popular}`;
  document.querySelector(".view-all").innerHTML = `${text.viewAll} <span>${isArabic ? "←" : "→"}</span>`;
  document.querySelector(".search-box label").textContent = text.searchLabel;
  document.getElementById("searchInput").placeholder = text.searchPlaceholder;
  document.querySelector(".drawer-head h2").textContent = text.cartTitle;
  document.getElementById("checkoutBtn").textContent = text.checkout;
  document.querySelector("footer .footer-inner p").textContent = text.footer;

  if (!cart.length) document.querySelector(".empty-cart").textContent = text.emptyCart;
  renderProducts(document.querySelector(".category.active").dataset.category === "الكل"
    ? products
    : products.filter(product => product.category === document.querySelector(".category.active").dataset.category));
  updateCart();
}

document.getElementById("languageButton").addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});
