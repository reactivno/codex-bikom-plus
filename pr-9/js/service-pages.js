const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("main-nav");
const mobileLayout = window.matchMedia("(max-width: 1000px)");

function isMenuOpen() {
  return toggle.getAttribute("aria-expanded") === "true";
}

function setMenuOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  menu.classList.toggle("is-open", open);
}

menu.dataset.collapsible = "true";
toggle.hidden = false;

toggle.addEventListener("click", (event) => {
  const open = !isMenuOpen();
  setMenuOpen(open);
  if (open && event.detail === 0) menu.querySelector("a").focus();
});

menu.addEventListener("click", (event) => {
  if (isMenuOpen() && event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (isMenuOpen() && !menu.contains(event.target) && !toggle.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isMenuOpen()) {
    setMenuOpen(false);
    toggle.focus();
  }
});

mobileLayout.addEventListener("change", (event) => {
  if (!event.matches) setMenuOpen(false);
});
