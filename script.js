// Nomor WhatsApp resmi MatchaBoy x Ducks (format internasional tanpa +)
const WHATSAPP_NUMBER = "6283879484383";

// Data Menu MatchaBoy × Ducks x Kopi Gen Z
const MENU_ITEMS = [
  {
    id: 1,
    name: "Matcha OG",
    category: "matcha",
    tag: "Matcha Series • Best Seller",
    price: 13000,
    img: "assets/matcha-og.jpg",
    desc: "Racikan matcha autentik yang creamy, seimbang antara manis dan pahit teh hijau."
  },
  {
    id: 2,
    name: "Matcha Honey",
    category: "matcha",
    tag: "Matcha Series",
    price: 16000,
    img: "assets/matcha-honey.jpg",
    desc: "Perpaduan lembut matcha dengan manis alami madu yang menyegarkan."
  },
  {
    id: 3,
    name: "Matcha Strawberry",
    category: "matcha",
    tag: "Matcha Series • Favorit",
    price: 16000,
    img: "assets/matcha-strawberry.jpg",
    desc: "Layer cantik strawberry manis-asam berpadu dengan matcha yang pekat."
  },
  {
    id: 4,
    name: "Butterscotch Coffee",
    category: "kopi",
    tag: "Kopi Gen Z • Signature",
    price: 16000,
    img: "assets/butterscotch.jpg",
    desc: "Espresso lembut dipadukan dengan manis gurih saus butterscotch."
  },
  {
    id: 5,
    name: "Coffee Gula Aren",
    category: "kopi",
    tag: "Kopi Gen Z",
    price: 13000,
    img: "assets/gula-aren.jpg",
    desc: "Kopi susu klasik dengan sentuhan gula aren alami yang aromatik."
  },
  {
    id: 6,
    name: "Berrycano",
    category: "kopi",
    tag: "Kopi Gen Z • Refreshing",
    price: 13000,
    img: "assets/berrycano.jpg",
    desc: "Sensasi segar americano yang dipadukan dengan manis asam buah berry."
  },
  {
    id: 7,
    name: "Latte",
    category: "kopi",
    tag: "Kopi Gen Z",
    price: 11000,
    img: "assets/latte.jpg",
    desc: "Espresso dengan susu steamed yang lembut dan seimbang."
  },
  {
    id: 8,
    name: "Americano",
    category: "kopi",
    tag: "Kopi Gen Z",
    price: 10000,
    img: "assets/americano.jpg",
    desc: "Espresso segar yang ringan, sederhana, dan bikin melek."
  },
  {
    id: 9,
    name: "Milk Drink Cokelat",
    category: "non-coffee",
    tag: "Non-Coffee",
    price: 13000,
    img: "assets/cokelat.jpg",
    desc: "Minuman cokelat susu yang pekat, manis pas, dan disukai semua kalangan."
  }
];

let cart = [];
let toastTimer;

