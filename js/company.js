/**
 * Single source of truth for business facts.
 * Every place these facts appear on the site should read from here
 * (via data-company="key" spans) rather than being retyped.
 */
const COMPANY = {
  brand: "Массаж для Вас",
  master: "Маргарита",
  phoneDisplay: "+7 965 645 76 49",
  phoneHref: "tel:+79656457649",
  whatsappNumber: "79656457649",
  instagramUrl: "https://www.instagram.com/massazh_dlya_vas15/",
  instagramHandle: "@massazh_dlya_vas15",
  city: "Уфа",
  address: "г. Уфа, ул. Рихарда Зорге, 15/3",
  addressNote: "вход слева от первого подъезда",
  mapsUrl: "https://yandex.ru/maps/?text=" + encodeURIComponent("Уфа, Рихарда Зорге 15/3"),
};

function whatsappLink(message) {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function populateCompanyFacts() {
  document.querySelectorAll("[data-company]").forEach((el) => {
    const key = el.getAttribute("data-company");
    if (key === "phoneHref" || key === "instagramUrl") {
      el.setAttribute("href", COMPANY[key]);
    } else if (COMPANY[key] !== undefined) {
      el.textContent = COMPANY[key];
    }
  });
  document.querySelectorAll("[data-company-href]").forEach((el) => {
    const key = el.getAttribute("data-company-href");
    if (COMPANY[key]) el.setAttribute("href", COMPANY[key]);
  });
}

document.addEventListener("DOMContentLoaded", populateCompanyFacts);
