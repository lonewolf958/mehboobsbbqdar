/* =========================================================================
   MEHBOOB'S BARBECUE — ORDER ONLINE
   All menu content lives in MENU_DATA below (same as script1.js).
   Online orders are take away / delivery, so any item with
   [Dine In, Take Away] prices is charged at the Take Away price.
   Prices are in Tanzanian Shillings (TSh) as printed on the menu.

   Optional settings for an item:
     choice: { label, options }  customer must pick one before adding to cart
     days:   [1, 4]              only orderable on these days
                                 (0 = Sunday, 1 = Monday ... 6 = Saturday)
   ========================================================================= */

const MENU_DATA = [

  /* -----------------------------------------------------------------------
     CHICKEN
     ----------------------------------------------------------------------- */
  {
    id: "chicken",
    name: "Chicken",
    items: [
      { name: "Creamy Boneless", price: 13000,
        desc: "Juicy boneless chicken grilled and coated in a rich, creamy & cheesy sauce." },
      { name: "Chicken Seekh Kebab (4 pcs)", price: 14000,
        desc: "Minced chicken blended with aromatic spices, grilled to perfection." },
      { name: "Chicken Sekela", price: 10000,
        desc: "Classic ½ BBQ chicken marinated in herbs and spices.",
        choice: { label: "Choose your flavour", options: ["Plain", "Lemon", "Sweet & Sour", "Cocktail"] } },
      { name: "Chicken Gajjar 🔥", price: 10000,
        desc: "½ BBQ chicken marinated with local spices, brushed with extra spicy gajjar sauce." },
      { name: "Peri Peri Chicken", price: 10000,
        desc: "½ BBQ chicken with a classic touch of peri peri." },
      { name: "Poussin Chicken (Half)", price: 15000,
        desc: "Fried chicken smothered in a flavourful, buttery, spiced poussin sauce (best enjoyed hot)." },
      { name: "Poussin Chicken (Full)", price: 25000,
        desc: "Fried chicken smothered in a flavourful, buttery, spiced poussin sauce (best enjoyed hot)." }
    ]
  },

  /* -----------------------------------------------------------------------
     MUTTON
     ----------------------------------------------------------------------- */
  {
    id: "mutton",
    name: "Mutton",
    items: [
      { name: "Mutton Mishkaki (5 sticks)", price: 14000,
        desc: "Succulent mutton cubes marinated in spices and charcoal-grilled for rich flavour." },
      { name: "Mutton Seekh Kebab (4 pcs)", price: 14000,
        desc: "Minced mutton blended with aromatic spices, grilled to perfection." }
    ]
  },

  /* -----------------------------------------------------------------------
     BEEF
     ----------------------------------------------------------------------- */
  {
    id: "beef",
    name: "Beef",
    items: [
      { name: "Beef Mishkaki (5 sticks)", price: 10000,
        desc: "Juicy beef cubes marinated in spices and charcoal-grilled for rich flavour." },
      { name: "Beef Seekh Kebab (4 pcs)", price: 12000,
        desc: "Minced beef blended with aromatic spices, grilled to perfection." },
      { name: "Beef Sururu (20 sticks)", price: 10000,
        desc: "Juicy tiny beef cubes, spiced and charcoal-grilled to smoky perfection." },
      { name: "Beef Nundu", price: 12000,
        desc: "Rich, fatty beef from the hump, lightly spiced and charcoal-grilled (eaten hot for best taste)." }
    ]
  },

  /* -----------------------------------------------------------------------
     SIDES
     ----------------------------------------------------------------------- */
  {
    id: "sides",
    name: "Sides",
    items: [
      { name: "Ajam", price: 2000,
        desc: "A flat bread somewhere between a chapati and a naan." },
      { name: "Garlic Ajam", price: 2000,
        desc: "A flat bread brushed with garlic butter." },
      { name: "Plain Chips", price: 3000,
        desc: "The classic." },
      { name: "Masala Chips", price: 7000,
        desc: "Classic chips tossed with aromatic spices." },
      { name: "Garlic Chips", price: 7000,
        desc: "Classic chips seasoned with garlic chunks." },
      { name: "Poussin Chips", price: 7000,
        desc: "Classic chips coated in flavourful, buttery poussin sauce." },
      { name: "Cheesy (Chizii) Chips", price: 8000,
        desc: "Classic chips topped with melted cheese, served hot." },
      { name: "Chilli Pilli Chips", price: 5000,
        desc: "Classic with a touch of chilli to turn up the heat." },
       { name: "Chips Mayai", price: 5000,
        desc: "Classic chips cooked into a fluffy egg omelette." }
    ]
  },

  /* -----------------------------------------------------------------------
     SPECIALS — C-NIA & SELFIKA
     ----------------------------------------------------------------------- */
  {
    id: "specials",
    name: "Specials",
    note: "C-Nia — inspired by Muna.",
    onlineNote: "Online orders are charged at take-away prices.",
    items: [
      { name: "C-Nia — Perfect Size for a Couple", prices: [40000, 42000],
        desc: "Mixed platter of the top items from the grill." },
      { name: "C-Nia — Group of 4 to 5", prices: [60000, 62000],
        desc: "Mixed platter of the top items from the grill." },
      { name: "C-Nia — Group of 6 to 9", prices: [90000, 92000],
        desc: "Mixed platter of the top items from the grill." },
      { name: "C-Nia — Bonge la Sinia (Large Platter)", prices: [165000, 168000],
        desc: "Mixed platter of the top items from the grill." },
      { name: "Selfika", prices: [15000, 16000],
        desc: "C-Nia platter for singles: 2 sticks beef mishkaki, 2 sticks nundu, 1 stick chicken boneless mishkaki, 1 pc kebab, 1 chips." },
      { name: "Chugga Beef Selfika", prices: [25000, 25000],
        desc: "Juicy beef steak cut into strips, served with the fries of your choice.",
        days: [1, 4],
        choice: { label: "Choose your fries", options: ["Plain Chips", "Masala Chips", "Garlic Chips", "Poussin Chips", "Chilli Pilli Chips"] } }
    ]
  },

  /* -----------------------------------------------------------------------
     BIRYANI
     ----------------------------------------------------------------------- */
  {
    id: "biryani",
    name: "Biryani",
    note: "Available every Sunday.",
    onlineNote: "Online orders are charged at take-away prices.",
    items: [
      { name: "Beef Biryani",    prices: [10000, 11000] },
      { name: "Mutton Biryani",  prices: [12000, 13000] },
      { name: "Chicken Biryani", prices: [13000, 14000] }
    ]
  },

  /* -----------------------------------------------------------------------
     DRINKS
     ----------------------------------------------------------------------- */
  {
    id: "drinks",
    name: "Drinks",
    items: [
      { name: "Bungo / Guava Juice (Seasonal)", price: 6000 },
      { name: "Lemon Juice", price: 6000 },
      { name: "Passion / Mango Juice", price: 6000 },
      { name: "Tropical Juice", price: 6000 },
      { name: "Soda (Bottled)", price: 1500 },
      { name: "Soda (Can)", price: 3000 },
      { name: "Switch / Redbull", price: 6000 },
      { name: "Vimto", price: 3000 },
      { name: "Water (500ml)", price: 1000 },
      { name: "Water (1.5L)", price: 2000 }
    ]
  },

  /* -----------------------------------------------------------------------
     ICE CREAM
     ----------------------------------------------------------------------- */
  {
    id: "ice-cream",
    name: "Ice Cream",
    items: [
      { name: "Kulfi", price: 5000 },
      { name: "Red Devil", price: 3500 },
      { name: "Chocstick", price: 4000 },
      { name: "Chocice", price: 6000 },
      { name: "Toff & Choc", price: 4000 },
      { name: "Swiss Roll", price: 25000 }
    ]
  }
];