// Format Rupiah
function formatRupiah(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

// Floating Matcha Particles in Hero
const particlesEl = document.getElementById("particles");
if (particlesEl) {
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const size = Math.random() * 8 + 4;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 8 + 7}s`;
    p.style.animationDelay = `${Math.random() * 6}s`;
    particlesEl.appendChild(p);
  }
}

// Cursor Glow Spotlight (Desktop)
const cursorGlow = document.getElementById("cursorGlow");
if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
  window.addEventListener("mousemove", (e) => {
    cursorGlow.style.opacity = "1";
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

// Animated Number Counters on Load
document.querySelectorAll(".counter").forEach((el) => {
  const target = parseInt(el.dataset.target, 10);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 35));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = `${prefix}${current}${suffix}`;
  }, 28);
});

// Toast Notification
function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Flying Dot Effect to Cart Button
function flyToCart(sourceBtn) {
  const cartBtn = document.getElementById("openCartBtn");
  const start = sourceBtn.getBoundingClientRect();
  const end = cartBtn.getBoundingClientRect();

  const dot = document.createElement("span");
  dot.className = "fly-dot";
  dot.style.left = `${start.left + start.width / 2}px`;
  dot.style.top = `${start.top + start.height / 2}px`;
  document.body.appendChild(dot);

  requestAnimationFrame(() => {
    const dx = end.left + end.width / 2 - (start.left + start.width / 2);
    const dy = end.top + end.height / 2 - (start.top + start.height / 2);
    dot.style.transform = `translate(${dx}px, ${dy}px) scale(0.4)`;
    dot.style.opacity = "0";
  });

  setTimeout(() => dot.remove(), 680);
}

// Render Menu Cards with Stagger Animation
const menuGrid = document.getElementById("menuGrid");
function renderMenu(filter = "all") {
  const filtered = filter === "all" ? MENU_ITEMS : MENU_ITEMS.filter(item => item.category === filter);
  menuGrid.innerHTML = filtered.map((item, idx) => `
    <article class="menu-card" style="animation-delay: ${idx * 65}ms">
      <div>
        <div class="menu-img-wrap">
          <img src="${item.img}" alt="${item.name} MatchaBoy x Ducks Kopi Gen Z Subang" class="menu-img" loading="lazy" onerror="this.parentElement.style.display='none'" />
        </div>
        <span class="menu-tag">${item.tag}</span>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="menu-footer">
        <span class="price">${formatRupiah(item.price)}</span>
        <button class="add-btn" onclick="addToCart(${item.id}, this)">+ Tambah</button>
      </div>
    </article>
  `).join("");
}

// Filter Buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.filter);
  });
});

// Cart Functions
function addToCart(id, btnEl) {
  const item = MENU_ITEMS.find(m => m.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  if (btnEl) flyToCart(btnEl);
  updateCartUI();

  // Pop animation on cart button
  const cartBtn = document.getElementById("openCartBtn");
  cartBtn.classList.remove("pop");
  void cartBtn.offsetWidth;
  cartBtn.classList.add("pop");

  showToast(`✓ ${item.name} ditambahkan ke keranjang`);
}

function changeQty(id, delta) {
  const existing = cart.find(c => c.id === id);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = formatRupiah(totalPrice);

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-cart">Keranjang masih kosong. Yuk pilih menu favoritmu!</p>`;
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${formatRupiah(item.price)} × ${item.qty}</span>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${item.id}, -1)" aria-label="Kurangi">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)" aria-label="Tambah">+</button>
      </div>
    </div>
  `).join("");
}

// Drawer Toggle
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function toggleCart(open) {
  cartDrawer.classList.toggle("open", open);
  cartOverlay.classList.toggle("open", open);
}

document.getElementById("openCartBtn").addEventListener("click", () => toggleCart(true));
document.getElementById("closeCartBtn").addEventListener("click", () => toggleCart(false));
cartOverlay.addEventListener("click", () => toggleCart(false));

// Mobile Nav Toggle
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Close mobile menu on link click
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

// Scroll Progress Bar + Navbar Shadow
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  document.getElementById("scrollProgress").style.width = `${progress}%`;
  document.querySelector(".navbar").classList.toggle("scrolled", scrollTop > 20);
});

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal, .reveal-left, .reveal-scale").forEach(el => revealObserver.observe(el));

// Interactive 3D Tilt + Moving Shine on Hero Card (Desktop)
const tiltCard = document.getElementById("tiltCard");
const cardShine = document.getElementById("cardShine");
if (tiltCard && window.matchMedia("(hover: hover)").matches) {
  tiltCard.addEventListener("mousemove", (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const x = px - 0.5;
    const y = py - 0.5;
    tiltCard.style.animation = "none";
    tiltCard.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
    if (cardShine) {
      cardShine.style.opacity = "1";
      cardShine.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.2), transparent 55%)`;
    }
  });
  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "";
    tiltCard.style.animation = "gentleFloat 4.8s ease-in-out infinite";
    if (cardShine) cardShine.style.opacity = "0";
  });
}

