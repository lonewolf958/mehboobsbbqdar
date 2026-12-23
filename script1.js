/* =========================================================================
   MEHBOOB'S BARBECUE — DIGITAL MENU (table menu)
   All menu content lives in MENU_DATA below. To update prices or items,
   edit this array only — the page renders itself from this data.
   Prices are in Tanzanian Shillings (TSh) as printed on the menu.

   An item has either:
     price:  one price
     prices: [dineIn, takeAway]  (shown with the category's priceLabels)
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
        desc: "Classic ½ BBQ chicken marinated in herbs and spices. Flavours: Plain, Lemon, Sweet & Sour or Cocktail." },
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
       { name: "Chips Mayai", price: 5000 }
    ]
  },

  /* -----------------------------------------------------------------------
     SPECIALS — C-NIA & SELFIKA
     ----------------------------------------------------------------------- */
  {
    id: "specials",
    name: "Specials",
    note: "C-Nia — inspired by Muna.",
    priceLabels: ["Dine In", "Take Away"],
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
        desc: "Juicy Beef steak cut into strips with fries of your choice." }
    ]
  },

  /* -----------------------------------------------------------------------
     BIRYANI
     ----------------------------------------------------------------------- */
  {
    id: "biryani",
    name: "Biryani",
    note: "Available every Sunday.",
    priceLabels: ["Dine In", "Take Away"],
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

/* ---------- Render category navigation ---------- */

function renderNav() {
  const nav = document.getElementById("category-nav");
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
      const headerOffset = document.querySelector(".category-nav").offsetHeight + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    });
    nav.appendChild(btn);
  });
}

/* ---------- Render menu sections ---------- */

function renderMenu() {
  const main = document.getElementById("menu-content");

  MENU_DATA.forEach((cat) => {
    const section = el("section", "category-section");
    section.id = cat.id;
    section.setAttribute("aria-labelledby", cat.id + "-heading");

    const heading = el("h2", "category-heading");
    heading.id = cat.id + "-heading";
    heading.textContent = cat.name;
    section.appendChild(heading);

    if (cat.note) {
      section.appendChild(el("p", "category-note", cat.note));
    }

    const list = el("div", "item-list");

    cat.items.forEach((item) => {
      const row = el("article", "menu-item");

      const info = el("div", "menu-item-info");
      info.appendChild(el("h3", "menu-item-name", item.name));
      if (item.desc) {
        info.appendChild(el("p", "menu-item-desc", item.desc));
      }
      row.appendChild(info);

      if (item.prices) {
        // Two prices: Dine In / Take Away
        const labels = cat.priceLabels || ["Dine In", "Take Away"];
        const priceWrap = el("div", "menu-item-price menu-item-price--dual");
        item.prices.forEach((p, i) => {
          const opt = el("div", "price-option");
          opt.innerHTML =
            '<span class="price-option-label">' + labels[i] +
            '</span><span class="price-option-value">' + formatPrice(p) + "</span>";
          priceWrap.appendChild(opt);
        });
        row.appendChild(priceWrap);
      } else {
        row.appendChild(el("div", "menu-item-price", formatPrice(item.price)));
      }

      list.appendChild(row);
    });

    section.appendChild(list);
    main.appendChild(section);
  });
}

/* ---------- Active category highlighting on scroll ---------- */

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

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      root: null,
      rootMargin: `-${navEl.offsetHeight + 20}px 0px -70% 0px`,
      threshold: 0,
    }
  );

  sections.forEach((s) => s && observer.observe(s));

  // Set initial active state
  if (sections[0]) setActive(sections[0].id);
}

/* ---------- Init ---------- */

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderMenu();
  setupActiveTracking();

  document.getElementById("year").textContent = new Date().getFullYear();
});
