const sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const logoutBtn = document.getElementById("logoutBtn");
const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginMsg = document.getElementById("loginMsg");

const statTotal = document.getElementById("statTotal");
const statAvailable = document.getElementById("statAvailable");
const statSold = document.getElementById("statSold");
const statPriced = document.getElementById("statPriced");

const formHeading = document.getElementById("formHeading");
const itemForm = document.getElementById("itemForm");
const itemIdInput = document.getElementById("itemId");
const itemTitleInput = document.getElementById("itemTitle");
const itemCategoryInput = document.getElementById("itemCategory");
const itemConditionInput = document.getElementById("itemCondition");
const itemPriceInput = document.getElementById("itemPrice");
const itemImageFileInput = document.getElementById("itemImageFile");
const resizeInfo = document.getElementById("resizeInfo");
const itemImagesInput = document.getElementById("itemImages");
const itemDescriptionInput = document.getElementById("itemDescription");
const itemNotesInput = document.getElementById("itemNotes");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const formMsg = document.getElementById("formMsg");
const adminTableBody = document.getElementById("adminTableBody");

let items = [];

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "item-" + Date.now();
}

function showDashboard(isAuthed) {
  loginView.style.display = isAuthed ? "none" : "block";
  dashboardView.style.display = isAuthed ? "block" : "none";
  logoutBtn.style.display = isAuthed ? "inline-flex" : "none";
  if (isAuthed) loadItems();
}

async function loadItems() {
  const { data, error } = await sb
    .from("declutter_items")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    formMsg.className = "status-msg err";
    formMsg.textContent = "Failed to load items: " + error.message;
    return;
  }
  items = data || [];
  renderTable();
}

function renderTable() {
  statTotal.textContent = items.length;
  statAvailable.textContent = items.filter((i) => i.condition !== "Sold").length;
  statSold.textContent = items.filter((i) => i.condition === "Sold").length;
  statPriced.textContent = items.filter((i) => i.price && i.price.trim()).length;

  adminTableBody.innerHTML = items
    .map((item) => {
      const thumb = (item.images && item.images[0]) || "";
      const isSold = item.condition === "Sold";
      return `
      <tr>
        <td><img src="${thumb}" alt="" class="thumb-sm" /></td>
        <td>
          <strong>${item.title}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${item.category}</div>
        </td>
        <td>
          <span class="badge ${isSold ? "badge-sold" : "badge-status"}">${item.condition}</span>
        </td>
        <td>${item.price ? item.price : "<span style='color:var(--text-muted);'>Ask</span>"}</td>
        <td>
          <div class="row-actions">
            <button type="button" class="btn btn-outline btn-sm" data-toggle="${item.id}">
              ${isSold ? "Mark Available" : "Mark Sold"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-edit="${item.id}">Edit</button>
            <button type="button" class="btn btn-outline btn-sm" style="color:var(--danger);" data-delete="${item.id}">Delete</button>
          </div>
        </td>
      </tr>
    `;
    })
    .join("");

  adminTableBody.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const item = items.find((i) => i.id === btn.getAttribute("data-toggle"));
      if (!item) return;
      const next = item.condition === "Sold" ? "Available" : "Sold";
      const { error } = await sb
        .from("declutter_items")
        .update({ condition: next, updated_at: new Date().toISOString() })
        .eq("id", item.id);
      if (error) {
        formMsg.className = "status-msg err";
        formMsg.textContent = error.message;
      } else {
        loadItems();
      }
    });
  });

  adminTableBody.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = items.find((i) => i.id === btn.getAttribute("data-edit"));
      if (!item) return;
      formHeading.textContent = "Edit Item";
      itemIdInput.value = item.id;
      itemTitleInput.value = item.title;
      itemCategoryInput.value = item.category;
      itemConditionInput.value = item.condition;
      itemPriceInput.value = item.price || "";
      itemImagesInput.value = (item.images || []).join(", ");
      itemDescriptionInput.value = item.description || "";
      itemNotesInput.value = item.notes || "";
      cancelEditBtn.style.display = "inline-flex";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  adminTableBody.querySelectorAll("[data-delete]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-delete");
      if (!confirm("Delete this item from the live catalog?")) return;
      const { error } = await sb.from("declutter_items").delete().eq("id", id);
      if (error) {
        formMsg.className = "status-msg err";
        formMsg.textContent = error.message;
      } else {
        loadItems();
      }
    });
  });
}

function resizeImageToDataUrl(file, maxSize = 1200, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve({ dataUrl, width, height });
      };
      img.onerror = () => reject(new Error("Could not read image"));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error("Failed to load file"));
    reader.readAsDataURL(file);
  });
}

if (itemImageFileInput) {
  itemImageFileInput.addEventListener("change", async () => {
    const file = itemImageFileInput.files && itemImageFileInput.files[0];
    if (!file) return;
    resizeInfo.textContent = "Resizing & compressing...";
    try {
      const origKB = Math.round(file.size / 1024);
      const { dataUrl, width, height } = await resizeImageToDataUrl(file, 1200, 0.8);
      const newKB = Math.round((dataUrl.length * 0.75) / 1024);
      itemImagesInput.value = itemImagesInput.value.trim()
        ? `${itemImagesInput.value.trim()}, ${dataUrl}`
        : dataUrl;
      resizeInfo.textContent = `Resized to ${width}×${height} (${origKB} KB → ~${newKB} KB)`;
    } catch (err) {
      resizeInfo.textContent = "Error: " + err.message;
    }
  });
}

function resetForm() {
  formHeading.textContent = "Add New Item";
  itemForm.reset();
  itemIdInput.value = "";
  if (resizeInfo) resizeInfo.textContent = "";
  cancelEditBtn.style.display = "none";
}

cancelEditBtn.addEventListener("click", resetForm);

itemForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formMsg.textContent = "";

  const id = itemIdInput.value || `${slugify(itemTitleInput.value)}-${Date.now().toString().slice(-4)}`;
  const images = itemImagesInput.value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const payload = {
    id,
    title: itemTitleInput.value.trim(),
    category: itemCategoryInput.value,
    condition: itemConditionInput.value,
    price: itemPriceInput.value.trim() || null,
    images,
    description: itemDescriptionInput.value.trim(),
    notes: itemNotesInput.value.trim(),
    updated_at: new Date().toISOString()
  };

  let error;
  if (itemIdInput.value) {
    ({ error } = await sb.from("declutter_items").update(payload).eq("id", id));
  } else {
    ({ error } = await sb.from("declutter_items").insert(payload));
  }

  if (error) {
    formMsg.className = "status-msg err";
    formMsg.textContent = "Error: " + error.message;
    return;
  }

  formMsg.className = "status-msg ok";
  formMsg.textContent = itemIdInput.value ? "Item updated live!" : "New item added live!";
  resetForm();
  loadItems();
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  loginMsg.textContent = "";
  const { error } = await sb.auth.signInWithPassword({
    email: loginEmail.value.trim(),
    password: loginPassword.value
  });
  if (error) {
    loginMsg.textContent = error.message;
  } else {
    showDashboard(true);
  }
});

logoutBtn.addEventListener("click", async () => {
  await sb.auth.signOut();
  showDashboard(false);
});

(async () => {
  const { data } = await sb.auth.getSession();
  showDashboard(Boolean(data && data.session));
})();