/* =========================================================================
   CART CONFIGURATION
   ========================================================================= */

const WHATSAPP_NUMBER = "255767157157";
const RESTAURANT_NAME = "Mehboob's Barbecue";
const CART_STORAGE_KEY = "mehboobsBbqCart";

/*
   Mehboob's menu has no fixed delivery-area price list.
   Take away charges start at TSh 1,000 and vary with the size of the
   order, and delivery charges are confirmed by the restaurant on WhatsApp.
*/
const TAKEAWAY_CHARGE_FROM = 1000;

const ORDER_TYPE_LABELS = {
  delivery: "Delivery",
  pickup: "Pickup",
};

let cart = [];
let orderType = null; // "delivery" | "pickup" | null

/* ---------- Helpers ---------- */

function formatPrice(n) {
  return "TSh " + Number(n).toLocaleString("en-US") + "/=";
}

function el(tag, className, html) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

/* Online orders are take away / delivery, so items with
   [Dine In, Take Away] prices use the Take Away price. */
function onlinePrice(item) {
  return item.prices ? item.prices[1] : item.price;
}

/* ---------- Items sold only on certain days ---------- */

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* Today's day in Dar es Salaam (UTC+3), whatever the phone's time zone. */
function todayInDar() {
  return new Date(Date.now() + 3 * 60 * 60 * 1000).getUTCDay();
}

