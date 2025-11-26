// --- DATA (Données des stickers) ---
const stickersData = [
  {
    id: 1,
    name: "Jardin Secret",
    category: "nature",
    price: "4.50€",
    img: "https://images.unsplash.com/photo-1598030232490-a35940c61cf4?q=80&w=400&auto=format&fit=crop",
    desc: "Une composition florale délicate.",
  },
  {
    id: 2,
    name: "Analog Soul",
    category: "vintage",
    price: "3.90€",
    img: "https://images.unsplash.com/photo-1547847051-1e96a41400d3?q=80&w=400&auto=format&fit=crop",
    desc: "L'esthétique des années 80.",
  },
  {
    id: 3,
    name: "Fluid Shapes",
    category: "abstract",
    price: "4.00€",
    img: "https://images.unsplash.com/photo-1582218084534-8c8f01b5a265?q=80&w=400&auto=format&fit=crop",
    desc: "Mouvements de couleurs douces.",
  },
  {
    id: 4,
    name: "Passport Stamp",
    category: "travel",
    price: "3.50€",
    img: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=400&auto=format&fit=crop",
    desc: "Pour les globe-trotters.",
  },
  {
    id: 5,
    name: "Botanique Bleue",
    category: "nature",
    price: "5.00€",
    img: "https://images.unsplash.com/photo-1616422703893-9c17e47f7d98?q=80&w=400&auto=format&fit=crop",
    desc: "Cyanotype et feuilles séchées.",
  },
  {
    id: 6,
    name: "Café de Paris",
    category: "vintage",
    price: "4.20€",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400&auto=format&fit=crop",
    desc: "Pause café en terrasse.",
  },
  {
    id: 7,
    name: "Montagnes",
    category: "travel",
    price: "4.80€",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=400&auto=format&fit=crop",
    desc: "L'appel des sommets.",
  },
  {
    id: 8,
    name: "Géométrie Pure",
    category: "abstract",
    price: "3.50€",
    img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop",
    desc: "Lignes et minimalisme.",
  },
];

// --- INIT ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize AOS (Animation On Scroll)
  AOS.init({
    duration: 800,
    once: true,
    offset: 100,
  });

  // 2. Render Initial Stickers
  renderStickers("all");

  // 3. Event Listeners
  setupFilters();
  setupMobileMenu();
  setupContactForm();
  setupScrollEffects();
  setupCategoryCards();
});

// --- FUNCTIONS ---

function renderStickers(filter) {
  const grid = document.getElementById("stickers-grid");
  grid.innerHTML = ""; // Clear grid

  const filteredData =
    filter === "all"
      ? stickersData
      : stickersData.filter((item) => item.category === filter);

  if (filteredData.length === 0) {
    grid.innerHTML =
      '<p class="text-center col-span-full text-brand-white/50 italic">Aucun sticker trouvé dans cette catégorie.</p>';
    return;
  }

  filteredData.forEach((sticker, index) => {
    const card = document.createElement("div");
    // Note: Utilisation de 'glass-card-light' défini dans le CSS
    card.className =
      "glass-card-light rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", index * 50); // Effet cascade

    card.innerHTML = `
            <div class="sticker-img-wrapper h-48 w-full bg-gray-100 relative">
                <img src="${sticker.img}" alt="${sticker.name}" class="w-full h-full object-cover">
                <div class="absolute top-3 right-3 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-brand-ice shadow-sm">
                    ${sticker.price}
                </div>
            </div>
            <div class="p-5">
                <div class="text-xs text-brand-ice bg-brand-ice/10 inline-block px-2 py-0.5 rounded mb-2 uppercase font-bold tracking-wider">
                    ${sticker.category}
                </div>
                <h3 class="font-display font-bold text-lg text-brand-white mb-1">${sticker.name}</h3>
                <p class="text-sm text-brand-white/60">${sticker.desc}</p>
            </div>
        `;
    grid.appendChild(card);
  });
}

function setupFilters() {
  // Note: Utilise la classe .filter-btn-light définie dans le HTML/CSS
  const buttons = document.querySelectorAll("#filter-container button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all
      buttons.forEach((b) => b.classList.remove("active"));
      // Add active to clicked
      btn.classList.add("active");

      // Filter
      const filterValue = btn.getAttribute("data-filter");
      renderStickers(filterValue);
    });
  });
}

function setupCategoryCards() {
  const cards = document.querySelectorAll(".category-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.getAttribute("data-category");

      // Scroll to stickers section
      const section = document.getElementById("stickers");
      section.scrollIntoView({ behavior: "smooth" });

      // Activate button visually
      const buttons = document.querySelectorAll("#filter-container button");
      buttons.forEach((b) => {
        // Reset styling
        b.classList.remove("active");
        if (b.getAttribute("data-filter") === category) {
          b.classList.add("active");
          // Trigger render logic
          renderStickers(category);
        }
      });
    });
  });
}

function setupMobileMenu() {
  const btn = document.getElementById("burger-btn");
  const menu = document.getElementById("mobile-menu");
  const links = document.querySelectorAll(".mobile-link");
  let isOpen = false;

  // Toggle menu
  btn.addEventListener("click", () => {
    isOpen = !isOpen;
    if (isOpen) {
      menu.classList.remove("scale-y-0");
      // Change icon to close (using fontawesome class if available, or simpler logic)
      btn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
      menu.classList.add("scale-y-0");
      btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });

  // Close menu when link clicked
  links.forEach((link) => {
    link.addEventListener("click", () => {
      isOpen = false;
      menu.classList.add("scale-y-0");
      btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const toast = document.getElementById("toast");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Simulate sending animation
    const btn = form.querySelector("button");
    const originalText = btn.innerText;
    btn.innerText = "Envoi...";
    btn.disabled = true;
    btn.classList.add("opacity-75");

    setTimeout(() => {
      // Reset Form
      form.reset();
      btn.innerText = originalText;
      btn.disabled = false;
      btn.classList.remove("opacity-75");

      // Show Toast
      toast.classList.remove("opacity-0", "translate-y-20");

      // Hide Toast after 3s
      setTimeout(() => {
        toast.classList.add("opacity-0", "translate-y-20");
      }, 3000);
    }, 1500);
  });
}

function setupScrollEffects() {
  const header = document.getElementById("header");
  const scrollTopBtn = document.getElementById("scroll-top");

  window.addEventListener("scroll", () => {
    // Header Shadow on Scroll
    if (window.scrollY > 50) {
      header.classList.add("py-2");
      header.classList.remove("py-4");
      // Add subtle shadow to glass nav if needed via JS or CSS class toggle
    } else {
      header.classList.add("py-4");
      header.classList.remove("py-2");
    }

    // Show/Hide Scroll Top Button
    if (window.scrollY > 500) {
      scrollTopBtn.classList.remove("opacity-0", "translate-y-10");
      scrollTopBtn.classList.add("cursor-pointer");
    } else {
      scrollTopBtn.classList.add("opacity-0", "translate-y-10");
      scrollTopBtn.classList.remove("cursor-pointer");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
