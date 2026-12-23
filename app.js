const INVENTORY = [
  {
    id: "haier-chest-freezer",
    title: "Haier Thermocool Chest Freezer (HTF-203H)",
    category: "Kitchen & Cooling",
    condition: "Available",
    images: ["images/haier-chest-freezer.jpg"],
    description:
      "Grey Haier Thermocool HTF-203H deep chest freezer with inner aluminum liner, removable wire storage basket, front drain plug, and temperature control dial.",
    notes: "Model: HTF-203H. Great for home bulk storage or small business use."
  },
  {
    id: "deep-chest-freezer-interior",
    title: "Chest Freezer (Working Interior View)",
    category: "Kitchen & Cooling",
    condition: "Available",
    images: ["images/deep-chest-freezer-interior.jpg"],
    description:
      "Deep chest freezer shown powered on and actively freezing with wire hanging basket and frost build-up proving cooling performance.",
    notes: "Clean interior cavity. Ready for inspection and testing before pickup."
  },
  {
    id: "hisense-red-fridge",
    title: "Hisense Red Top-Mount Fridge with Water Dispenser",
    category: "Kitchen & Cooling",
    condition: "Available",
    images: ["images/hisense-red-fridge.jpg"],
    description:
      "Glossy red Hisense two-door refrigerator featuring a built-in front water dispenser, top freezer compartment, and door lock.",
    notes: "Eye-catching red finish. Compact footprint ideal for apartments."
  },
  {
    id: "french-door-fridge",
    title: "Stainless Steel French-Door Bottom-Freezer Fridge",
    category: "Kitchen & Cooling",
    condition: "Available",
    images: ["images/french-door-fridge.jpg"],
    description:
      "Spacious stainless steel double-door refrigerator with interior lighting, twin crisper drawers, bottle rack, adjustable door bins, and bottom pull-out freezer drawers.",
    notes: "Powered on and lighting working. Ideal for large families."
  },
  {
    id: "white-single-fridge",
    title: "White Single-Door Refrigerator (Lockable)",
    category: "Kitchen & Cooling",
    condition: "Available",
    images: ["images/white-single-fridge.jpg"],
    description:
      "Compact white upright single-door refrigerator with key lock and wooden-style top surface. Great for a room, office, or kitchen backup.",
    notes: "Decorative stickers on front can be easily removed."
  },
  {
    id: "white-mini-fridge",
    title: "White Mini Fridge / Bar Fridge",
    category: "Kitchen & Cooling",
    condition: "Available",
    images: ["images/white-mini-fridge.jpg"],
    description:
      "Clean, working compact mini refrigerator with bright interior light, glass shelving, and dedicated upper chiller compartment.",
    notes: "Tested cooling with water sachets inside. Ideal for bedrooms or offices."
  },
  {
    id: "gas-cooker-oven",
    title: "Stainless Steel 4-Burner Gas Cooker & Oven",
    category: "Kitchen & Cooling",
    condition: "Available",
    images: ["images/gas-cooker-oven.jpg"],
    description:
      "Freestanding stainless steel gas cooker featuring 4 burners, center grilling/warmer plate, hinged glass lid, rotary control knobs, and wide lower oven.",
    notes: "Great all-in-one cooking range for home kitchens."
  },
  {
    id: "washing-machine",
    title: "Top-Load Automatic Washing Machine",
    category: "Laundry & Home",
    condition: "Available",
    images: ["images/washing-machine.jpg"],
    description:
      "White and black top-load automatic washing machine with digital push-button control panel, water level controls, and 'Super Clean' cycle modes.",
    notes: "Compact upright design with dual rear water inlets."
  },
  {
    id: "hisense-split-ac",
    title: "Hisense Split Air Conditioner (R410A)",
    category: "Laundry & Home",
    condition: "Available",
    images: ["images/hisense-split-ac.jpg"],
    description:
      "Wall-mounted Hisense indoor split AC unit (R410A New Platform) featuring Super Cooling, Ultra-Low Noise, Auto-Restart, and I-Feel functions.",
    notes: "Currently mounted; ready for inspection and professional uninstallation."
  },
  {
    id: "chesterfield-sofa-set",
    title: "Grey Velvet Chesterfield Sofa Set (3-Piece)",
    category: "Furniture & Beds",
    condition: "Available",
    images: ["images/chesterfield-sofa-set.jpg"],
    description:
      "Complete matching living room set featuring deep button-tufted grey velvet upholstery, rolled Chesterfield arms, and sleek metal legs.",
    notes: "Includes multi-seater sofa and matching armchairs."
  },
  {
    id: "navy-velvet-bed",
    title: "Navy Blue Velvet Bed Frame & Mattress",
    category: "Furniture & Beds",
    condition: "Available",
    images: ["images/navy-velvet-bed.jpg"],
    description:
      "Stylish navy blue velvet bed frame with stepped headboard and footboard accented with gold vertical trim, paired with a patterned mattress.",
    notes: "Matching navy nightstand visible beside the bed."
  },
  {
    id: "winco-foam-bed",
    title: "Winco Foam Mattress & Dark Wood Bed Frame",
    category: "Furniture & Beds",
    condition: "Available",
    images: ["images/winco-foam-bed.jpg"],
    description:
      "Orange-patterned Winco Foam mattress resting on a dark brown wooden bed frame with matching headboard.",
    notes: "Clean surface; ready for immediate use."
  },
  {
    id: "winghan-mattress",
    title: "Winghan Cream Quilted Mattress",
    category: "Furniture & Beds",
    condition: "Available",
    images: ["images/winghan-mattress.jpg"],
    description:
      "Thick cream quilted Winghan mattress with diamond/hexagon stitching and intact brand label.",
    notes: "Minimal signs of wear; very neat finish."
  },
  {
    id: "smart-led-tv",
    title: "Smart LED Flat-Screen TV",
    category: "Electronics",
    condition: "Available",
    images: ["images/smart-led-tv.jpg"],
    description:
      "Slim-bezel widescreen Smart LED TV shown streaming Netflix clearly with vivid display and sharp color reproduction.",
    notes: "Remote control visible. Ready for live testing before pickup."
  },
  {
    id: "infinix-x6852",
    title: "Infinix X6852 Smartphone (256GB / 8GB RAM)",
    category: "Electronics",
    condition: "Available",
    images: ["images/infinix-x6852-back.jpg", "images/infinix-x6852-front.jpg"],
    description:
      "Dark grey Infinix X6852 smartphone with 256GB storage + 8GB RAM, 108MP Super Zoom camera module, clean front display, and included white charging adapter and cable.",
    notes: "Front and back photos included — click to switch views."
  },
  {
    id: "treadle-sewing-machine",
    title: "Vintage Manual Treadle Sewing Machine & Table",
    category: "Other",
    condition: "Available",
    images: ["images/treadle-sewing-machine.jpg"],
    description:
      "Classic black-and-gold manual straight-stitch sewing machine mounted on a wooden table with cast-iron foot treadle stand.",
    notes: "Ideal for tailoring without needing electricity."
  }
];