function isAvailableToday(item) {
  return !item.days || item.days.includes(todayInDar());
}

function daysText(item) {
  return "Available " + item.days.map((d) => DAY_NAMES[d]).join(" & ") + " only";
}

/* Why a cart item can't be ordered right now ("" = it can). Catches items
   saved in the cart on an earlier day, or saved without a choice. */
function cartItemProblem(cartItem) {
  for (const cat of MENU_DATA) {
    for (const item of cat.items) {
      const base = buildCartKey(cat.id, item.name);
      if (cartItem.key !== base && !cartItem.key.startsWith(base + "::")) continue;
      if (!isAvailableToday(item)) {
        return daysText(item) + ". Please remove it to continue.";
      }
      if (item.choice && cartItem.key === base) {
        return "Please remove this and add it again with your choice.";
      }
      return "";
    }
  }
  return "";
}

/* =========================================================================
   RENDER CATEGORY NAVIGATION
   ========================================================================= */

function renderNav() {
  const nav = document.getElementById("category-nav");
  if (!nav) return;

  MENU_DATA.forEach((cat) => {
    const btn = el("button", "nav-pill");
    btn.type = "button";
    btn.textContent = cat.name;
    btn.dataset.target = cat.id;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");

    btn.addEventListener("click", () => {
      const target = document.getElementById(cat.id);
      if (!target) return;
      const categoryNav = document.querySelector(".category-nav");
      const headerOffset = (categoryNav ? categoryNav.offsetHeight : 0) + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    });

    nav.appendChild(btn);
  });
}

/* =========================================================================
   RENDER MENU SECTIONS
   ========================================================================= */

function renderMenu() {
  const main = document.getElementById("menu-content");
  if (!main) return;

  MENU_DATA.forEach((cat) => {
    const section = el("section", "category-section");
    section.id = cat.id;
    section.setAttribute("aria-labelledby", cat.id + "-heading");

    const heading = el("h2", "category-heading");
    heading.id = cat.id + "-heading";
    heading.textContent = cat.name;
    section.appendChild(heading);

    const notes = [cat.note, cat.onlineNote].filter(Boolean).join(" ");
    if (notes) {
      section.appendChild(el("p", "category-note", notes));
    }

    const list = el("div", "item-list");

    cat.items.forEach((item) => {
      const price = onlinePrice(item);

      const row = el("article", "menu-item");
      const top = el("div", "menu-item-top");

      const info = el("div", "menu-item-info");
      info.appendChild(el("h3", "menu-item-name", item.name));
      if (item.desc) {
        info.appendChild(el("p", "menu-item-desc", item.desc));
      }
      top.appendChild(info);

      top.appendChild(el("div", "menu-item-price", formatPrice(price)));

      const actions = el("div", "menu-item-actions");
      actions.appendChild(buildAddToCartButton(cat, item, price));

      row.appendChild(top);
      if (item.days) row.appendChild(el("p", "menu-item-days", daysText(item)));
      if (item.choice) row.appendChild(buildChoice(cat, item));
      row.appendChild(actions);
      list.appendChild(row);
    });

    section.appendChild(list);
    main.appendChild(section);
  });
}

