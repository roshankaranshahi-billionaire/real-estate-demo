const STORAGE_KEY = "rra_real_estate_demo_v1";
const STATUSES = ["New", "Contacted", "Site Visit Scheduled", "Site Visit Completed", "Converted", "Closed"];
const CATEGORIES = [
  "Building Exterior", "1 BHK Interiors", "2 BHK Interiors", "Living Room",
  "Bedrooms", "Kitchen", "Bathrooms", "Balcony", "Amenities", "Construction Progress"
];

function getData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || {};
}
function setData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderKpis(leads) {
  const today = new Date().toISOString().slice(0, 10);
  const stats = [
    ["Total Enquiries", leads.length],
    ["Today's Enquiries", leads.filter((l) => (l.createdAt || "").startsWith(today)).length],
    ["1 BHK Leads", leads.filter((l) => l.config === "1 BHK").length],
    ["2 BHK Leads", leads.filter((l) => l.config === "2 BHK").length],
    ["Site Visits", leads.filter((l) => l.type === "Site Visit").length],
    ["Pending Callbacks", leads.filter((l) => l.type === "CALLBACK" && l.status === "New").length],
    ["Visits Completed", leads.filter((l) => l.status === "Site Visit Completed").length],
    ["Converted", leads.filter((l) => l.status === "Converted").length]
  ];
  document.getElementById("leadKpis").innerHTML = stats.map(([k, v]) => `<div class="kpi"><span>${k}</span><strong>${v}</strong></div>`).join("");
}

function bindProjectForm(data) {
  const p = data.project || {};
  const c = data.contact || {};
  const form = document.getElementById("projectForm");
  const fields = [
    ["name", "Project Name", p.name], ["builder", "Builder Name", p.builder],
    ["locality", "General Locality", p.locality], ["status", "Construction Status", p.status],
    ["possession", "Possession Info", p.possession], ["rera", "RERA / Approvals", p.rera],
    ["whatsapp", "Builder WhatsApp (digits)", c.whatsapp], ["phone", "Phone", c.phone],
    ["email", "Email", c.email], ["description", "Project Description", p.description]
  ];
  form.innerHTML = fields.map(([k, lbl, val]) => `<label>${lbl}<input name="${k}" value="${val || ""}" /></label>`).join("") +
    `<div style="grid-column:1/-1;"><button type="submit">Save Project Settings</button></div>`;

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    data.project = { ...data.project, name: fd.get("name"), builder: fd.get("builder"), locality: fd.get("locality"), status: fd.get("status"), possession: fd.get("possession"), rera: fd.get("rera"), description: fd.get("description") };
    data.contact = { ...data.contact, whatsapp: fd.get("whatsapp"), phone: fd.get("phone"), email: fd.get("email") };
    setData(data);
    alert("Saved to local demo storage.");
  };
}

function bindFlatsForm(data) {
  const form = document.getElementById("flatsForm");
  form.innerHTML = (data.flats || []).map((f, i) => `
    <fieldset style="border:1px solid #ddd6cb;padding:12px;border-radius:8px;display:grid;gap:8px;">
      <legend>${f.config} Details</legend>
      <label>Carpet Area<input data-idx="${i}" data-k="carpetArea" value="${f.carpetArea || ""}" /></label>
      <label>Price Text<input data-idx="${i}" data-k="priceText" value="${f.priceText || ""}" /></label>
      <label>Availability<input data-idx="${i}" data-k="availability" value="${f.availability || ""}" /></label>
    </fieldset>
  `).join("") + `<div style="grid-column:1/-1;"><button type="submit">Save Flat Details</button></div>`;

  form.onsubmit = (e) => {
    e.preventDefault();
    form.querySelectorAll("input[data-idx]").forEach((inp) => {
      data.flats[+inp.dataset.idx][inp.dataset.k] = inp.value;
    });
    setData(data);
    alert("Flat details updated.");
  };
}

function bindAmenitiesEditor(data) {
  const wrap = document.getElementById("amenitiesEditor");
  wrap.innerHTML = (data.amenities || []).map((a, i) =>
    `<label style="flex-direction:row;align-items:center;gap:8px;"><input type="checkbox" data-i="${i}" ${a.enabled ? "checked" : ""} /> ${a.name}</label>`
  ).join("");
  wrap.onchange = (e) => {
    if (e.target.matches("input[type=checkbox]")) {
      data.amenities[+e.target.dataset.i].enabled = e.target.checked;
      setData(data);
    }
  };
}

function bindUpload(data) {
  const sel = document.getElementById("uploadCategory");
  sel.innerHTML = CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join("");
  const fileInput = document.getElementById("uploadFile");
  const dropzone = document.getElementById("dropzone");
  const preview = document.getElementById("uploadPreview");

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const cat = sel.value;
      const caption = document.getElementById("uploadCaption").value.trim() || file.name;
      data.gallery = data.gallery || {};
      data.gallery[cat] = data.gallery[cat] || [];
      data.gallery[cat].unshift({ src: reader.result, caption });
      setData(data);
      preview.innerHTML = `<img src="${reader.result}" alt="${caption}" />`;
    };
    reader.readAsDataURL(file);
  };

  dropzone.onclick = () => fileInput.click();
  fileInput.onchange = () => handleFile(fileInput.files[0]);
  dropzone.ondragover = (e) => e.preventDefault();
  dropzone.ondrop = (e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); };
}

function bindLeadsTable(data) {
  const leads = data.leads || [];
  renderKpis(leads);
  const tbody = document.getElementById("leadsTableBody");
  const search = document.getElementById("leadSearch");
  const cfgFilter = document.getElementById("leadConfigFilter");

  const draw = () => {
    const q = search.value.trim().toLowerCase();
    const cfg = cfgFilter.value;
    const rows = leads.filter((l) =>
      (!cfg || l.config === cfg) &&
      (!q || JSON.stringify(l).toLowerCase().includes(q))
    );
    tbody.innerHTML = rows.map((l) => `
      <tr>
        <td>${l.id}</td><td>${l.type}</td><td>${l.name}</td><td>${l.mobile}</td>
        <td>${l.config || "-"}</td><td>${l.date || l.notes || "-"}</td>
        <td>
          <select data-id="${l.id}">
            ${STATUSES.map((s) => `<option ${l.status === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </td>
      </tr>
    `).join("") || `<tr><td colspan="7">No enquiries yet.</td></tr>`;

    tbody.querySelectorAll("select").forEach((sel) => {
      sel.onchange = () => {
        const target = leads.find((x) => x.id === sel.dataset.id);
        if (target) { target.status = sel.value; setData(data); renderKpis(leads); }
      };
    });
  };

  search.oninput = draw;
  cfgFilter.onchange = draw;
  draw();

  document.getElementById("exportCsvBtn").onclick = () => {
    const headers = ["ID,Type,Name,Mobile,Config,Date,Status"];
    const lines = leads.map((l) => [l.id, l.type, l.name, l.mobile, l.config, l.date || "", l.status].map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(","));
    const blob = new Blob([headers.concat(lines).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "enquiries-demo.csv";
    a.click();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const data = getData();
  bindProjectForm(data);
  bindFlatsForm(data);
  bindAmenitiesEditor(data);
  bindUpload(data);
  bindLeadsTable(data);
});