import { additionalServices, certificates, reviews, services, telegram, workImage } from "../data/site.js";
import { showDialog } from "./dialog.js";

const arrow = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';

function serviceDetails(id) {
  const service = services[id];
  showDialog(service.name, '<img alt="" src="' + workImage(service, service.photos[0]) + '"><p>' + service.detail +
    '</p><p><strong>' + service.price + '</strong></p><button class="button solid" data-book="' + id + '">Записаться ' + arrow + '</button>');
}

function showInfo(section) {
  if (section === "services") {
    const list = Object.entries(services).map(([id, service]) =>
      '<button data-service="' + id + '"><span>' + service.name + '</span><small>' + service.price + '</small></button>').join("");
    const procedures = additionalServices.map(service =>
      '<button data-book><span>' + service.name + '</span><small>' + service.price + '</small></button>').join("");
    showDialog("Услуги и цены", '<div class="dialog-list">' + list + procedures + '</div>');
  } else if (section === "reviews") {
    showReviews();
  } else if (section === "certificates") {
    showCertificates();
  } else if (section === "faq") {
    showDialog("Частые вопросы",
      '<details open><summary>Как выбрать процедуру?</summary><p>Ламинирование придаёт изгиб ресницам. Окрашивание и коррекция подчёркивают цвет и форму бровей, а перманентный макияж даёт более длительный эффект.</p></details>' +
      '<details><summary>Можно ли сделать перманентный макияж поверх старого?</summary><p>Если прежний пигмент едва заметен и вы хотите освежить цвет, обсудите это с Ириной до записи. Если делаете перманентный макияж впервые, мастер покажет на эскизе, как будет выглядеть выбранная форма.</p></details>' +
      '<details><summary>Как долго держится перманентный макияж?</summary><p>Ориентир — от года до двух. Срок индивидуален. Перманентный макияж подчёркивает черты лица и помогает тратить меньше времени на утренний макияж. После процедуры Ирина даст рекомендации по домашнему уходу и по вашему желанию сделает фото результата.</p></details>' +
      '<details><summary>Сколько стоит процедура?</summary><p>Цены указаны в разделе «Услуги и цены». Итоговую стоимость можно уточнить у Ирины при записи.</p></details>' +
      '<details><summary>Как согласовать время?</summary><p>Нажмите «Записаться», выберите мессенджер или позвоните Ирине. Мастер уточнит услугу и предложит свободное время.</p></details>');
  }
}

function openContacts() {
  const content = showDialog("Записаться на процедуру");
  content.append(document.querySelector("#contact-menu").content.cloneNode(true));
  const username = telegram.username.trim().replace(/^@/, "");
  if (username) {
    const link = document.createElement("a");
    link.href = "https://t.me/" + encodeURIComponent(username);
    link.textContent = "@" + username;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    content.querySelector("[data-telegram-name]").replaceWith(link);
  }
  if (telegram.qrImage) {
    const qrImage = new Image();
    qrImage.src = telegram.qrImage;
    qrImage.alt = "QR-код для связи с Ириной в Telegram";
    content.querySelector("[data-qr]").replaceChildren(qrImage);
  }
}

function showReviews() {
  const content = showDialog("Отзывы");
  for (const review of reviews) {
    const card = document.createElement("figure");
    card.className = "review";
    const quote = document.createElement("blockquote");
    quote.textContent = review.text;
    const caption = document.createElement("figcaption");
    caption.textContent = review.author || "без имени";
    if (review.procedure) {
      const separator = document.createElement("span");
      separator.textContent = "·";
      caption.append(" ", separator, " " + review.procedure);
    }
    card.append(quote, caption);
    content.append(card);
  }
}

function showCertificates() {
  const content = showDialog("Мои сертификаты");
  for (const certificate of certificates) {
    const card = document.createElement("figure");
    card.className = "certificate";
    if (certificate.image) {
      const image = new Image();
      image.src = certificate.image;
      image.alt = certificate.title;
      card.append(image);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "certificate-placeholder";
      placeholder.textContent = "Место для фото сертификата";
      card.append(placeholder);
    }
    const title = document.createElement("h3");
    title.textContent = certificate.title;
    const caption = document.createElement("figcaption");
    caption.textContent = certificate.issuer;
    card.append(title, caption);
    content.append(card);
  }
}

export function initSiteDialogs() {
  for (const card of document.querySelectorAll(".service-card")) {
    const button = card.querySelector("[data-service]");
    const service = services[button.dataset.service];
    card.querySelector("h3").textContent = service.name;
    card.querySelector("p").textContent = service.summary;
    card.querySelector("footer span").textContent = service.price;
    button.setAttribute("aria-label", "Подробнее: " + service.name);
  }

  document.addEventListener("click", event => {
    const target = event.target.closest("[data-book],[data-info],[data-service]");
    if (!target) return;
    if (target.hasAttribute("data-book")) openContacts();
    else if (target.dataset.service) serviceDetails(target.dataset.service);
    else if (target.dataset.info) showInfo(target.dataset.info);
  });
}
