/* ============================================================
   KUBO — script.js
   1.  Data
   2.  Helpers
   3.  Navigation
   4.  Scroll reveal
   5.  Hero search
   6.  Listings: filters, sorting, rendering
   7.  Space detail modal
   8.  Booking request modal
   9.  Sign-up modal
   10. How it works tabs
   11. Provider dashboard
   12. Coverage map
   13. FAQ accordion
   14. Support ticket form
   15. Init
============================================================ */


/* ============================================================
   1. DATA
============================================================ */

/* The 12 spaces available on the platform.
   Replace the `img` values with image-4.jpg … image-12.jpg
   once you have real photography for every space.        */
const SPACES = [
  {
    id: 1,
    name: "Industrial bay near Ayurá",
    hood: "Guayabal",
    type: "Warehouse",
    size: 120,
    price: 190000,
    rating: 4.9,
    reviews: 24,
    status: "available",
    img: "image-1.jpg",
    desc: "A full industrial bay with a loading dock, high ceilings and truck access from the main avenue. Suited to pallet storage and seasonal overflow for established operations.",
    access: "24/7 access",
    features: ["Loading dock", "Truck access", "6 m ceiling", "CCTV", "On-site security", "Forklift available"],
    reviewList: [
      { txt: "We moved three months of stock in a single afternoon. The dock makes all the difference.", by: "Valentina C.", stars: "★★★★★" },
      { txt: "Clean, dry and genuinely secure. The owner answers fast.", by: "Andrés L.", stars: "★★★★★" }
    ]
  },
  {
    id: 2,
    name: "Secure mini-unit in Guayabal",
    hood: "Guayabal",
    type: "Warehouse",
    size: 8,
    price: 16000,
    rating: 4.7,
    reviews: 31,
    status: "available",
    img: "image-2.jpg",
    desc: "A small private unit inside a monitored warehouse. Ideal for an online seller holding a few hundred units without renting an entire warehouse.",
    access: "Mon–Sat, 7am–7pm",
    features: ["Private lock", "CCTV", "Shelving included", "Dry storage", "Ground floor"],
    reviewList: [
      { txt: "Exactly what a small e-commerce needs. Cheaper than what I was paying in stress.", by: "Daniela R.", stars: "★★★★★" }
    ]
  },
  {
    id: 3,
    name: "Private garage in Belén",
    hood: "Belén",
    type: "Garage",
    size: 15,
    price: 26000,
    rating: 4.8,
    reviews: 18,
    status: "available",
    img: "image-2.jpg",
    desc: "An enclosed residential garage behind a gated entrance. Quiet street, easy parking outside, and the owner lives on the property.",
    access: "Mon–Sun, 6am–9pm",
    features: ["Gated entrance", "Covered", "Owner on site", "Street parking", "Dry storage"],
    reviewList: [
      { txt: "Felt safer than the storage company I used before, and half the price.", by: "Camilo T.", stars: "★★★★★" },
      { txt: "Small but very well kept. Good for boxes, not for pallets.", by: "Sara G.", stars: "★★★★☆" }
    ]
  },
  {
    id: 4,
    name: "Ground-floor room in Laureles",
    hood: "Laureles–Estadio",
    type: "Room",
    size: 12,
    price: 24000,
    rating: 4.6,
    reviews: 12,
    status: "available",
    img: "image-2.jpg",
    desc: "A dedicated room on the ground floor of a residential building, two blocks from Segunda Avenue. Easy to reach for daily pickups and drop-offs.",
    access: "Mon–Sat, 8am–8pm",
    features: ["Ground floor", "Building porter", "Shelving included", "Central location"],
    reviewList: [
      { txt: "Perfect for my December stock. Being able to walk there every day changed everything.", by: "Daniela R.", stars: "★★★★★" }
    ]
  },
  {
    id: 5,
    name: "Loft storage above a workshop",
    hood: "Laureles–Estadio",
    type: "Commercial",
    size: 30,
    price: 52000,
    rating: 4.5,
    reviews: 9,
    status: "soon",
    img: "image-3.jpg",
    desc: "A mezzanine level above an active workshop, with independent stairs and a wide loading window. Good for light, bulky inventory.",
    access: "Mon–Fri, 8am–6pm",
    features: ["Independent access", "Loading window", "Dry storage", "CCTV"],
    reviewList: [
      { txt: "Great value for the size. Stairs mean you want light boxes, not heavy ones.", by: "Mateo V.", stars: "★★★★☆" }
    ]
  },
  {
    id: 6,
    name: "Climate-controlled unit in El Poblado",
    hood: "El Poblado",
    type: "Warehouse",
    size: 10,
    price: 28000,
    rating: 5.0,
    reviews: 21,
    status: "available",
    img: "image-1.jpg",
    desc: "A humidity-controlled unit inside a professional facility. Built for cosmetics, textiles, electronics and anything that doesn't tolerate Medellín's damp season.",
    access: "24/7 access",
    features: ["Climate controlled", "Humidity monitored", "CCTV", "Private lock", "Elevator"],
    reviewList: [
      { txt: "The only place I trust with our skincare inventory. Zero product loss in a year.", by: "Valentina C.", stars: "★★★★★" },
      { txt: "Premium price, premium conditions. Worth it for fragile stock.", by: "Laura B.", stars: "★★★★★" }
    ]
  },
  {
    id: 7,
    name: "Commercial space in La Candelaria",
    hood: "La Candelaria",
    type: "Commercial",
    size: 45,
    price: 70000,
    rating: 4.4,
    reviews: 15,
    status: "available",
    img: "image-3.jpg",
    desc: "A former retail unit downtown, steps from the wholesale corridor. Roll-up metal door, excellent for businesses that restock in the centre every week.",
    access: "Mon–Sat, 7am–6pm",
    features: ["Roll-up door", "Street level", "Near wholesale district", "Metal shutters"],
    reviewList: [
      { txt: "Unbeatable if you buy downtown. I cut my transport costs in half.", by: "Jorge P.", stars: "★★★★☆" }
    ]
  },
  {
    id: 8,
    name: "Basement storage in Buenos Aires",
    hood: "Buenos Aires",
    type: "Room",
    size: 20,
    price: 30000,
    rating: 4.3,
    reviews: 7,
    status: "available",
    img: "image-2.jpg",
    desc: "A clean, dry basement under a family home with its own outside entrance. Affordable space for stock that doesn't move every day.",
    access: "Mon–Sun, 7am–8pm",
    features: ["Separate entrance", "Dry storage", "Owner on site", "Quiet street"],
    reviewList: [
      { txt: "Simple, cheap and exactly as described in the listing.", by: "Nicolás A.", stars: "★★★★☆" }
    ]
  },
  {
    id: 9,
    name: "Warehouse corner in Robledo",
    hood: "Robledo",
    type: "Warehouse",
    size: 60,
    price: 88000,
    rating: 4.7,
    reviews: 16,
    status: "available",
    img: "image-1.jpg",
    desc: "A partitioned corner inside a larger operating warehouse, with shared dock use and racking already installed. Fast to move into.",
    access: "Mon–Sat, 6am–6pm",
    features: ["Racking installed", "Shared dock", "CCTV", "Truck access", "Weighing scale"],
    reviewList: [
      { txt: "We were storing stock within four days of asking. No lease, no lawyer.", by: "Valentina C.", stars: "★★★★★" },
      { txt: "Shared dock means you sometimes wait, but the price makes up for it.", by: "Felipe O.", stars: "★★★★☆" }
    ]
  },
  {
    id: 10,
    name: "Covered parking bay in Castilla",
    hood: "Castilla",
    type: "Garage",
    size: 18,
    price: 27000,
    rating: 4.5,
    reviews: 11,
    status: "available",
    img: "image-2.jpg",
    desc: "A covered bay in a private residential parking area, enclosed with a metal partition. Vehicle access right up to the door.",
    access: "Mon–Sun, 6am–10pm",
    features: ["Vehicle access", "Covered", "Gated building", "Porter on duty"],
    reviewList: [
      { txt: "Being able to drive right up saves me an hour every delivery day.", by: "Esteban R.", stars: "★★★★★" }
    ]
  },
  {
    id: 11,
    name: "Small deposit in Aranjuez",
    hood: "Aranjuez",
    type: "Room",
    size: 6,
    price: 11000,
    rating: 4.2,
    reviews: 6,
    status: "available",
    img: "image-2.jpg",
    desc: "The most affordable space on KUBO. A compact locked room for someone storing a few dozen boxes and no more.",
    access: "Mon–Sat, 8am–6pm",
    features: ["Private lock", "Dry storage", "Owner on site"],
    reviewList: [
      { txt: "Tiny, but it got my inventory out of my bedroom for less than a phone plan.", by: "Juliana M.", stars: "★★★★☆" }
    ]
  },
  {
    id: 12,
    name: "Shared warehouse rack in San Javier",
    hood: "San Javier",
    type: "Warehouse",
    size: 25,
    price: 38000,
    rating: 4.6,
    reviews: 13,
    status: "soon",
    img: "image-1.jpg",
    desc: "Dedicated racking inside a managed warehouse, with staff who receive deliveries on your behalf during business hours.",
    access: "Mon–Fri, 8am–5pm",
    features: ["Delivery reception", "Racking included", "CCTV", "Managed site", "Inventory log"],
    reviewList: [
      { txt: "They receive my supplier shipments while I'm working. That alone sold me.", by: "Sebastián D.", stars: "★★★★★" }
    ]
  }
];