/* =========================================================================
   BUILD ADD TO CART BUTTONS
   ========================================================================= */

function buildCartKey(catId, itemName) {
  return catId + "::" + itemName;
}

/* Flavour / fries picker shown above the Add to Cart button */
function buildChoice(cat, item) {
  const box = el("fieldset", "item-choice");
  box.disabled = !isAvailableToday(item);
  box.appendChild(el("legend", "item-choice-label", item.choice.label));

  const options = el("div", "item-choice-options");
  item.choice.options.forEach((option) => {
    const label = el("label", "item-choice-option");
    const input = el("input");
    input.type = "radio";
    input.name = buildCartKey(cat.id, item.name);
    input.value = option;
    const text = el("span");
    text.textContent = option;
    label.appendChild(input);
    label.appendChild(text);
    options.appendChild(label);
  });
  box.appendChild(options);

  const error = el("p", "item-choice-error");
  error.setAttribute("role", "alert");
  box.appendChild(error);
  box.addEventListener("change", () => { error.textContent = ""; });
  return box;
}

function buildAddToCartButton(cat, item, price) {
  const btn = el("button", "add-cart-btn");
  btn.type = "button";
  btn.dataset.key = buildCartKey(cat.id, item.name);
  btn.dataset.name = item.name;
  btn.dataset.price = price;
  btn.textContent = "+ Add to Cart";
  btn.setAttribute("aria-label", "Add " + item.name + " to cart");
  if (item.days) btn.dataset.days = item.days.join(",");
  if (!isAvailableToday(item)) {
    btn.disabled = true;
    btn.textContent = "Not available today";
    btn.setAttribute("aria-label", item.name + " is not available today");
  }
  return btn;
}

/* =========================================================================
   CART LOGIC
   ========================================================================= */

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i) =>
        i &&
        typeof i.key === "string" &&
        typeof i.name === "string" &&
        typeof i.price === "number" &&
        typeof i.qty === "number" &&
        i.qty > 0
    );
  } catch (err) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    // Cart still works for the current page session.
  }
}

function addToCart(key, name, price) {
  const existing = cart.find((i) => i.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ key, name, price, qty: 1 });
  }
  saveCart();
  updateCart();
}

function increaseQuantity(key) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += 1;
  saveCart();
  updateCart();
}

function decreaseQuantity(key) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty -= 1;
  if (item.qty <= 0) {
    removeFromCart(key);
    return;
  }
  saveCart();
  updateCart();
}

function removeFromCart(key) {
  cart = cart.filter((i) => i.key !== key);
  saveCart();
  updateCart();
}

function resetCart() {
  cart = [];
  saveCart();
  updateCart();
}

function clearCart() {
  if (cart.length === 0) return;
  if (!window.confirm("Are you sure you want to clear your cart?")) return;
  resetCart();
}

/* =========================================================================
   TOTALS
   ========================================================================= */

function calculateCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function calculateCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

/* =========================================================================
   EXTRA FIELDS: DELIVERY AREA + ADDITIONAL NOTES
   ========================================================================= */