const CATEGORIES = [
  "All Items",
  "Kitchen & Cooling",
  "Laundry & Home",
  "Furniture & Beds",
  "Electronics",
  "Other"
];

let activeCategory = "All Items";
let searchQuery = "";
let currentModalItem = null;
let currentModalImageIdx = 0;

const filterContainer = document.getElementById("categoryFilters");
const gridContainer = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const itemCountEl = document.getElementById("itemCount");
const resultsCountEl = document.getElementById("resultsCount");

const modalBackdrop = document.getElementById("itemModal");
const modalCloseBtn = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalThumbs = document.getElementById("modalThumbs");
const modalCategory = document.getElementById("modalCategory");
const modalCondition = document.getElementById("modalCondition");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalNotes = document.getElementById("modalNotes");
const modalCopyBtn = document.getElementById("modalCopyBtn");
const copyToast = document.getElementById("copyToast");

function renderFilters() {
  filterContainer.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `pill ${cat === activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderFilters();
      renderGrid();
    });
    filterContainer.appendChild(btn);
  });
}

function getFilteredItems() {
  return INVENTORY.filter((item) => {
    const matchesCat = activeCategory === "All Items" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });
}

function renderGrid() {
  const items = getFilteredItems();
  itemCountEl.textContent = INVENTORY.length;
  resultsCountEl.textContent = `Showing ${items.length} of ${INVENTORY.length} items`;

  if (items.length === 0) {
    gridContainer.innerHTML = `
      <div class="empty-state">
        <p><strong>No matching items found.</strong></p>
        <p style="margin-top:6px;">Try clearing your search or selecting another category.</p>
      </div>
    `;
    return;
  }

  gridContainer.innerHTML = items
    .map(
      (item) => `
      <article class="card">
        <div class="card-media" data-open="${item.id}">
          <img src="${item.images[0]}" alt="${item.title}" loading="lazy" />
          <div class="badge-row">
            <span class="badge badge-category">${item.category}</span>
            <span class="badge badge-status">${item.condition}</span>
          </div>
          ${
            item.images.length > 1
              ? `<span class="photo-count-badge">${item.images.length} photos</span>`
              : ""
          }
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.title}</h3>
          <p class="card-desc">${item.description}</p>
          <div class="card-footer">
            <span class="price-label">Ask for price</span>
            <button class="btn btn-primary btn-sm" data-open="${item.id}">
              View &amp; Inquire
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  gridContainer.querySelectorAll("[data-open]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.getAttribute("data-open");
      openModal(id);
    });
  });
}

function openModal(itemId) {
  const item = INVENTORY.find((i) => i.id === itemId);
  if (!item) return;
  currentModalItem = item;
  currentModalImageIdx = 0;

  modalCategory.textContent = item.category;
  modalCondition.textContent = item.condition;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.description;
  modalNotes.textContent = item.notes;
  copyToast.textContent = "";

  updateModalImage();
  modalBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function updateModalImage() {
  if (!currentModalItem) return;
  modalImg.src = currentModalItem.images[currentModalImageIdx];
  modalImg.alt = currentModalItem.title;

  if (currentModalItem.images.length > 1) {
    modalThumbs.style.display = "flex";
    modalThumbs.innerHTML = currentModalItem.images
      .map(
        (src, idx) => `
        <img
          src="${src}"
          alt="View ${idx + 1}"
          class="modal-thumb ${idx === currentModalImageIdx ? "active" : ""}"
          data-idx="${idx}"
        />
      `
      )
      .join("");
    modalThumbs.querySelectorAll(".modal-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        currentModalImageIdx = Number(thumb.getAttribute("data-idx"));
        updateModalImage();
      });
    });
  } else {
    modalThumbs.style.display = "none";
    modalThumbs.innerHTML = "";
  }
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

modalCloseBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

modalCopyBtn.addEventListener("click", () => {
  if (!currentModalItem) return;
  const text = `Hello PeaceTech Declutter Home, I am interested in the "${currentModalItem.title}". Please share the price and pickup location.`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      copyToast.textContent = "Inquiry message copied! Paste it in WhatsApp or DM.";
    });
  } else {
    copyToast.textContent = "Item: " + currentModalItem.title;
  }
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderGrid();
});

renderFilters();
renderGrid();
