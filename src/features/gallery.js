import { services, works } from "../data/site.js";
import { showDialog } from "./dialog.js";

export function initGallery() {
  const gallery = document.querySelector("#gallery");
  const pages = document.querySelector("#gallery-pages");
  const filters = document.querySelectorAll("[data-filter]");
  const arrows = document.querySelectorAll("[data-shift]");
  const smallScreen = matchMedia("(max-width:700px)");
  let filter = "all";
  let page = 0;

  function renderGallery() {
    const items = works.filter(work => filter === "all" || work.category === filter);
    const count = smallScreen.matches ? 2 : 4;
    const total = Math.max(1, Math.ceil(items.length / count));
    page = (page + total) % total;
    // Keep the last page full when the collection is larger than one row.
    const start = Math.min(page * count, Math.max(0, items.length - count));
    gallery.replaceChildren();
    for (const { src, category, file } of items.slice(start, start + count)) {
      const serviceName = services[category].name;
      const title = "Работа №" + (services[category].photos.indexOf(file) + 1);
      const button = document.createElement("button");
      const image = new Image();
      image.src = src;
      image.alt = `${title} — ${serviceName.toLowerCase()}`;
      image.loading = "lazy";
      button.append(image);
      button.setAttribute("aria-label", "Увеличить фото. " + image.alt);
      button.addEventListener("click", () => {
        const photo = new Image();
        photo.src = image.src;
        photo.alt = image.alt;
        const caption = document.createElement("p");
        caption.textContent = serviceName;
        showDialog(title).append(photo, caption);
      });
      gallery.append(button);
    }
    arrows.forEach(button => {
      button.disabled = total < 2;
    });
    pages.replaceChildren();
    if (total < 2) return;
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", "Страница " + (i + 1) + " из " + total);
      dot.setAttribute("aria-current", String(i === page));
      dot.addEventListener("click", () => {
        page = i;
        renderGallery();
        pages.children[i].focus({ preventScroll: true });
      });
      pages.append(dot);
    }
  }
  smallScreen.addEventListener("change", () => {
    page = 0;
    renderGallery();
  });
  filters.forEach(button => button.addEventListener("click", () => {
    filter = button.dataset.filter;
    page = 0;
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    renderGallery();
  }));
  arrows.forEach(button => button.addEventListener("click", () => {
    page += Number(button.dataset.shift);
    renderGallery();
  }));
  renderGallery();
}
