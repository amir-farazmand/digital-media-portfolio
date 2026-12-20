const mail = {
  de: {
    subject: "Anfrage: Werkstudent / Teilzeit – Digital Media Systems",
    body: "Guten Tag Herr Farazmand,\n\nIhr Profil und Portfolio im Bereich Digital Media Systems hat unser Interesse geweckt. Hätten Sie Zeit für ein kurzes Kennenlernen bezüglich einer möglichen Teilzeit- oder Werkstudentenstelle?\n\nMit freundlichen Grüßen\n[Name / Unternehmen]"
  },
  en: {
    subject: "Inquiry: Working Student / Part-Time – Digital Media Systems",
    body: "Hello Amirhossein,\n\nWe came across your Digital Media Systems profile and would love to schedule a brief chat regarding a potential part-time or working student role.\n\nBest regards,\n[Name / Company]"
  }
};

function setLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  document.querySelectorAll(`[data-${lang}]`).forEach((el) => { el.innerHTML = el.dataset[lang]; });

  const chip = document.getElementById("emailChip");
  if (chip) {
    const { subject, body } = mail[lang] || mail.de;
    chip.href = `mailto:amirfarazmand@icloud.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}

document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
document.getElementById("printBtn")?.addEventListener("click", () => window.print());
setLang("de");
