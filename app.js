const STORAGE_KEY = "rra_real_estate_demo_v1";

const GALLERY_CATEGORIES = [
  "Building Exterior", "1 BHK Interiors", "2 BHK Interiors", "Living Room",
  "Bedrooms", "Kitchen", "Bathrooms", "Balcony", "Amenities", "Construction Progress"
];

// High-resolution editorial demo photographs (automatically overridden when uploaded via admin.html)
const DEFAULT_DATA = {
  project: {
    name: "Demo Residency",
    builder: "Sample Builder & Developers",
    locality: "General Locality (Editable)",
    propertyType: "Residential Apartments",
    configurations: "1 BHK & 2 BHK",
    status: "Under Construction (Demo)",
    possession: "To Be Updated by Builder",
    rera: "RERA details pending builder entry",
    approvals: "Applicable statutory approvals to be configured in Admin Panel",
    description: "Thoughtfully proportioned 1 BHK and 2 BHK residences designed around natural light, calm palettes, and effortless everyday connectivity."
  },
  contact: {
    whatsapp: "919999999999",
    phone: "+91 99999 99999",
    email: "enquiries@example-builder.in"
  },
  flats: [
    {
      id: "1bhk",
      title: "1 BHK Residence",
      config: "1 BHK",
      carpetArea: "Configurable sq.ft",
      priceText: "Price on Request",
      availability: "Configurable",
      rooms: "Living room, bedroom, modular kitchen, bathroom, balcony",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      thumbs: [
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"
      ],
      floorPlan: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "2bhk",
      title: "2 BHK Residence",
      config: "2 BHK",
      carpetArea: "Configurable sq.ft",
      priceText: "Price on Request",
      availability: "Configurable",
      rooms: "Living room, master bedroom, second bedroom, kitchen, bathrooms, balcony",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      thumbs: [
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
      ],
      floorPlan: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1000&q=80"
    }
  ],
  heroSlides: [
    { src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85", caption: "Architectural Elevation (Representative)" },
    { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85", caption: "Sunlit Living Room (Representative)" },
    { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85", caption: "Contemporary Residence (Representative)" }
  ],
  gallery: {
    "Building Exterior": [
      { src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85", caption: "Tower Facade (Representative)" },
      { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", caption: "Evening Exterior (Representative)" }
    ],
    "1 BHK Interiors": [
      { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", caption: "1 BHK Living Area (Representative)" },
      { src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85", caption: "1 BHK Bedroom (Representative)" }
    ],
    "2 BHK Interiors": [
      { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", caption: "2 BHK Living & Dining (Representative)" },
      { src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85", caption: "2 BHK Master Suite (Representative)" }
    ],
    "Living Room": [{ src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", caption: "Warm Living Room (Representative)" }],
    "Bedrooms": [{ src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85", caption: "Serene Bedroom (Representative)" }],
    "Kitchen": [{ src: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=85", caption: "Modular Kitchen (Representative)" }],
    "Bathrooms": [{ src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=85", caption: "Modern Bathroom (Representative)" }],
    "Balcony": [{ src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85", caption: "Private Balcony View (Representative)" }],
    "Amenities": [{ src: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=85", caption: "Landscaped Courtyard (Representative)" }],
    "Construction Progress": [{ src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85", caption: "Site Progress Update (Demo)" }]
  },
  amenities: [
    { name: "High-Speed Elevators", enabled: true }, { name: "Covered Parking", enabled: true },
    { name: "CCTV Surveillance", enabled: true }, { name: "24×7 Security", enabled: true },
    { name: "Landscaped Garden", enabled: true }, { name: "Children's Play Area", enabled: false },
    { name: "Power Backup", enabled: true }, { name: "24×7 Water Supply", enabled: true },
    { name: "Fire Safety Systems", enabled: true }, { name: "Community Space", enabled: false }
  ],
  landmarks: [
    "Nearby Railway Station – Distance to be verified",
    "Schools & Colleges – General vicinity",
    "Hospitals & Clinics – Nearby corridor",
    "Shopping Areas & Major Roads – Configurable"
  ],
  construction: [
    { stage: "Foundation & Structure", date: "Demo Entry", caption: "Replace with chronological site photographs via Admin Panel.", src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" },
    { stage: "Interior Finishing", date: "Upcoming", caption: "Update milestone captions and dates as work progresses.", src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80" }
  ],
  faqs: [
    ["What configurations are available?", "1 BHK and 2 BHK configurations are supported in this demo; confirm final inventory with the builder."],
    ["What is the carpet area?", "Carpet areas are editable in the Admin Panel and must match sanctioned RERA disclosures."],
    ["How can I visit the property?", "Use the site visit form or WhatsApp button to request a scheduled appointment."],
    ["How can I get the latest price?", "Click Request Latest Price or chat on WhatsApp for current quotation sheets."],
    ["Where is the project located?", "Only the general locality is shown publicly; exact pin details are shared privately after enquiry."],
    ["What documents are required?", "ID proof, address proof, PAN/Aadhaar, and lender income documents where applicable."],
    ["Is home loan assistance available?", "Use the EMI calculator for estimates; bank/NBFC eligibility depends on the lender."]
  ],
  leads: []
};

function loadDemoData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const saved = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_DATA),
      ...saved,
      project: { ...DEFAULT_DATA.project, ...(saved.project || {}) },
      contact: { ...DEFAULT_DATA.contact, ...(saved.contact || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveDemoData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function buildWhatsAppUrl(phone, text) {
  return `https://wa.me/${String(phone || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

function generateEnquiryId() {
  return "ENQ-" + Date.now().toString(36).toUpperCase();
}

function bindHeaderScroll() {
  const header = document.getElementById("siteHeader");
  const toggle = () => header.classList.toggle("scrolled", window.scrollY > 50);
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
}

function renderHero(data) {
  const slider = document.getElementById("heroSlider");
  const dotsWrap = document.getElementById("heroDots");
  const slides = (data.heroSlides && data.heroSlides.length) ? data.heroSlides : DEFAULT_DATA.heroSlides;

  slider.innerHTML = slides.map((s, i) =>
    `<div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image:url('${s.src}')"></div>`
  ).join("");
  dotsWrap.innerHTML = slides.map((_, i) =>
    `<button type="button" class="hero-dot ${i === 0 ? "active" : ""}" aria-label="Slide ${i + 1}"></button>`
  ).join("");

  document.getElementById("headerProjectName").textContent = data.project.name;
  document.getElementById("headerLocality").textContent = data.project.locality;
  document.getElementById("brandMark").textContent = data.project.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  document.getElementById("heroMeta").textContent =
    `${data.project.name} • ${data.project.locality} • ${data.project.configurations} Available`;

  const waUrl = buildWhatsAppUrl(data.contact.whatsapp, `Hello ${data.project.builder}, I would like to enquire about ${data.project.name}.`);
  document.getElementById("heroWhatsappBtn").href = waUrl;
  document.getElementById("floatingWhatsappBtn").href = waUrl;
  const mobileWa = document.getElementById("mobileWhatsappBtn");
  if (mobileWa) mobileWa.href = waUrl;

  const slideEls = slider.querySelectorAll(".hero-slide");
  const dotEls = dotsWrap.querySelectorAll(".hero-dot");
  let idx = 0;
  const show = (next) => {
    slideEls[idx]?.classList.remove("active");
    dotEls[idx]?.classList.remove("active");
    idx = (next + slideEls.length) % slideEls.length;
    slideEls[idx]?.classList.add("active");
    dotEls[idx]?.classList.add("active");
  };
  dotEls.forEach((d, i) => (d.onclick = () => show(i)));
  clearInterval(window.__heroTimer);
  window.__heroTimer = setInterval(() => show(idx + 1), 4500);
}

function renderProjectInfo(data) {
  const p = data.project;
  document.getElementById("projTitle").textContent = p.name;
  document.getElementById("projDescription").textContent = p.description;
  const rows = [
    ["Developer", p.builder], ["Locality", p.locality],
    ["Property Type", p.propertyType], ["Status", p.status],
    ["Configurations", p.configurations], ["Possession", p.possession]
  ];
  document.getElementById("projectInfoGrid").innerHTML = rows.map(([k, v]) =>
    `<div class="highlight-item"><span>${k}</span><strong>${v}</strong></div>`
  ).join("");
  document.getElementById("legalInfoBox").innerHTML =
    `<strong>RERA & Approvals:</strong> ${p.rera} — ${p.approvals}`;
}

function renderSampleFlats(data) {
  const container = document.getElementById("sampleFlatsEditorial");
  container.innerHTML = data.flats.map((f, i) => {
    const fallback = DEFAULT_DATA.flats[i] || DEFAULT_DATA.flats[0];
    const mainImg = f.image && f.image.startsWith("http") || (f.image && f.image.startsWith("data:")) ? f.image : fallback.image;
    const thumbs = fallback.thumbs || [];
    const waText = `Enquiring about ${f.config} at ${data.project.name}. Please share latest price.`;
    return `
      <article class="flat-showcase ${i % 2 === 1 ? "reverse" : ""}">
        <div class="flat-media">
          <img class="flat-media-main" src="${mainImg}" alt="${f.title}" data-caption="${f.title} — Representative Interior" />
          <div class="flat-thumbs">
            ${thumbs.map((t, ti) => `<img src="${t}" alt="${f.config} detail ${ti + 1}" data-caption="${f.config} Interior View ${ti + 1} (Representative)" />`).join("")}
          </div>
        </div>
        <div class="flat-info">
          <span class="eyebrow">${f.config} SAMPLE RESIDENCE</span>
          <h3 class="flat-config">${f.title}</h3>
          <div class="flat-price">${f.priceText}</div>
          <p>${f.rooms}</p>
          <ul class="flat-specs">
            <li><span>Carpet Area</span><strong>${f.carpetArea}</strong></li>
            <li><span>Availability</span><strong>${f.availability}</strong></li>
          </ul>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <a class="btn btn-gold btn-sm" target="_blank" rel="noopener" href="${buildWhatsAppUrl(data.contact.whatsapp, waText)}">Request Price</a>
            <a class="btn btn-outline-dark btn-sm" href="#floor-plans">View Floor Plan</a>
          </div>
          <small class="flat-note">*Representative sample photography for demo showcase.</small>
        </div>
      </article>`;
  }).join("");
}

function renderGallery(data) {
  const tabsEl = document.getElementById("galleryTabs");
  const trackEl = document.getElementById("carouselTrack");
  let activeCat = GALLERY_CATEGORIES[0];

  const drawSlides = () => {
    const items = (data.gallery && data.gallery[activeCat] && data.gallery[activeCat].length)
      ? data.gallery[activeCat]
      : (DEFAULT_DATA.gallery[activeCat] || []);
    trackEl.innerHTML = items.map((item) => `
      <figure class="carousel-slide">
        <img src="${item.src}" alt="${item.caption}" data-caption="${item.caption}" />
        <figcaption>${item.caption}</figcaption>
      </figure>
    `).join("");
  };

  tabsEl.innerHTML = GALLERY_CATEGORIES.map((cat) =>
    `<button class="tab-btn ${cat === activeCat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
  ).join("");
  tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      tabsEl.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      drawSlides();
    });
  });
  drawSlides();

  document.getElementById("carouselPrev").onclick = () => trackEl.scrollBy({ left: -460, behavior: "smooth" });
  document.getElementById("carouselNext").onclick = () => trackEl.scrollBy({ left: 460, behavior: "smooth" });
}

function renderFloorPlans(data) {
  document.getElementById("floorPlansGrid").innerHTML = data.flats.map((f, i) => {
    const planSrc = (f.floorPlan && (f.floorPlan.startsWith("http") || f.floorPlan.startsWith("data:")))
      ? f.floorPlan : DEFAULT_DATA.flats[i].floorPlan;
    return `
      <div class="plan-panel">
        <img src="${planSrc}" alt="${f.config} Layout" data-caption="${f.config} Floor Plan (Demo)" />
        <div class="plan-meta">
          <div><h3>${f.config} Layout</h3><small style="color:#6E655B;">Carpet Area: ${f.carpetArea}</small></div>
          <a class="btn btn-gold btn-sm" href="${planSrc}" target="_blank" rel="noopener">Open Plan</a>
        </div>
      </div>`;
  }).join("");
}

function renderAmenitiesAndPricing(data) {
  document.getElementById("amenitiesGrid").innerHTML = data.amenities
    .filter((a) => a.enabled)
    .map((a) => `<div class="amenity-cell"><span class="amenity-dot"></span><span>${a.name}</span></div>`).join("");

  document.getElementById("pricingGrid").innerHTML = data.flats.map((f) => `
    <div class="price-panel">
      <span class="eyebrow">${f.config}</span>
      <h3>${f.title}</h3>
      <div class="price-fig">${f.priceText}</div>
      <p>Carpet Area: <strong>${f.carpetArea}</strong></p>
      <p>Availability: <strong>${f.availability}</strong></p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px;">
        <a class="btn btn-gold btn-sm" target="_blank" rel="noopener" href="${buildWhatsAppUrl(data.contact.whatsapp, `Request Latest Price for ${f.config} at ${data.project.name}`)}">Request Latest Price</a>
        <a class="btn btn-outline-dark btn-sm" target="_blank" rel="noopener" href="${buildWhatsAppUrl(data.contact.whatsapp, `Check Availability & Payment Plan for ${f.config} at ${data.project.name}`)}">Payment Plan</a>
      </div>
    </div>
  `).join("");
}

function renderLocationAndProgress(data) {
  document.getElementById("mapLocality").textContent = data.project.locality;
  document.getElementById("landmarksList").innerHTML = data.landmarks.map((l) => `<div class="landmark-item">${l}</div>`).join("");
  document.getElementById("requestLocationBtn").onclick = () => {
    window.open(buildWhatsAppUrl(data.contact.whatsapp, `Please share the exact site location for ${data.project.name} after my enquiry.`), "_blank", "noopener");
  };

  document.getElementById("constructionGrid").innerHTML = data.construction.map((c) => `
    <article class="progress-item">
      <img src="${c.src}" alt="${c.stage}" data-caption="${c.stage} (${c.date})" />
      <div class="progress-meta"><small>${c.date}</small><h3>${c.stage}</h3><p style="color:#6E655B;font-size:14px;">${c.caption}</p></div>
    </article>
  `).join("");

  document.getElementById("faqList").innerHTML = data.faqs.map(([q, a]) =>
    `<div class="faq-item"><strong>${q}</strong><p>${a}</p></div>`
  ).join("");

  document.getElementById("contactStrip").innerHTML =
    `<div><strong>Direct Phone:</strong> ${data.contact.phone}</div><div><strong>Email:</strong> ${data.contact.email}</div>`;

  document.getElementById("footerGrid").innerHTML = `
    <div><h3>${data.project.name}</h3><p>${data.project.locality}</p><p style="font-size:12px;margin-top:8px;">${data.project.rera}</p></div>
    <div><strong>Residences</strong><a href="#sample-flats">1 BHK Homes</a><a href="#sample-flats">2 BHK Homes</a><a href="#floor-plans">Floor Plans</a></div>
    <div><strong>Connect</strong><a href="#site-visit">Book Site Visit</a><a target="_blank" rel="noopener" href="${buildWhatsAppUrl(data.contact.whatsapp, `Hello ${data.project.name}`)}">WhatsApp Enquiry</a><span style="display:block;margin-top:8px;">${data.contact.phone}</span></div>
  `;
}

function bindLightbox() {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  document.addEventListener("click", (e) => {
    if (e.target.matches("img[data-caption]")) {
      img.src = e.target.src;
      img.classList.remove("zoomed");
      cap.textContent = e.target.dataset.caption;
      lb.classList.remove("hidden");
    }
  });
  img.addEventListener("dblclick", () => img.classList.toggle("zoomed"));
  document.getElementById("lightboxClose").onclick = () => lb.classList.add("hidden");
}

function bindLeadForm(data) {
  const form = document.getElementById("siteVisitForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const lead = {
      id: generateEnquiryId(), type: "Site Visit", name: fd.get("name").trim(),
      mobile: fd.get("mobile").trim(), whatsapp: fd.get("whatsapp").trim(),
      config: fd.get("config"), date: fd.get("date"), time: fd.get("time"),
      visitors: fd.get("visitors"), notes: fd.get("notes").trim(),
      status: "New", createdAt: new Date().toISOString()
    };
    data.leads.unshift(lead);
    saveDemoData(data);

    const waMsg = [
      "NEW SITE VISIT REQUEST", `Enquiry ID: ${lead.id}`,
      `Customer name: ${lead.name}`, `Mobile number: ${lead.mobile}`,
      `WhatsApp number: ${lead.whatsapp}`, `Interested configuration: ${lead.config}`,
      `Preferred date: ${lead.date}`, `Preferred time: ${lead.time}`,
      `Number of visitors: ${lead.visitors}`, `Additional requirements: ${lead.notes || "None"}`
    ].join("\n");

    const box = document.getElementById("visitConfirmation");
    box.classList.remove("hidden");
    box.innerHTML = `<strong>Enquiry ${lead.id} saved locally.</strong> Tap below to send your appointment request via WhatsApp:<div style="margin-top:12px;"><a class="btn btn-gold btn-sm" target="_blank" rel="noopener" href="${buildWhatsAppUrl(data.contact.whatsapp, waMsg)}">Send on WhatsApp</a></div>`;
    form.reset();
  });
}

function bindWidgets(data) {
  const modal = document.getElementById("widgetModal");
  const title = document.getElementById("widgetTitle");
  const body = document.getElementById("widgetBody");
  document.getElementById("widgetClose").onclick = () => modal.classList.add("hidden");

  document.querySelectorAll("[data-widget]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.widget;
      modal.classList.remove("hidden");
      if (mode === "emi") {
        title.textContent = "Home Loan EMI Calculator";
        body.innerHTML = `
          <label>Property Price (₹)<input id="emiPrice" type="number" value="5000000" /></label>
          <label>Down Payment (₹)<input id="emiDown" type="number" value="1000000" /></label>
          <label>Interest Rate (% p.a.)<input id="emiRate" type="number" step="0.1" value="8.5" /></label>
          <label>Tenure (Years)<input id="emiYears" type="number" value="20" /></label>
          <p id="emiResult" style="margin-top:10px;font-weight:600;color:#8C6A3F;"></p>
          <small style="color:#6E655B;">Estimates only; actual terms depend on the lender.</small>`;
        const calc = () => {
          const p = Math.max(0, (+emiPrice.value || 0) - (+emiDown.value || 0));
          const r = (+emiRate.value || 0) / 1200;
          const n = (+emiYears.value || 1) * 12;
          const emi = r ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
          emiResult.textContent = `Est. EMI: ₹${Math.round(emi).toLocaleString("en-IN")}/month`;
        };
        body.querySelectorAll("input").forEach((i) => i.addEventListener("input", calc));
        calc();
      } else {
        title.textContent = mode === "callback" ? "Request Callback" : "Get Latest Price";
        body.innerHTML = `
          <form id="quickLeadForm">
            <input name="name" required placeholder="Full Name" />
            <input name="mobile" required placeholder="Mobile Number" />
            <input name="slot" placeholder="Preferred Time" />
            <select name="config"><option>1 BHK</option><option>2 BHK</option></select>
            <button class="btn btn-gold btn-block" type="submit">Continue to WhatsApp</button>
          </form>`;
        body.querySelector("#quickLeadForm").onsubmit = (ev) => {
          ev.preventDefault();
          const fd = new FormData(ev.target);
          const id = generateEnquiryId();
          data.leads.unshift({ id, type: mode.toUpperCase(), name: fd.get("name"), mobile: fd.get("mobile"), config: fd.get("config"), notes: fd.get("slot"), status: "New", createdAt: new Date().toISOString() });
          saveDemoData(data);
          window.open(buildWhatsAppUrl(data.contact.whatsapp, `${mode.toUpperCase()} (${id}): ${fd.get("name")} (${fd.get("mobile")}) for ${fd.get("config")}`), "_blank", "noopener");
          modal.classList.add("hidden");
        };
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const data = loadDemoData();
  bindHeaderScroll();
  renderHero(data);
  renderProjectInfo(data);
  renderSampleFlats(data);
  renderGallery(data);
  renderFloorPlans(data);
  renderAmenitiesAndPricing(data);
  renderLocationAndProgress(data);
  bindLightbox();
  bindLeadForm(data);
  bindWidgets(data);
});