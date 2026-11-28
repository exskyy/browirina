const modal = document.querySelector("#modal");
const content = document.querySelector("#dialog-content");

export function showDialog(title, body = "") {
  content.innerHTML = '<h2 id="dialog-title" tabindex="-1"></h2>' + body;
  const heading = content.querySelector("h2");
  heading.textContent = title;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  heading.focus({preventScroll: true});
  return content;
}
modal.querySelector(".close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
});
