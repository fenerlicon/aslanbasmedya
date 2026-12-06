"use strict";
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-navigation");
function closeMenu() {
  if (!menuButton || !navigation) return;
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Menüyü aç");
}
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  navigation.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
});
navigation?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton?.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 801px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});
const panelTabs = [...document.querySelectorAll('[role="tab"]')];
function selectPanel(tab, focus = false) {
  panelTabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden =
      !selected;
  });
  if (focus) tab.focus();
}
panelTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectPanel(tab));
  tab.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (index + 1) % panelTabs.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index + panelTabs.length - 1) % panelTabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = panelTabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectPanel(panelTabs[next], true);
    }
  });
});
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.hidden = false;
  document.querySelector(".contact-nojs")?.setAttribute("hidden", "");
  document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      contactForm.elements.service.value = link.dataset.service;
    });
  });
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const message = [
      "Merhaba Aslanbaş Medya,",
      `Ben ${String(data.get("name")).trim()}.`,
      `İlgilendiğim hizmet: ${data.get("service")}.`,
      String(data.get("message")).trim(),
    ].join("\n");
    const url = `https://wa.me/905370428647?text=${encodeURIComponent(message)}`;
    const draft = window.open(url, "_blank");
    if (draft) draft.opener = null;
    const status = contactForm.querySelector(".form-status");
    status.replaceChildren();
    status.append(
      document.createTextNode(
        draft
          ? "WhatsApp taslağınız açıldı. Mesajı oradan düzenleyip gönderebilirsiniz. "
          : "Yeni pencere açılamadı. Taslağınızı aşağıdaki bağlantıdan açabilirsiniz. ",
      ),
    );
    const fallback = document.createElement("a");
    fallback.href = url;
    fallback.target = "_blank";
    fallback.rel = "noopener noreferrer";
    fallback.textContent = "WhatsApp taslağını aç";
    status.append(fallback);
  });
}
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const referenceStrip = document.querySelector('.clients');
const referenceToggle = document.querySelector('.clients-toggle');
if (referenceStrip && referenceToggle) {
  referenceToggle.hidden = false;
  referenceToggle.addEventListener('click', () => {
    const paused = referenceStrip.classList.toggle('is-paused');
    referenceToggle.setAttribute('aria-pressed', String(paused));
    referenceToggle.setAttribute('aria-label', paused ? 'Referans şeridini oynat' : 'Referans şeridini duraklat');
    referenceToggle.textContent = paused ? 'Oynat ▷' : 'Duraklat Ⅱ';
  });
}