/* Neighborhoods with their approximate position on the stylized map */
const HOODS = [
  { name: "Castilla",          x: 250, y: 155 },
  { name: "Aranjuez",          x: 372, y: 168 },
  { name: "Robledo",           x: 165, y: 222 },
  { name: "La Candelaria",     x: 322, y: 305 },
  { name: "Buenos Aires",      x: 415, y: 336 },
  { name: "San Javier",        x: 140, y: 352 },
  { name: "Laureles–Estadio",  x: 232, y: 378 },
  { name: "Belén",             x: 212, y: 478 },
  { name: "El Poblado",        x: 402, y: 470 },
  { name: "Guayabal",          x: 300, y: 512 }
];

/* Sample data used by the provider dashboard mockup */
const DASH_SPACES = [
  { name: "Private garage in Belén", hood: "Belén", size: 15, price: 26000, state: "Live", img: "image-2.jpg" },
  { name: "Basement storage in Buenos Aires", hood: "Buenos Aires", size: 20, price: 30000, state: "Live", img: "image-2.jpg" },
  { name: "Rooftop deposit in Belén", hood: "Belén", size: 9, price: 18000, state: "Draft", img: "image-3.jpg" }
];

const RESERVATIONS = [
  { renter: "Daniela Restrepo", space: "Private garage in Belén", dates: "Mar 3 – Apr 2", total: 780000, state: "wait" },
  { renter: "Andrés López", space: "Basement storage in Buenos Aires", dates: "Feb 18 – Mar 18", total: 900000, state: "ok" },
  { renter: "Valentina Cardona", space: "Private garage in Belén", dates: "Jan 10 – Feb 9", total: 780000, state: "done" },
  { renter: "Sebastián Duque", space: "Basement storage in Buenos Aires", dates: "Dec 1 – Dec 31", total: 930000, state: "done" }
];