function createExtraFields() {
  const fieldsWrap = document.getElementById("cart-customer-fields");
  const addressInput = document.getElementById("customer-address");
  const contactInput = document.getElementById("customer-contact");

  if (!fieldsWrap || !addressInput) return;
  if (document.getElementById("delivery-area-wrap")) return;

  /* ---------- Delivery area (free text) ---------- */

  const areaWrap = document.createElement("div");
  areaWrap.id = "delivery-area-wrap";
  areaWrap.className = "cart-delivery-area-wrap";

  const areaLabel = document.createElement("label");
  areaLabel.htmlFor = "customer-area";
  areaLabel.className = "cart-input-label";
  areaLabel.textContent = "Delivery area *";

  const areaInput = document.createElement("input");
  areaInput.type = "text";
  areaInput.id = "customer-area";
  areaInput.className = "cart-input";
  areaInput.placeholder = "Your area, e.g. Masaki *";
  areaInput.setAttribute("aria-label", "Delivery area (required)");

  areaWrap.appendChild(areaLabel);
  areaWrap.appendChild(areaInput);
  fieldsWrap.insertBefore(areaWrap, addressInput);

  /* ---------- Additional notes (Delivery and Pickup) ---------- */

  const notesWrap = document.createElement("div");
  notesWrap.id = "customer-notes-wrap";
  notesWrap.className = "cart-notes-wrap";

  const notesLabel = document.createElement("label");
  notesLabel.htmlFor = "customer-notes";
  notesLabel.className = "cart-input-label";
  notesLabel.textContent = "Additional notes / special instructions";

  const notesInput = document.createElement("textarea");
  notesInput.id = "customer-notes";
  notesInput.className = "cart-input cart-textarea";
  notesInput.placeholder = "e.g. Less spicy, pickup time...";
  notesInput.setAttribute("aria-label", "Additional notes or special instructions");
  notesInput.rows = 3;

  notesWrap.appendChild(notesLabel);
  notesWrap.appendChild(notesInput);

  if (contactInput) {
    contactInput.insertAdjacentElement("afterend", notesWrap);
  } else {
    fieldsWrap.appendChild(notesWrap);
  }
}

/* =========================================================================
   ORDER TYPE — DELIVERY / PICKUP
   ========================================================================= */

function setOrderType(type) {
  if (type !== "delivery" && type !== "pickup") return;

  orderType = type;

  if (type === "pickup") {
    const areaInput = document.getElementById("customer-area");
    if (areaInput) areaInput.value = "";
  }

  document.querySelectorAll(".order-type-btn").forEach((btn) => {
    const isActive = btn.dataset.type === type;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive ? "true" : "false");
  });

  updateFieldVisibility();
  updateCart();
}

/* =========================================================================
   CUSTOMER FIELD VISIBILITY
   ========================================================================= */

function updateFieldVisibility() {
  const chosen = Boolean(orderType);
  const isDelivery = orderType === "delivery";

  const show = (id, visible) => {
    const node = document.getElementById(id);
    if (node) node.hidden = !visible;
  };

  show("cart-customer-fields", chosen);
  show("customer-name", chosen);
  show("customer-contact", chosen);
  show("customer-notes-wrap", chosen);
  show("delivery-area-wrap", isDelivery);
  show("customer-address", isDelivery);

  const hint = document.getElementById("order-type-hint");
  if (hint) hint.classList.toggle("is-hidden", chosen);
}

/* =========================================================================
   REQUIRED-FIELD VALIDATION
   ========================================================================= */

function fieldValue(id) {
  const node = document.getElementById(id);
  return node ? node.value.trim() : "";
}

function isOrderFormValid() {
  if (cart.length === 0) return false;
  if (cart.some((i) => cartItemProblem(i))) return false;
  if (orderType !== "delivery" && orderType !== "pickup") return false;

  if (!fieldValue("customer-name") || !fieldValue("customer-contact")) {
    return false;
  }

  if (orderType === "delivery") {
    if (!fieldValue("customer-area") || !fieldValue("customer-address")) {
      return false;
    }
  }

  return true;
}

/* =========================================================================
   RENDERING
   ========================================================================= */

function updateCart() {
  renderCartItems();
  updateCartCountBadge();
  updateCartTotalDisplay();
  updateWhatsAppButtonState();
}

function updateCartCountBadge() {
  const count = calculateCartCount();
  const countEl = document.getElementById("cart-count");
  const toggleBtn = document.getElementById("cart-toggle-btn");

  if (countEl) countEl.textContent = String(count);
  if (toggleBtn) {
    toggleBtn.setAttribute(
      "aria-label",
      "Open cart, " + count + (count === 1 ? " item" : " items")
    );
  }
}

function chargeLabel() {
  return orderType === "delivery" ? "Delivery Charge" : "Take Away Charge";
}

