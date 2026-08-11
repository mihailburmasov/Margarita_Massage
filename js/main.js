// Hero video: fade in only once it can actually play, so the (matching)
// poster image is what's visible during the load — no flash of a mismatched frame.
const heroVideo = document.querySelector(".hero__video");
if (heroVideo) {
  const reveal = () => heroVideo.classList.add("is-ready");
  if (heroVideo.readyState >= 3) reveal();
  else heroVideo.addEventListener("canplay", reveal, { once: true });
}

// Buttons that jump to the booking form and preselect a service (e.g. gift
// certificates) — scroll happens natively via the href="#booking" anchor.
const serviceSelect = document.getElementById("service");
if (serviceSelect) {
  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-select-service");
      if ([...serviceSelect.options].some((opt) => opt.value === value)) {
        serviceSelect.value = value;
      }
    });
  });
}

// Nav panel (right-side slide-in menu, all viewport widths)
const navToggle = document.getElementById("navToggle");
const navPanel = document.getElementById("navPanel");
const navOverlay = document.getElementById("navOverlay");
const navClose = document.getElementById("navClose");

if (navToggle && navPanel && navOverlay) {
  const openNav = () => {
    navPanel.classList.add("is-open");
    navOverlay.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
  };
  const closeNav = () => {
    navPanel.classList.remove("is-open");
    navOverlay.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  };

  navToggle.addEventListener("click", () => {
    navPanel.classList.contains("is-open") ? closeNav() : openNav();
  });
  navClose && navClose.addEventListener("click", closeNav);
  navOverlay.addEventListener("click", closeNav);
  navPanel.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });
}

// Reveal-on-scroll (progressive enhancement — elements are visible by
// default in CSS; only hide-then-reveal if we're confident we can reveal
// them again, with a hard timeout so nothing is stuck invisible).
const revealTargets = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((el) => el.classList.add("reveal-armed"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-armed");
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
  );
  revealTargets.forEach((el) => observer.observe(el));

  // Safety net: force-reveal anything still armed after load, in case the
  // observer misses an element (e.g. a programmatic viewport resize).
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.querySelectorAll(".reveal-armed").forEach((el) => {
        el.classList.remove("reveal-armed");
        el.classList.add("is-visible");
      });
    }, 2500);
  });
}

// Cookie banner
const cookieBanner = document.getElementById("cookieBanner");
const cookieAccept = document.getElementById("cookieAccept");
if (cookieBanner && cookieAccept) {
  if (!localStorage.getItem("cookieConsent")) {
    setTimeout(() => cookieBanner.classList.add("is-visible"), 600);
  }
  cookieAccept.addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "1");
    cookieBanner.classList.remove("is-visible");
  });
}

// Per-service "Записаться" buttons -> WhatsApp with prefilled message
document.querySelectorAll("[data-wa-service]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const service = btn.getAttribute("data-wa-service");
    const message = `Здравствуйте! Хочу записаться на «${service}». Подскажите, пожалуйста, стоимость и свободное время.`;
    window.open(whatsappLink(message), "_blank", "noopener");
  });
});

// Booking form -> builds a prefilled WhatsApp message
const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(bookingForm);
    const honeypot = data.get("website");
    if (honeypot) {
      // Likely a bot: silently drop, no feedback that would help it adapt.
      return;
    }

    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const service = (data.get("service") || "").toString().trim();
    const comment = (data.get("comment") || "").toString().trim();
    const consent = data.get("consent");

    if (!name || !phone) {
      formStatus.textContent = "Пожалуйста, укажите имя и телефон.";
      formStatus.setAttribute("data-state", "error");
      return;
    }
    if (!consent) {
      formStatus.textContent = "Нужно согласие на обработку персональных данных.";
      formStatus.setAttribute("data-state", "error");
      return;
    }

    let message = `Здравствуйте! Хочу записаться на массаж.\nИмя: ${name}\nТелефон: ${phone}\nУслуга: ${service}`;
    if (comment) message += `\nКомментарий: ${comment}`;

    formStatus.textContent = "Открываем WhatsApp с вашей заявкой…";
    formStatus.setAttribute("data-state", "ok");
    window.open(whatsappLink(message), "_blank", "noopener");
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