const EARNINGS = [
  { month: "Oct", value: 1240000 },
  { month: "Nov", value: 1580000 },
  { month: "Dec", value: 2100000 },
  { month: "Jan", value: 1460000 },
  { month: "Feb", value: 1320000 },
  { month: "Mar", value: 1860000 }
];


/* ============================================================
   2. HELPERS
============================================================ */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/** Formats a number as Colombian pesos, e.g. 26000 → "COP 26,000" */
function cop(n) {
  return "COP " + Math.round(n).toLocaleString("en-US");
}

/** Turns a rating into a star string, e.g. 4.6 → "★★★★★" */
function stars(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

/** Smoothly scrolls to a section, leaving room for the sticky navbar */
function scrollToSection(selector) {
  const target = $(selector);
  if (!target) return;
  const navHeight = $("#nav").offsetHeight;
  const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 12;
  window.scrollTo({ top, behavior: "smooth" });
}

/** Shows a validation message under a field */
function setError(input, message) {
  const field = input.closest(".field");
  const slot = field ? $('[data-error-for="' + input.id + '"]', field) : null;
  if (field) field.classList.toggle("field--invalid", Boolean(message));
  if (slot) slot.textContent = message || "";
}

function clearErrors(form) {
  $$(".field--invalid", form).forEach(f => f.classList.remove("field--invalid"));
  $$(".field__error", form).forEach(s => (s.textContent = ""));
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** Builds a definition list from an array of [label, value] pairs */
function fillSummary(dl, rows) {
  dl.innerHTML = rows.map(([label, value]) =>
    '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>'
  ).join("");
}


/* ============================================================
   3. NAVIGATION
============================================================ */
function initNav() {
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const menu = $("#navMenu");
  const backdrop = $("#navBackdrop");

  function closeMenu() {
    nav.classList.remove("nav--open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    backdrop.hidden = true;
  }

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("nav--open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    backdrop.hidden = !open;
  });

  backdrop.addEventListener("click", closeMenu);

  /* Every element with data-scroll jumps to its section */
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-scroll]");
    if (!trigger) return;
    e.preventDefault();
    closeMenu();
    scrollToSection(trigger.dataset.scroll);
  });

  /* Border appears once the page is scrolled */
  const onScroll = () => {
    nav.classList.toggle("nav--scrolled", window.scrollY > 8);
    highlightLink();
  };

  /* Highlights the nav link of the section currently in view */
  const sections = $$(".nav__link").map(link => ({
    link,
    section: $(link.dataset.scroll)
  })).filter(item => item.section);

  function highlightLink() {
    const y = window.scrollY + $("#nav").offsetHeight + 60;
    let current = null;
    sections.forEach(item => {
      if (item.section.offsetTop <= y) current = item;
    });
    sections.forEach(item => item.link.classList.toggle("nav__link--active", item === current));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}


/* ============================================================
   4. SCROLL REVEAL
============================================================ */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("reveal--in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal--in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  items.forEach(el => observer.observe(el));
}


/* ============================================================
   5. HERO SEARCH
============================================================ */
function initSearch() {
  const form = $("#searchForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    /* Feed the hero search straight into the listing filters */
    $("#filterHood").value = $("#searchWhere").value;
    $("#filterSize").value = $("#searchSize").value;
    renderSpaces();
    scrollToSection("#spaces");
  });

  /* Popular neighborhood shortcuts */
  $$("[data-quick]").forEach(chip => {
    chip.addEventListener("click", () => {
      $("#searchWhere").value = chip.dataset.quick;
      $("#filterHood").value = chip.dataset.quick;
      renderSpaces();
      scrollToSection("#spaces");
    });
  });
}