function updateCartTotalDisplay() {
  const foodTotal = calculateCartTotal();
  const totalEl = document.getElementById("cart-total-value");
  if (!totalEl) return;

  const totalRow = totalEl.closest(".cart-total-row");
  if (!totalRow) {
    totalEl.textContent = formatPrice(foodTotal);
    return;
  }

  /* Replace the simple total with a breakdown, once. */
  if (!document.getElementById("cart-food-total-value")) {
    totalRow.innerHTML = `
      <div class="cart-total-breakdown">
        <div class="cart-total-line">
          <span>Food Total</span>
          <span id="cart-food-total-value">TSh 0/=</span>
        </div>
        <div class="cart-total-line">
          <span id="cart-charge-label">Take Away Charge</span>
          <span id="cart-charge-value">To be confirmed</span>
        </div>
        <div class="cart-total-line cart-grand-total">
          <span>Total</span>
          <span id="cart-total-value">TSh 0/=</span>
        </div>
      </div>
    `;
  }

  const foodTotalEl = document.getElementById("cart-food-total-value");
  const chargeLabelEl = document.getElementById("cart-charge-label");
  const chargeValueEl = document.getElementById("cart-charge-value");
  const grandTotalEl = document.getElementById("cart-total-value");

  if (foodTotalEl) foodTotalEl.textContent = formatPrice(foodTotal);
  if (chargeLabelEl) chargeLabelEl.textContent = chargeLabel();
  if (chargeValueEl) {
    chargeValueEl.textContent =
      orderType === "delivery"
        ? "To be confirmed"
        : "From " + formatPrice(TAKEAWAY_CHARGE_FROM);
  }
  if (grandTotalEl) grandTotalEl.textContent = formatPrice(foodTotal) + " + charges";
}

function updateWhatsAppButtonState() {
  const btn = document.getElementById("whatsapp-order-btn");
  if (btn) btn.disabled = !isOrderFormValid();
}

function renderCartItems() {
  const itemsWrap = document.getElementById("cart-items");
  const emptyWrap = document.getElementById("cart-empty");
  const footerWrap = document.getElementById("cart-footer");

  if (!itemsWrap || !emptyWrap || !footerWrap) return;

  itemsWrap.innerHTML = "";

  if (cart.length === 0) {
    itemsWrap.hidden = true;
    footerWrap.hidden = true;
    emptyWrap.hidden = false;
    return;
  }

  itemsWrap.hidden = false;
  footerWrap.hidden = false;
  emptyWrap.hidden = true;

  cart.forEach((item) => {
    const row = el("div", "cart-item");

    const info = el("div", "cart-item-info");
    const nameEl = el("p", "cart-item-name");
    nameEl.textContent = item.name;
    info.appendChild(nameEl);
    info.appendChild(el("p", "cart-item-unit-price", formatPrice(item.price) + " each"));
    const problem = cartItemProblem(item);
    if (problem) info.appendChild(el("p", "cart-item-warning", problem));
    row.appendChild(info);

    const controls = el("div", "cart-item-controls");
    const qtyWrap = el("div", "cart-qty");

    const minusBtn = el("button", "cart-qty-btn", "−");
    minusBtn.type = "button";
    minusBtn.setAttribute("aria-label", "Decrease quantity of " + item.name);
    minusBtn.dataset.action = "decrease";
    minusBtn.dataset.key = item.key;

    const qtyValue = el("span", "cart-qty-value", String(item.qty));
    qtyValue.setAttribute("aria-live", "polite");

    const plusBtn = el("button", "cart-qty-btn", "+");
    plusBtn.type = "button";
    plusBtn.setAttribute("aria-label", "Increase quantity of " + item.name);
    plusBtn.dataset.action = "increase";
    plusBtn.dataset.key = item.key;

    qtyWrap.appendChild(minusBtn);
    qtyWrap.appendChild(qtyValue);
    qtyWrap.appendChild(plusBtn);
    controls.appendChild(qtyWrap);

    controls.appendChild(el("p", "cart-item-subtotal", formatPrice(item.price * item.qty)));

    const removeBtn = el("button", "cart-remove-btn", "Remove");
    removeBtn.type = "button";
    removeBtn.setAttribute("aria-label", "Remove " + item.name + " from cart");
    removeBtn.dataset.action = "remove";
    removeBtn.dataset.key = item.key;
    controls.appendChild(removeBtn);

    row.appendChild(controls);
    itemsWrap.appendChild(row);
  });
}

