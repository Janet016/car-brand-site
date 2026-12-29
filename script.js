/* ============================================================
   ADEYEMI PERFORMANCE & AUTO — Interactions & Site Config
   Edit SITE_CONFIG below to update contact details site-wide.
   ============================================================ */

const SITE_CONFIG = {
  brandName: "Adeyemi Performance & Auto",
  shortName: "ADEYEMI",
  city: "Your City",
  phoneDisplay: "+44 7000 000000",
  phoneHref: "+447000000000",      // used in tel: links
  whatsappNumber: "447000000000",  // international format, digits only (no + or spaces)
  email: "service@adeyemiperformance.com",
  addressLine1: "Unit 12, Precision Industrial Park",
  addressLine2: "Your City, Postcode",
  get addressFull() { return `${this.addressLine1}, ${this.addressLine2}`; },
  hoursShort: "MON–SAT · 8:00–18:00",
  currency: "£",                   // change to "$", "₦", "€" etc. if needed
  hours: [
    ["Mon – Fri", "08:00 – 18:00"],
    ["Saturday", "08:00 – 15:00"],
    ["Sunday", "Closed"],
  ],
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Apply SITE_CONFIG across the page ---------- */
$$('[data-cfg]').forEach((el) => {
  const key = el.dataset.cfg;
  if (SITE_CONFIG[key] !== undefined) el.textContent = SITE_CONFIG[key];
});
$$('[data-phone-link]').forEach((a) => { a.href = `tel:${SITE_CONFIG.phoneHref}`; });
$$('[data-email-link]').forEach((a) => { a.href = `mailto:${SITE_CONFIG.email}`; });
$$('[data-wa-link]').forEach((a) => { a.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`; });
document.title = `${SITE_CONFIG.brandName} — Servicing, Repair & Tuning`;

const hoursList = $("#hoursList");
hoursList.innerHTML = SITE_CONFIG.hours
  .map(([day, time]) => `<div><span>${day}</span><span>${time}</span></div>`)
  .join("");

/* ---------- Nav & Mobile menu ---------- */
const nav = $("#nav");
const updateNav = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
updateNav();
window.addEventListener("scroll", updateNav, { passive: true });

const menuToggle = $("#menuToggle");
const mobileMenu = $("#mobileMenu");
function closeMenu() {
  mobileMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  document.body.style.overflow = "";
}
menuToggle.addEventListener("click", () => {
  if (menuToggle.getAttribute("aria-expanded") === "true") return closeMenu();
  mobileMenu.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close menu");
  document.body.style.overflow = "hidden";
});
$$("a", mobileMenu).forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !mobileMenu.hidden) closeMenu();
});

/* ---------- Scroll reveals ---------- */
const reveals = $$(".reveal");
if (reducedMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );
  reveals.forEach((el) => observer.observe(el));
}

/* ---------- Telemetry bench visual ---------- */
const gaugeArc = $("#gaugeArc");
const teleBhp = $("#teleBhp");
const teleLog = $("#teleLog");
const barFills = $$("#teleBars em");
const barLabels = $$("#teleBars b");
const rerunBtn = $("#rerunBench");
let benchToken = 0;

async function runBench() {
  const token = ++benchToken;
  const targetBhp = 412;
  const values = ["96°C", "1.4 BAR", "+8.5°", "11.8 λ"];
  if (reducedMotion) {
    gaugeArc.style.strokeDashoffset = "95";
    teleBhp.textContent = targetBhp;
    return;
  }
  teleLog.textContent = "LOG: SPOOLING & LOGGING SAMPLES…";
  gaugeArc.style.strokeDashoffset = "235";
  barFills.forEach((b) => (b.style.width = "8%"));
  await wait(120);
  if (token !== benchToken) return;

  // Count up BHP
  const start = performance.now();
  const duration = 1150;
  function tick(now) {
    if (token !== benchToken) return;
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    teleBhp.textContent = Math.round(targetBhp * eased);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  barFills.forEach((b) => (b.style.width = "100%"));
  gaugeArc.style.strokeDashoffset = "92";
  for (let i = 0; i < barLabels.length; i++) {
    await wait(240);
    if (token !== benchToken) return;
    barLabels[i].textContent = values[i];
    barFills[i].style.width = ["62%", "74%", "58%", "80%"][i];
  }
  await wait(400);
  if (token !== benchToken) return;
  teleLog.textContent = "LOG: CALIBRATION VERIFIED · NO DTC CODES";
}
rerunBtn.addEventListener("click", runBench);

/* ---------- Estimator data ---------- */
const vehicles = {
  coupe: { label: "Sports coupe", short: "COUPE", mult: 1.0, note: "Rear-biased chassis & brake checks" },
  saloon: { label: "Performance saloon", short: "SALOON", mult: 1.06, note: "AWD/RWD drivetrain & transfer case checks" },
  hatch: { label: "Hot hatch", short: "HATCH", mult: 0.88, note: "Front diff / torque steer & bush wear checks" },
  suv: { label: "SUV / 4x4", short: "SUV", mult: 1.28, note: "Heavy-vehicle brake thermal & air-suspension checks" },
  classic: { label: "Modern classic", short: "CLASSIC", mult: 1.1, note: "Age-related rubber, fuel & wiring inspections" },
};

const jobs = {
  service: {
    label: "Major service", bookingService: "Servicing & Maintenance", base: [480, 750], time: "1 day",
    scope: (v) => [
      `Full synthetic oil & OEM/OE filter pack for ${v.label.toLowerCase()}`,
      "Air, cabin & fuel filters inspected or replaced as needed",
      `${v.note} + brake fluid moisture test`,
      "Manufacturer service schedule reset & digital health report",
    ],
  },
  diagnostics: {
    label: "Diagnostics", bookingService: "Diagnostics & Fault Finding", base: [75, 180], time: "2–4 hours (ext. testing by quote)",
    scope: (v) => [
      `Dealer-level full-system fault scan tailored to ${v.label.toLowerCase()} systems`,
      "Live data logging on a road test to catch the fault in action",
      v.short === "CLASSIC" ? "Compatibility check for pre-OBD2 / early ECU protocols" : "Wiring, voltage drop & sensor signal checks",
      "Written fault report with fixed-price repair options before work",
    ],
  },
  brakes: {
    label: "Brakes & chassis", bookingService: "Brakes & Suspension", base: [650, 1850], time: "1–2 days",
    scope: (v) => [
      `Upgraded discs, performance pads & braided lines for ${v.label.toLowerCase()}`,
      "Geometry & wear inspection: bushings, mounts, arms and bearings",
      `${v.note} included in setup`,
      "Four-wheel alignment & road test, plus bedding-in guidance",
    ],
  },
  stage1: {
    label: "Stage 1", bookingService: "ECU Tuning & Performance", base: [420, 695], time: "Same day",
    scope: (v) => [
      "Pre-tune engine health check: compression basics, plugs, coils & leak test",
      `Bespoke ECU calibration written for your ${v.label.toLowerCase()} & fuel quality`,
      "Rev-limit, boost & thermal protections checked — no fault codes masked",
      "Before/after data logs & road test on real roads (or dyno run by arrangement)",
    ],
  },
  stage2: {
    label: "Stage 2", bookingService: "ECU Tuning & Performance", base: [950, 2100], time: "1–3 days",
    scope: (v) => [
      "Hardware package spec: intake, intercooler & downpipe/upgraded fuelling",
      "Stage 1/Stage 2 calibration matched to the fitted hardware",
      `${v.short === "SUV" ? "Cooling & heat-soak management for heavier vehicle weight" : "Thermal management & charge temperature targets"}`,
      "Post-build leak, torque & log verification + aftercare schedule",
    ],
  },
  inspection: {
    label: "Pre-purchase check", bookingService: "Pre-Purchase Inspection", base: [160, 320], time: "2–3 hours",
    scope: (v) => [
      `80+ point mechanical & body inspection specific to ${v.label.toLowerCase()}`,
      "Paint depth / accident repair checks & full fault-history code scan",
      `${v.note} and wear-item measurements (tyres, discs, clutch wear)`,
      "Photo report with estimated upcoming costs & an honest buy/walk verdict",
    ],
  },
};

let currentVehicle = "coupe";
let currentJob = "service";
let lastEstimate = null;

function formatMoney(n) {
  return `${SITE_CONFIG.currency}${Math.round(n / 10) * 10}`;
}

function updateEstimate() {
  const v = vehicles[currentVehicle];
  const j = jobs[currentJob];
  const low = j.base[0] * v.mult;
  const high = j.base[1] * v.mult;
  const rangeText = `${formatMoney(low)}–${formatMoney(high)}`;

  $("#estCode").textContent = `PKG · ${v.short} · ${j.label.toUpperCase()}`;
  $("#estTitle").textContent = `${v.label} — ${j.label}`;
  $("#estScope").innerHTML = j.scope(v).map((item) => `<li>${item}</li>`).join("");
  $("#estTime").textContent = j.time;
  $("#estPrice").textContent = rangeText;

  lastEstimate = {
    bookingService: j.bookingService,
    summary: `${v.label} — ${j.label} (indicative range ${rangeText}, typical bay time: ${j.time})`,
  };
}

$$("#vehicleOptions .est-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#vehicleOptions .est-opt").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentVehicle = btn.dataset.vehicle;
    updateEstimate();
  });
});
$$("#serviceOptions .est-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#serviceOptions .est-opt").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentJob = btn.dataset.job;
    updateEstimate();
  });
});
updateEstimate();

/* ---------- Prefill booking form ---------- */
const bService = $("#bService");
const bNotes = $("#bNotes");
const bookingSection = $("#booking");
const bookingNote = $("#bookingNote");

function prefillAndScroll(service, noteText) {
  // Match select option (case-insensitive fallback)
  const options = [...bService.options];
  const match = options.find((o) => o.value.toLowerCase() === service.toLowerCase()) || options[0];
  bService.value = match.value;
  if (noteText) bNotes.value = noteText;
  bookingNote.textContent = "SERVICE PRE-SELECTED — ADD YOUR DETAILS TO SEND.";
  bookingNote.classList.add("is-success");
  bookingSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
}

$$("[data-book-service]").forEach((btn) => {
  btn.addEventListener("click", () => prefillAndScroll(btn.dataset.bookService));
});

$("#estBookBtn").addEventListener("click", () => {
  if (!lastEstimate) return;
  prefillAndScroll(lastEstimate.bookingService, `Estimate requested: ${lastEstimate.summary}.`);
});

/* ---------- Booking submission (WhatsApp / Email) ---------- */
const bookingForm = $("#bookingForm");
const dateInput = $("#bDate");
if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

function buildMessage() {
  const fd = new FormData(bookingForm);
  const lines = [
    `Hi ${SITE_CONFIG.brandName}, I'd like to book the workshop.`,
    "",
    `Name: ${fd.get("name")}`,
    `Phone: ${fd.get("phone")}`,
    `Vehicle: ${fd.get("vehicle")}`,
    fd.get("reg") ? `Reg / VIN: ${fd.get("reg")}` : null,
    `Service: ${fd.get("service")}`,
    fd.get("date") ? `Preferred date: ${fd.get("date")}` : null,
    fd.get("notes") ? `\nNotes: ${fd.get("notes")}` : null,
  ].filter(Boolean);
  return lines.join("\n");
}

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const text = encodeURIComponent(buildMessage());
  const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
  window.open(url, "_blank", "noopener");
  bookingNote.textContent = "OPENING WHATSAPP WITH YOUR BOOKING DETAILS…";
  bookingNote.classList.add("is-success");
});

$("#sendEmailBtn").addEventListener("click", () => {
  if (!bookingForm.reportValidity()) return;
  const subject = encodeURIComponent(`Booking request — ${$("#bVehicle").value} (${$("#bService").value})`);
  const body = encodeURIComponent(buildMessage());
  window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  bookingNote.textContent = "YOUR EMAIL APP SHOULD OPEN WITH THE BOOKING READY TO SEND.";
  bookingNote.classList.add("is-success");
});

/* ---------- FAQ accordion ---------- */
$$(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.contains("is-open");
    $$(".faq-item").forEach((other) => {
      other.classList.remove("is-open");
      $(".faq-q", other).setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

/* ---------- Footer year ---------- */
$("#year").textContent = new Date().getFullYear();