/* ============================================================
   6. LISTINGS: FILTERS, SORTING, RENDERING
============================================================ */
let activeType = "";

function populateHoodSelects() {
  const options = HOODS.map(h => '<option>' + h.name + '</option>').join("");
  ["#filterHood", "#asHood", "#tkLocation", "#suHood"].forEach(sel => {
    const el = $(sel);
    if (el) el.insertAdjacentHTML("beforeend", options);
  });
}

function getFiltered() {
  const hood = $("#filterHood").value;
  const size = $("#filterSize").value;
  const maxPrice = $("#filterPrice").value;
  const sort = $("#filterSort").value;

  let list = SPACES.filter(s => {
    if (hood && s.hood !== hood) return false;
    if (activeType && s.type !== activeType) return false;
    if (maxPrice && s.price > Number(maxPrice)) return false;
    if (size) {
      const [min, max] = size.split("-").map(Number);
      if (s.size < min || s.size > max) return false;
    }
    return true;
  });

  const sorters = {
    "rating":     (a, b) => b.rating - a.rating,
    "price-asc":  (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "size-asc":   (a, b) => a.size - b.size,
    "size-desc":  (a, b) => b.size - a.size
  };
  return list.sort(sorters[sort] || sorters.rating);
}

function cardMarkup(s) {
  const statusLabel = s.status === "available" ? "Available now" : "Available in 2 weeks";
  const dotClass = s.status === "available" ? "card__dot" : "card__dot card__dot--soon";

  return (
    '<button class="card" type="button" data-space="' + s.id + '" aria-label="View details for ' + s.name + '">' +
      '<div class="card__media">' +
        '<img class="card__img" src="' + s.img + '" alt="' + s.name + '">' +
        '<span class="card__type">' + s.type + '</span>' +
        '<span class="card__status"><i class="' + dotClass + '"></i>' + statusLabel + '</span>' +
      '</div>' +
      '<div class="card__body">' +
        '<p class="card__hood">' + s.hood + '</p>' +
        '<h3 class="card__title">' + s.name + '</h3>' +
        '<div class="card__meta">' +
          '<span class="card__tag">' + s.size + ' m²</span>' +
          '<span class="card__tag">' + s.access + '</span>' +
        '</div>' +
        '<div class="card__foot">' +
          '<span class="card__price">' + cop(s.price) + '<span> / day</span></span>' +
          '<span class="card__rating"><strong>' + s.rating.toFixed(1) + '</strong> (' + s.reviews + ')</span>' +
        '</div>' +
      '</div>' +
    '</button>'
  );
}

function renderSpaces() {
  const grid = $("#spacesGrid");
  const empty = $("#emptyState");
  const count = $("#resultsCount");
  const list = getFiltered();

  grid.innerHTML = list.map(cardMarkup).join("");
  empty.hidden = list.length > 0;

  const hood = $("#filterHood").value;
  count.innerHTML = "Showing <strong>" + list.length + "</strong> of " + SPACES.length +
    " spaces" + (hood ? " in <strong>" + hood + "</strong>" : " across Medellín") + ".";
}

function resetFilters() {
  $("#filterHood").value = "";
  $("#filterSize").value = "";
  $("#filterPrice").value = "";
  $("#filterSort").value = "rating";
  $("#searchWhere").value = "";
  $("#searchSize").value = "";
  activeType = "";
  $$("#typeChips .chip").forEach(c => c.classList.toggle("chip--active", c.dataset.type === ""));
  renderSpaces();
}

function initListings() {
  ["#filterHood", "#filterSize", "#filterPrice", "#filterSort"].forEach(sel => {
    $(sel).addEventListener("change", renderSpaces);
  });

  $$("#typeChips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      activeType = chip.dataset.type;
      $$("#typeChips .chip").forEach(c => c.classList.remove("chip--active"));
      chip.classList.add("chip--active");
      renderSpaces();
    });
  });

  $("#clearFilters").addEventListener("click", resetFilters);
  $("#emptyReset").addEventListener("click", resetFilters);

  /* Clicking any card opens the detail modal */
  $("#spacesGrid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-space]");
    if (card) openSpaceModal(Number(card.dataset.space));
  });

  renderSpaces();
}


/* ============================================================
   7. MODAL PLUMBING + SPACE DETAIL
============================================================ */
let lastFocused = null;