/* =========================================================================
   DRAWER OPEN / CLOSE
   ========================================================================= */

function openCart() {
  const overlay = document.getElementById("cart-overlay");
  const drawer = document.getElementById("cart-drawer");
  if (!overlay || !drawer) return;

  overlay.hidden = false;
  drawer.hidden = false;
  document.body.classList.add("cart-open");

  requestAnimationFrame(() => {
    overlay.classList.add("visible");
    drawer.classList.add("open");
  });
}

function closeCart() {
  const overlay = document.getElementById("cart-overlay");
  const drawer = document.getElementById("cart-drawer");
  if (!overlay || !drawer) return;

  overlay.classList.remove("visible");
  drawer.classList.remove("open");
  document.body.classList.remove("cart-open");

  setTimeout(() => {
    overlay.hidden = true;
    drawer.hidden = true;
  }, 250);
}

/* =========================================================================
   RESET ORDER FORM
   ========================================================================= */

function resetOrderForm() {
  orderType = null;

  document.querySelectorAll(".order-type-btn").forEach((btn) => {
    btn.classList.remove("active");
    btn.setAttribute("aria-checked", "false");
  });

  ["customer-name", "customer-contact", "customer-area", "customer-address", "customer-notes"]
    .forEach((id) => {
      const input = document.getElementById(id);
      if (input) input.value = "";
    });

  updateFieldVisibility();
  updateCartTotalDisplay();
  updateWhatsAppButtonState();
}

/* =========================================================================
   WHATSAPP ORDER
   ========================================================================= */

function sendOrderToWhatsApp() {
  if (!isOrderFormValid()) {
    updateCart();
    return;
  }

  const foodTotal = calculateCartTotal();
  const notes = fieldValue("customer-notes");
  const lines = [];

  lines.push("Hello " + RESTAURANT_NAME + ",");
  lines.push("");
  lines.push("I would like to place an order:");
  lines.push("");

  cart.forEach((item) => {
    lines.push(item.qty + " × " + item.name + " — " + formatPrice(item.price * item.qty));
  });

  lines.push("");

  if (notes) {
    lines.push("Additional Notes: " + notes);
    lines.push("");
  }

  lines.push("Order type: " + (ORDER_TYPE_LABELS[orderType] || orderType));
  lines.push("Name: " + fieldValue("customer-name"));
  lines.push("Contact: " + fieldValue("customer-contact"));

  if (orderType === "delivery") {
    lines.push("Delivery Area: " + fieldValue("customer-area"));
    lines.push("Delivery address: " + fieldValue("customer-address"));
  }

  lines.push("");
  lines.push("Food Total: " + formatPrice(foodTotal));
  if (orderType === "delivery") lines.push("Delivery Charge: To be confirmed");
  lines.push("");
  /* The * signs make the text bold in WhatsApp */
  lines.push("⚠️ *NOTE: EXTRA TAKE AWAY CHARGE*");
  lines.push("*Usually TSh 1,000 or 2,000, depending on the size of the order. The final price may differ.*");
  lines.push("");
  lines.push(
    "*Total: " + formatPrice(foodTotal) +
      (orderType === "delivery" ? " + take away and delivery charge to be confirmed" : "") + "*"
  );
  lines.push("");
  lines.push("Please confirm my order. Thank you.");

  const url =
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));

  window.open(url, "_blank", "noopener");

  resetCart();
  resetOrderForm();
  closeCart();
}

/* =========================================================================
   CART UI EVENTS
   ========================================================================= */

