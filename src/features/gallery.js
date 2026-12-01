import { services, works } from "../data/site.js";
import { showDialog } from "./dialog.js";

const thumbnails = import.meta.glob("../work-thumbnails/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

function onSwipe(element, shift) {
  let start;
  element.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  element.addEventListener("touchcancel", () => { start = null; });
  element.addEventListener("touchend", event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    // A completed swipe on a thumbnail must not also activate its button.
    event.preventDefault();
    shift(dx < 0 ? 1 : -1);
  }, { passive: false });
}

function describeWork({ category, file }) {
  const service = services[category];
  const title = "Работа №" + (service.photos.indexOf(file) + 1);
  return { title, caption: service.name, alt: `${title} — ${service.name.toLowerCase()}` };
}

function openPhoto(items, index) {
  const { title } = describeWork(items[index]);
  const content = showDialog(title);
  const heading = content.querySelector("h2");
  const photo = new Image();
  const caption = document.createElement("p");
  photo.className = "work-photo";
  content.append(photo, caption);
  function display() {
    const work = items[index];
    const description = describeWork(work);
    photo.src = work.src;
    photo.alt = description.alt;
    heading.textContent = description.title;
    caption.textContent = description.caption;
  }
  display();
  onSwipe(photo, direction => {
    index = (index + direction + items.length) % items.length;
    display();
  });
}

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
    for (let index = start; index < Math.min(start + count, items.length); index++) {
      const work = items[index];
      const button = document.createElement("button");
      const image = new Image();
      image.loading = "lazy";
      image.decoding = "async";
      image.src = thumbnails[`../work-thumbnails/${work.file}`] ?? work.src;
      image.alt = describeWork(work).alt;
      button.append(image);
      button.setAttribute("aria-label", "Увеличить фото. " + image.alt);
      button.addEventListener("click", () => openPhoto(items, index));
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
  function shiftPage(direction) {
    if (arrows[0].disabled) return;
    page += direction;
    renderGallery();
  }
  arrows.forEach(button => button.addEventListener("click", () => shiftPage(Number(button.dataset.shift))));
  onSwipe(gallery, shiftPage);
  renderGallery();
}