function openModal(id) {
  lastFocused = document.activeElement;
  $(id).hidden = false;
  document.body.classList.add("is-locked");
  const closeBtn = $(id + " .modal__close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  modal.hidden = true;
  if (!$$(".modal:not([hidden])").length) document.body.classList.remove("is-locked");
  if (lastFocused) lastFocused.focus();
}

function initModals() {
  document.addEventListener("click", (e) => {
    const closer = e.target.closest("[data-close-modal]");
    if (closer) closeModal(closer.closest(".modal"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = $$(".modal:not([hidden])").pop();
    if (open) closeModal(open);
  });
}

function openSpaceModal(id) {
  const s = SPACES.find(x => x.id === id);
  if (!s) return;

  /* Three viewing angles for the gallery — replace with real photos per space */
  const gallery = [s.img, "image-1.jpg", "image-3.jpg"];

  const html =
    '<div class="detail__hero">' +
      '<img class="detail__img" id="detailMain" src="' + gallery[0] + '" alt="' + s.name + '">' +
    '</div>' +
    '<div class="detail__thumbs">' +
      gallery.map((src, i) =>
        '<img class="detail__thumb' + (i === 0 ? ' detail__thumb--active' : '') + '" src="' + src +
        '" alt="View ' + (i + 1) + ' of ' + s.name + '" data-thumb="' + src + '">'
      ).join("") +
    '</div>' +
    '<div class="detail__body">' +
      '<div class="detail__top">' +
        '<div>' +
          '<p class="detail__hood">' + s.hood + ' · Medellín</p>' +
          '<h2 class="detail__title" id="spaceModalTitle">' + s.name + '</h2>' +
          '<p class="detail__rating">' + stars(s.rating) + ' <strong>' + s.rating.toFixed(1) +
          '</strong> · ' + s.reviews + ' reviews</p>' +
        '</div>' +
        '<p class="detail__price">' + cop(s.price) + '<span>per day</span></p>' +
      '</div>' +

      '<div class="detail__specs">' +
        '<div class="detail__spec"><span>Size</span><strong>' + s.size + ' m²</strong></div>' +
        '<div class="detail__spec"><span>Type</span><strong>' + s.type + '</strong></div>' +
        '<div class="detail__spec"><span>Access</span><strong>' + s.access + '</strong></div>' +
        '<div class="detail__spec"><span>Monthly</span><strong>' + cop(s.price * 30) + '</strong></div>' +
      '</div>' +

      '<div class="detail__section"><h4>About this space</h4><p>' + s.desc + '</p></div>' +

      '<div class="detail__section">' +
        '<h4>Features</h4>' +
        '<div class="detail__features">' +
          s.features.map(f => '<span class="detail__feature">' + f + '</span>').join("") +
        '</div>' +
      '</div>' +

      '<div class="detail__section">' +
        '<h4>Reviews from renters</h4>' +
        s.reviewList.map(r =>
          '<div class="review"><p>' + r.txt + '</p><strong>' + r.by + '</strong><span>' + r.stars + '</span></div>'
        ).join("") +
      '</div>' +

      '<div class="detail__cta">' +
        '<button class="btn btn--primary" type="button" data-book="' + s.id + '">Request booking</button>' +
        '<button class="btn btn--ghost" type="button" data-close-modal>Keep browsing</button>' +
      '</div>' +
    '</div>';

  $("#spaceModalContent").innerHTML = html;
  openModal("#spaceModal");

  /* Gallery thumbnails */
  $$("#spaceModalContent [data-thumb]").forEach(thumb => {
    thumb.addEventListener("click", () => {
      $("#detailMain").src = thumb.dataset.thumb;
      $$("#spaceModalContent .detail__thumb").forEach(t => t.classList.remove("detail__thumb--active"));
      thumb.classList.add("detail__thumb--active");
    });
  });

  /* Move on to the booking request */
  $("#spaceModalContent [data-book]").addEventListener("click", () => {
    closeModal($("#spaceModal"));
    openBookModal(s.id);
  });
}


/* ============================================================
   8. BOOKING REQUEST MODAL
============================================================ */
let bookingSpace = null;

function updateEstimate() {
  if (!bookingSpace) return;
  const days = Math.max(1, Number($("#bkDays").value) || 1);
  const total = bookingSpace.price * days;
  $("#bookEstimate").innerHTML =
    days + " days × " + cop(bookingSpace.price) + " per day<br><strong>" + cop(total) + " total</strong>";
}

function openBookModal(id) {
  bookingSpace = SPACES.find(x => x.id === id);
  if (!bookingSpace) return;

  $("#bookStep").hidden = false;
  $("#bookDone").hidden = true;
  clearErrors($("#bookForm"));

  $("#bookSpaceLine").textContent = bookingSpace.name + " · " + bookingSpace.hood + " · " + bookingSpace.size + " m²";
  $("#bkStart").min = new Date().toISOString().split("T")[0];
  updateEstimate();
  openModal("#bookModal");
}

function initBooking() {
  $("#bkDays").addEventListener("input", updateEstimate);

  $("#bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(e.target);

    const name  = $("#bkName");
    const email = $("#bkEmail");
    const start = $("#bkStart");
    const days  = $("#bkDays");
    let valid = true;

    if (!name.value.trim())        { setError(name, "Enter the name the booking is for."); valid = false; }
    if (!isEmail(email.value))     { setError(email, "Enter an email the owner can reply to."); valid = false; }
    if (!start.value)              { setError(start, "Choose the day you want to move in."); valid = false; }
    if (!days.value || Number(days.value) < 1) { setError(days, "Bookings run for at least one day."); valid = false; }

    if (!valid) return;

    const total = bookingSpace.price * Number(days.value);
    fillSummary($("#bookSummary"), [
      ["Space", bookingSpace.name],
      ["Neighborhood", bookingSpace.hood],
      ["Size", bookingSpace.size + " m²"],
      ["Start date", start.value],
      ["Duration", days.value + " days"],
      ["Total", cop(total)],
      ["Requested by", name.value.trim()],
      ["Contact", email.value.trim()]
    ]);

    $("#bookStep").hidden = true;
    $("#bookDone").hidden = false;
  });
}


/* ============================================================
   9. SIGN-UP MODAL
============================================================ */
let signupRole = "renter";

function setSignupRole(role) {
  signupRole = role;
  $$(".switcher__btn").forEach(b => b.classList.toggle("switcher__btn--active", b.dataset.role === role));
  $("#signupSub").textContent = role === "owner"
    ? "Set up an owner account and list the space you're not using."
    : "Set up a renter account and start requesting the spaces you need.";
  $("#signupTitle").textContent = role === "owner" ? "Create an owner account" : "Create a renter account";
  $("#signupNext").textContent = role === "owner" ? "Go to the dashboard" : "Browse spaces";
}

function openSignup(role) {
  setSignupRole(role);
  $("#signupStep").hidden = false;
  $("#signupDone").hidden = true;
  clearErrors($("#signupForm"));
  openModal("#signupModal");
}

function initSignup() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-signup]");
    if (trigger) openSignup(trigger.dataset.signup);
  });

  $$(".switcher__btn").forEach(btn => {
    btn.addEventListener("click", () => setSignupRole(btn.dataset.role));
  });

  $("#signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(e.target);

    const name  = $("#suName");
    const email = $("#suEmail");
    const hood  = $("#suHood");
    let valid = true;

    if (!name.value.trim())    { setError(name, "Tell us what to call you."); valid = false; }
    if (!isEmail(email.value)) { setError(email, "Enter a valid email address."); valid = false; }
    if (!hood.value)           { setError(hood, "Choose the neighborhood you operate in."); valid = false; }

    if (!valid) return;

    $("#signupDoneSub").textContent = signupRole === "owner"
      ? "Your owner account is ready, " + name.value.trim().split(" ")[0] + ". Next step: add your first space."
      : "Your renter account is ready, " + name.value.trim().split(" ")[0] + ". Next step: find your space.";

    $("#signupStep").hidden = true;
    $("#signupDone").hidden = false;
  });

  /* The continue button takes each role where it needs to go */
  $("#signupNext").addEventListener("click", () => {
    closeModal($("#signupModal"));
    if (signupRole === "owner") {
      scrollToSection("#dashboard");
      switchDashTab("add");
    } else {
      scrollToSection("#spaces");
    }
  });
}