function setupCartUI() {
  const menuMain = document.getElementById("menu-content");
  const cartFooter = document.getElementById("cart-footer");
  const cartItemsWrap = document.getElementById("cart-items");
  const orderTypeOptions = document.getElementById("order-type-options");

  createExtraFields();

  /* ---------- Add-to-cart clicks ---------- */

  if (menuMain) {
    menuMain.addEventListener("click", (e) => {
      const btn = e.target.closest(".add-cart-btn");
      if (!btn) return;

      /* The page may have been left open since an earlier day. */
      if (btn.dataset.days && !btn.dataset.days.split(",").map(Number).includes(todayInDar())) {
        btn.disabled = true;
        btn.textContent = "Not available today";
        return;
      }

      let key = btn.dataset.key;
      let name = btn.dataset.name;

      const choiceBox = btn.closest(".menu-item").querySelector(".item-choice");
      if (choiceBox) {
        const picked = choiceBox.querySelector("input:checked");
        if (!picked) {
          choiceBox.querySelector(".item-choice-error").textContent =
            "Please make a choice first, then add to cart.";
          return;
        }
        key += "::" + picked.value;
        name += " (" + picked.value + ")";
        picked.checked = false;
      }

      addToCart(key, name, Number(btn.dataset.price));

      if (btn.classList.contains("added")) return;

      const originalText = btn.textContent;
      btn.classList.add("added");
      btn.textContent = "Added ✓";
      setTimeout(() => {
        btn.classList.remove("added");
        btn.textContent = originalText;
      }, 900);
    });
  }

  /* ---------- Cart drawer ---------- */

  const on = (id, fn) => {
    const node = document.getElementById(id);
    if (node) node.addEventListener("click", fn);
  };

  on("cart-toggle-btn", openCart);
  on("cart-close-btn", closeCart);
  on("cart-overlay", closeCart);
  on("cart-browse-btn", closeCart);
  on("clear-cart-btn", clearCart);
  on("whatsapp-order-btn", sendOrderToWhatsApp);

  /* ---------- Delivery / Pickup selection ---------- */

  if (orderTypeOptions) {
    orderTypeOptions.addEventListener("click", (e) => {
      const btn = e.target.closest(".order-type-btn");
      if (!btn) return;
      setOrderType(btn.dataset.type);
    });
  }

  /* ---------- Customer field validation ---------- */

  if (cartFooter) {
    cartFooter.addEventListener("input", (e) => {
      if (e.target.classList && e.target.classList.contains("cart-input")) {
        updateWhatsAppButtonState();
      }
    });
  }

  /* ---------- Quantity controls ---------- */

  if (cartItemsWrap) {
    cartItemsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;

      const { action, key } = btn.dataset;
      if (action === "increase") increaseQuantity(key);
      else if (action === "decrease") decreaseQuantity(key);
      else if (action === "remove") removeFromCart(key);
    });
  }

  /* ---------- Escape key closes cart ---------- */

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const drawer = document.getElementById("cart-drawer");
    if (drawer && !drawer.hidden) closeCart();
  });
}

/* =========================================================================
   ACTIVE CATEGORY HIGHLIGHTING
   ========================================================================= */

function setupActiveTracking() {
  const pills = Array.from(document.querySelectorAll(".nav-pill"));
  const sections = MENU_DATA.map((c) => document.getElementById(c.id));
  const navEl = document.querySelector(".category-nav");

  function setActive(id) {
    pills.forEach((p) => {
      const isActive = p.dataset.target === id;
      p.classList.toggle("active", isActive);
      p.setAttribute("aria-selected", isActive ? "true" : "false");
      if (isActive) {
        p.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  const navHeight = navEl ? navEl.offsetHeight : 0;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    {
      root: null,
      rootMargin: `-${navHeight + 20}px 0px -70% 0px`,
      threshold: 0,
    }
  );

  sections.forEach((s) => s && observer.observe(s));
  if (sections[0]) setActive(sections[0].id);
}

/* =========================================================================
   INIT
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderMenu();
  setupActiveTracking();

  cart = loadCart();

  setupCartUI();
  updateFieldVisibility();
  updateCart();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
