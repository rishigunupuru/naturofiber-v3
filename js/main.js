"use strict";
const $ = (selector) => document.querySelector(selector);
const params = new URLSearchParams(location.search);
// Keep the GitHub Pages preview out of search results. The company domain is indexed.
if (location.hostname.endsWith(".github.io") && !$('meta[name="robots"]')) {
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex,nofollow";
  document.head.append(robots);
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// Navigation disclosure, with keyboard focus returned to the trigger on Escape.
const menu = $("#menu");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  $("#nav").classList.toggle("open", open);
}
menu.addEventListener("click", () => {
  const open = !$("#nav").classList.contains("open");
  toggleMenu(open);
  if (open) $("#nav a").focus();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
for (const event of ["click", "focusin"])
  document.addEventListener(event, (e) => {
    if (!e.target.closest("header")) toggleMenu(false);
  });
matchMedia("(max-width:920px)").addEventListener("change", () => toggleMenu(false));

if ($(".hero")) {
  const slides = [
    ["rebar", "FRP rebars", "Natural fibre reinforcing bars with dark spiral wraps"],
    ["sections", "Structural sections", "Composite box, I and channel sections"],
    ["plates", "Plates & laminates", "Overlapping woven laminate samples"],
  ];
  let current = 0,
    touch;
  const art = $(".mainArt"),
    img = art.querySelector("img"),
    cap = $(".cap");
  const sources = img.srcset;
  async function move(step) {
    current = (current + step + slides.length) % slides.length;
    const [file, label, descr] = slides[current];
    img.srcset = current ? "" : sources;
    img.src = "assets/img/" + file + ".webp";
    img.alt = descr;
    cap.href = "products.html#" + file;
    cap.querySelector("b").textContent = label;
    $(".hero").dataset.slide = file;
    $("#num").textContent = "0" + (current + 1);
    $(".controls i").style.setProperty("--x", 100 * current + "%");
    if (!reduced.matches) {
      await img.decode().catch(() => {});
      if (img.alt === descr)
        img.animate(
          [
            { opacity: 0.4, transform: "translateX(" + step * 12 + "px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 320, easing: "ease-out" },
        );
    }
  }
  $(".controls")
    .querySelectorAll("button")
    .forEach((b, i) => b.addEventListener("click", () => move(i ? 1 : -1)));
  art.addEventListener(
    "touchstart",
    (e) => {
      touch = e.touches[0];
    },
    { passive: true },
  );
  art.addEventListener("touchend", (e) => {
    if (!touch) return;
    const dx = touch.clientX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(touch.clientY - e.changedTouches[0].clientY))
      move(Math.sign(dx));
    touch = null;
  });
}
document.querySelectorAll(".assemble").forEach((button) => {
  button.addEventListener("click", () => {
    const closed = button.closest("figure").classList.toggle("closed");
    button.textContent = closed ? "Separate layers" : "Join layers";
  });
});
if ($("#compare")) {
  const cells = document.querySelectorAll("[data-alt]");
  for (const cell of cells) cell.dataset.steel = cell.textContent;
  $("#compare").addEventListener("change", (e) => {
    $("#other").textContent = e.target.value;
    for (const cell of cells)
      cell.textContent = e.target.selectedIndex ? cell.dataset.alt : cell.dataset.steel;
  });
}
if ($(".catalogue")) {
  const entries = [...document.querySelectorAll(".entry")];
  const filters = [...document.querySelectorAll(".filters button")];
  function showGroup(i) {
    filters.forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
    entries.forEach((entry) => {
      entry.hidden = i > 0 && Number(entry.dataset.group) !== i;
      if (entry.hidden) entry.open = false;
    });
  }
  filters.forEach((b, i) =>
    b.addEventListener("click", () => {
      showGroup(i);
      history.replaceState(null, "", location.pathname);
    }),
  );
  function showHash() {
    const selected = entries.find((entry) => "#" + entry.id === location.hash);
    if (!selected) return;
    showGroup(0);
    selected.open = true;
    selected.scrollIntoView({ behavior: "instant" });
  }
  for (const entry of entries) {
    entry.querySelector("summary").addEventListener("click", () => {
      history.replaceState(null, "", entry.open ? location.pathname : "#" + entry.id);
    });
  }
  window.addEventListener("hashchange", showHash);
  showHash();
}
const dialog = $("dialog");
if (dialog) {
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  document.querySelectorAll(".zoom").forEach(
    (b) =>
      (b.onclick = () => {
        const im = b.querySelector("img");
        dialog.querySelector("img").src = im.src;
        dialog.querySelector("img").alt = im.alt;
        dialog.showModal();
      }),
  );
}
// Paste the Web3Forms access key here to send enquiries straight to the company inbox.
// While it is empty, the form opens the visitor's own email app instead.
const WEB3FORMS_KEY = "";

const form = $("#enquiry");
if (form) {
  const fields = form.elements,
    statusText = $("#status"),
    sendLabel = $("#send"),
    sendButton = sendLabel.closest("button");
  if (WEB3FORMS_KEY) {
    sendLabel.textContent = "Send enquiry";
    $("#how").textContent = "Your details are sent to NaturoFiber by email, through the Web3Forms service.";
  }
  for (const key of ["product", "topic"]) {
    const value = params.get(key);
    if (value && [...fields[key].options].some((o) => o.value === value)) fields[key].value = value;
  }
  const industry = params.get("industry");
  if (["Construction", "Transport", "Aerospace", "Industrial packaging"].includes(industry)) {
    fields.topic.value = "industry";
    fields.message.value = "I’m interested in " + industry.toLowerCase() + " applications. ";
  }
  function syncForm() {
    $("#product").hidden = !["product", "industry"].includes(fields.topic.value);
    fields.message.placeholder =
      {
        product: "Describe the part and how it will be used.",
        research: "Which research question would you like to explore?",
        industry: "Tell us about your application and its requirements.",
        funding: "Tell us about your organisation and area of interest.",
      }[fields.topic.value] || "What would you like to discuss?";
  }
  fields.topic.addEventListener("change", syncForm);
  syncForm();
  form.addEventListener("input", () => {
    statusText.textContent = "";
    fields.message.setCustomValidity("");
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (fields.botcheck.checked) return;
    if (!fields.message.value.trim()) {
      fields.message.setCustomValidity("Enter a message.");
      fields.message.reportValidity();
      return;
    }
    const email = "naturofiberbits@gmail.com";
    const subject =
      fields.topic.selectedOptions[0].textContent +
      (!$("#product").hidden && fields.product.value
        ? " – " + fields.product.selectedOptions[0].textContent
        : "");
    const body = [
      "Dear NaturoFiber team,",
      "",
      fields.message.value.trim(),
      "",
      fields.person.value.trim(),
      fields.org.value.trim(),
      fields.email.value.trim(),
    ]
      .join("\n")
      .trim();
    if (e.submitter?.value === "copy") {
      const draft = "To: " + email + "\nSubject: " + subject + "\n\n" + body;
      try {
        await navigator.clipboard.writeText(draft);
        statusText.textContent = "Draft copied. Paste it into your email app to send it.";
      } catch {
        statusText.textContent = "Select and copy your draft below.";
        const fallback = document.createElement("textarea");
        fallback.value = draft;
        fallback.readOnly = true;
        fallback.setAttribute("aria-label", "Email draft");
        statusText.append(fallback);
        fallback.select();
      }
    } else if (WEB3FORMS_KEY) {
      sendButton.disabled = true;
      statusText.textContent = "Sending…";
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject,
            from_name: "NaturoFiber website",
            name: fields.person.value.trim(),
            email: fields.email.value.trim(),
            organisation: fields.org.value.trim(),
            message: fields.message.value.trim(),
          }),
        });
        const reply = await response.json();
        if (!response.ok || !reply.success) throw new Error("Not sent");
        form.reset();
        syncForm();
        statusText.textContent = "Enquiry sent. Thank you.";
      } catch {
        statusText.textContent = "The enquiry could not be sent. Please email " + email + " instead.";
      }
      sendButton.disabled = false;
    } else {
      statusText.textContent = "Send the draft in your email app. If it did not open, use Copy draft.";
      location.href =
        "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    }
  });
}