/* ============================================================
   10. HOW IT WORKS TABS
============================================================ */
function initTabs() {
  $$(".tabs__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".tabs__btn").forEach(b => {
        b.classList.remove("tabs__btn--active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("tabs__btn--active");
      btn.setAttribute("aria-selected", "true");

      $$(".tabs__panel").forEach(panel => {
        const match = panel.dataset.panel === btn.dataset.tab;
        panel.classList.toggle("tabs__panel--active", match);
        panel.hidden = !match;
      });
    });
  });
}


/* ============================================================
   11. PROVIDER DASHBOARD
============================================================ */
function switchDashTab(key) {
  $$(".dash__tab").forEach(t => {
    const match = t.dataset.dash === key;
    t.classList.toggle("dash__tab--active", match);
    t.setAttribute("aria-selected", String(match));
  });
  $$(".dash__panel").forEach(p => {
    const match = p.dataset.dashpanel === key;
    p.classList.toggle("dash__panel--active", match);
    p.hidden = !match;
  });
  if (key === "earnings") drawChart();
}

function renderDashSpaces() {
  $("#dashSpaces").innerHTML = DASH_SPACES.map(s =>
    '<div class="dash__row">' +
      '<img class="dash__row-img" src="' + s.img + '" alt="' + s.name + '">' +
      '<div class="dash__row-info">' +
        '<strong>' + s.name + '</strong>' +
        '<span>' + s.hood + ' · ' + s.size + ' m² · ' +
        '<span class="tagx ' + (s.state === "Live" ? "tagx--ok" : "tagx--done") + '">' + s.state + '</span></span>' +
      '</div>' +
      '<span class="dash__row-price">' + cop(s.price) + ' / day</span>' +
    '</div>'
  ).join("");
}

function renderCalendar() {
  const cal = $("#calendar");
  const heads = ["M", "T", "W", "T", "F", "S", "S"];
  const booked = [4, 5, 6, 7, 8, 11, 12, 13, 18, 19, 20];
  const blocked = [15, 16, 29];

  let html = heads.map(h => '<span class="cal__head">' + h + '</span>').join("");
  /* March 2026 starts on a Sunday, so six empty cells come first */
  html += '<span class="cal__day cal__day--empty"></span>'.repeat(6);

  for (let d = 1; d <= 31; d++) {
    let cls = "cal__day";
    if (booked.includes(d)) cls += " cal__day--booked";
    else if (blocked.includes(d)) cls += " cal__day--blocked";
    const disabled = booked.includes(d) ? " disabled" : "";
    html += '<button type="button" class="' + cls + '"' + disabled + ' data-day="' + d + '">' + d + '</button>';
  }
  cal.innerHTML = html;

  cal.addEventListener("click", (e) => {
    const day = e.target.closest("[data-day]");
    if (!day || day.classList.contains("cal__day--booked")) return;
    day.classList.toggle("cal__day--blocked");
  });
}