// Toggle Kotak QR DANA saat Metode Pembayaran Diganti
const paymentSelect = document.getElementById("paymentSelect");
const qrisBox = document.getElementById("qrisBox");
const closeQrisBtn = document.getElementById("closeQrisBtn");

if (paymentSelect && qrisBox) {
  paymentSelect.addEventListener("change", () => {
    qrisBox.classList.toggle("show", paymentSelect.value === "DANA (Scan QR)");
  });
}

if (closeQrisBtn && qrisBox) {
  closeQrisBtn.addEventListener("click", () => {
    qrisBox.classList.remove("show");
    if (paymentSelect) {
      paymentSelect.value = "Cash / COD";
    }
  });
}

// Modal Notifikasi (Sukses & Peringatan Keranjang Kosong)
const successModal = document.getElementById("successModal");
const successIcon = successModal ? successModal.querySelector(".success-icon") : null;
const successTitle = document.getElementById("successTitle");
const successDetail = document.getElementById("successDetail");
const closeSuccessBtn = document.getElementById("closeSuccessBtn");

if (closeSuccessBtn && successModal) {
  closeSuccessBtn.addEventListener("click", () => {
    successModal.classList.remove("show");
  });
}

if (successModal) {
  successModal.addEventListener("click", (e) => {
    if (e.target === successModal) {
      successModal.classList.remove("show");
    }
  });
}

function showStatusModal({ type = "success", title, detail, buttonText = "Selesai" }) {
  if (successIcon) {
    successIcon.textContent = type === "warning" ? "!" : "✓";
    successIcon.classList.toggle("warning", type === "warning");
  }
  if (successTitle) successTitle.textContent = title;
  if (successDetail) successDetail.textContent = detail;
  if (closeSuccessBtn) closeSuccessBtn.textContent = buttonText;
  if (successModal) successModal.classList.add("show");
}

// Checkout via WhatsApp
document.getElementById("checkoutWaBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showStatusModal({
      type: "warning",
      title: "Keranjang Masih Kosong",
      detail: "Pilih menu favoritmu terlebih dahulu sebelum melanjutkan pesanan ke WhatsApp ya!",
      buttonText: "Pilih Menu"
    });
    return;
  }
  const paymentMethod = paymentSelect ? paymentSelect.value : "Cash / COD";
  const lines = cart.map(i => `- ${i.name} (${i.qty}x) = ${formatRupiah(i.price * i.qty)}`);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const extraNote = paymentMethod === "DANA (Scan QR)"
    ? "%0A%0A(Saya sudah/akan melampirkan bukti bayar DANA di sini.)"
    : "";

  const message = `Halo MatchaBoy x Ducks [WEB]! Saya mau pesan:%0A${lines.join("%0A")}%0A%0ATotal Estimasi: ${formatRupiah(total)}%0AMetode Pembayaran: ${paymentMethod}${extraNote}%0AMohon konfirmasi ketersediaannya ya.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");

  // Tutup keranjang, reset isi & QR box, lalu tampilkan pop-up notifikasi
  cart = [];
  updateCartUI();
  toggleCart(false);
  if (qrisBox) qrisBox.classList.remove("show");
  if (paymentSelect) paymentSelect.value = "Cash / COD";

  showStatusModal({
    type: "success",
    title: "Pesanan Siap Diproses!",
    detail: `Pesanan senilai ${formatRupiah(total)} (${paymentMethod}) sudah diteruskan ke WhatsApp. Silakan kirim chat di WhatsApp untuk konfirmasi.`,
    buttonText: "Selesai"
  });
});

// Fungsi Smooth Scroll "Kembali ke atas ↑"
const backToTopBtn = document.querySelector(".back-to-top");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Initial render
renderMenu();