function initPricer() {
  const rate = $("#prRate");
  const days = $("#prDays");

  function update() {
    const gross = Number(rate.value) * Number(days.value);
    const fee = gross * 0.08;
    $("#prRateOut").textContent = cop(rate.value);
    $("#prDaysOut").textContent = days.value + " days";
    $("#prGross").textContent = cop(gross);
    $("#prFee").textContent = "− " + cop(fee);
    $("#prNet").textContent = cop(gross - fee);
  }

  rate.addEventListener("input", update);
  days.addEventListener("input", update);
  update();
}

function renderReservations() {
  const labels = { wait: ["Waiting for you", "tagx--wait"], ok: ["Confirmed", "tagx--ok"], done: ["Completed", "tagx--done"] };

  $("#resBody").innerHTML = RESERVATIONS.map((r, i) => {
    const [text, cls] = labels[r.state];
    const action = r.state === "wait"
      ? '<div class="dash__actions"><button class="btn btn--primary btn--sm" type="button" data-accept="' + i + '">Accept</button>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-decline="' + i + '">Decline</button></div>'
      : '<span class="tagx ' + cls + '">' + text + '</span>';

    return '<tr><td>' + r.renter + '</td><td>' + r.space + '</td><td>' + r.dates + '</td><td>' +
           cop(r.total) + '</td><td>' + action + '</td></tr>';
  }).join("");

  $("#resBody").addEventListener("click", (e) => {
    const accept = e.target.closest("[data-accept]");
    const decline = e.target.closest("[data-decline]");
    if (!accept && !decline) return;

    const index = Number((accept || decline).dataset[accept ? "accept" : "decline"]);
    RESERVATIONS[index].state = accept ? "ok" : "done";
    if (!accept) RESERVATIONS[index].declined = true;

    const cell = (accept || decline).closest("td");
    cell.innerHTML = accept
      ? '<span class="tagx tagx--ok">Confirmed</span>'
      : '<span class="tagx tagx--done">Declined</span>';

    const pending = RESERVATIONS.filter(r => r.state === "wait").length;
    const pill = $("#pendingPill");
    pill.textContent = pending ? pending + " waiting for you" : "Nothing pending";
    pill.classList.toggle("dash__pill--warn", pending > 0);
    pill.classList.toggle("dash__pill--ok", pending === 0);
  }, { once: false });
}

function drawChart() {
  const chart = $("#chart");
  const max = Math.max(...EARNINGS.map(e => e.value));

  chart.innerHTML = EARNINGS.map(e =>
    '<div class="chart__bar">' +
      '<span class="chart__val">' + Math.round(e.value / 1000) + 'k</span>' +
      '<div class="chart__fill" style="height:0"></div>' +
      '<span class="chart__label">' + e.month + '</span>' +
    '</div>'
  ).join("");

  /* Animate the bars up on the next frame */
  requestAnimationFrame(() => {
    $$(".chart__fill", chart).forEach((bar, i) => {
      bar.style.height = Math.round((EARNINGS[i].value / max) * 100) + "%";
    });
  });
}

function initAddSpaceForm() {
  $("#addSpaceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(e.target);

    const name = $("#asName");
    const hood = $("#asHood");
    const type = $("#asType");
    const size = $("#asSize");
    let valid = true;

    if (!name.value.trim()) { setError(name, "Give the space a name renters will recognize."); valid = false; }
    if (!hood.value)        { setError(hood, "Choose the neighborhood."); valid = false; }
    if (!type.value)        { setError(type, "Choose the type of space."); valid = false; }
    if (!size.value || Number(size.value) < 1) { setError(size, "Enter the usable size in square meters."); valid = false; }

    if (!valid) return;

    /* Add it to the mockup list so the dashboard reacts for real */
    DASH_SPACES.push({
      name: name.value.trim(),
      hood: hood.value,
      size: Number(size.value),
      price: 0,
      state: "Draft",
      img: "image-3.jpg"
    });
    renderDashSpaces();

    const result = $("#addSpaceResult");
    result.hidden = false;
    result.textContent = '"' + name.value.trim() + '" was saved as a draft in ' + hood.value +
      '. Set a price under Pricing to publish it.';
    e.target.reset();
  });
}

function initDashboard() {
  $$(".dash__tab").forEach(tab => {
    tab.addEventListener("click", () => switchDashTab(tab.dataset.dash));
  });
  renderDashSpaces();
  renderCalendar();
  initPricer();
  renderReservations();
  initAddSpaceForm();
  drawChart();
}


/* ============================================================
   12. COVERAGE MAP
============================================================ */
function hoodStats(name) {
  const list = SPACES.filter(s => s.hood === name);
  const min = Math.min(...list.map(s => s.price));
  return { count: list.length, from: min, list };
}

function renderMapList(hoodName) {
  const list = $("#mapList");
  const hoods = hoodName ? HOODS.filter(h => h.name === hoodName) : HOODS;

  list.innerHTML = hoods.map(h => {
    const stat = hoodStats(h.name);
    return '<li><button class="map__item" type="button" data-hood="' + h.name + '">' +
      '<span><span class="map__item-name">' + h.name + '</span><br>' +
      '<span class="map__item-meta">' + stat.count + (stat.count === 1 ? " space" : " spaces") + '</span></span>' +
      '<span class="map__item-price">from ' + cop(stat.from) + '</span>' +
    '</button></li>';
  }).join("");

  $("#mapTitle").textContent = hoodName || "All neighborhoods";
  $("#mapSub").textContent = hoodName
    ? "Select this neighborhood to filter the listings above."
    : "Select a pin on the map to filter this list.";
}

function renderPins() {
  const group = $("#mapPins");

  group.innerHTML = HOODS.map(h => {
    const stat = hoodStats(h.name);
    return '<g class="pin" data-hood="' + h.name + '" role="button" tabindex="0" aria-label="' +
      h.name + ', ' + stat.count + ' spaces">' +
      '<circle class="pin__halo" cx="' + h.x + '" cy="' + h.y + '" r="26"></circle>' +
      '<circle class="pin__shape" cx="' + h.x + '" cy="' + h.y + '" r="15"></circle>' +
      '<text class="pin__count" x="' + h.x + '" y="' + (h.y + 5) + '">' + stat.count + '</text>' +
      '<text class="pin__label" x="' + h.x + '" y="' + (h.y + 34) + '">' + h.name + '</text>' +
    '</g>';
  }).join("");

  function selectHood(name) {
    $$(".pin").forEach(p => p.classList.toggle("pin--active", p.dataset.hood === name));
    renderMapList(name);
    $("#filterHood").value = name;
    renderSpaces();
  }

  $$(".pin").forEach(pin => {
    pin.addEventListener("click", () => selectHood(pin.dataset.hood));
    pin.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectHood(pin.dataset.hood);
      }
    });
  });
}

function initMap() {
  renderPins();
  renderMapList(null);

  /* Clicking a neighborhood in the side panel filters the listings */
  $("#mapList").addEventListener("click", (e) => {
    const item = e.target.closest("[data-hood]");
    if (!item) return;
    $("#filterHood").value = item.dataset.hood;
    renderSpaces();
    scrollToSection("#spaces");
  });

  $("#mapReset").addEventListener("click", () => {
    $$(".pin").forEach(p => p.classList.remove("pin--active"));
    renderMapList(null);
  });
}


/* ============================================================
   13. FAQ ACCORDION
============================================================ */
function initFaq() {
  $$(".faq__q").forEach(question => {
    question.addEventListener("click", () => {
      const item = question.parentElement;
      const answer = $(".faq__a", item);
      const isOpen = item.classList.contains("faq__item--open");

      /* Only one answer stays open at a time */
      $$(".faq__item").forEach(other => {
        other.classList.remove("faq__item--open");
        $(".faq__a", other).style.maxHeight = null;
        $(".faq__q", other).setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("faq__item--open");
        answer.style.maxHeight = answer.scrollHeight + "px";
        question.setAttribute("aria-expanded", "true");
      }
    });
  });
}


/* ============================================================
   14. SUPPORT TICKET FORM
============================================================ */
function initTicket() {
  const form = $("#ticketForm");
  const done = $("#ticketDone");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors(form);

    const email    = $("#tkEmail");
    const location = $("#tkLocation");
    const topic    = $("#tkTopic");
    const message  = $("#tkMessage");
    let valid = true;

    if (!isEmail(email.value))       { setError(email, "Enter a valid email so we can reply."); valid = false; }
    if (!location.value)             { setError(location, "Choose the neighborhood you're writing from."); valid = false; }
    if (!topic.value)                { setError(topic, "Pick the topic that fits best."); valid = false; }
    if (message.value.trim().length < 12) { setError(message, "Describe the problem in a sentence or two."); valid = false; }

    if (!valid) return;

    fillSummary($("#ticketSummary"), [
      ["Email", email.value.trim()],
      ["Location", location.value],
      ["Challenge", topic.value],
      ["Details", message.value.trim()]
    ]);

    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("#ticketAgain").addEventListener("click", () => {
    form.reset();
    clearErrors(form);
    done.hidden = true;
    form.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}


/* ============================================================
   15. INIT
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  populateHoodSelects();
  initNav();
  initReveal();
  initSearch();
  initListings();
  initModals();
  initBooking();
  initSignup();
  initTabs();
  initDashboard();
  initMap();
  initFaq();
  initTicket();

  $("#year").textContent = new Date().getFullYear();
});
