const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const serviceMenu = document.querySelector(".service-menu");
const mobile = window.matchMedia("(max-width: 66rem)");

function setMenu(open) {
  navigation.dataset.collapsed = String(mobile.matches && !open);
  menuButton.setAttribute("aria-expanded", String(open));
  if (!open) serviceMenu.open = false;
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") === "false");
});

mobile.addEventListener("change", () => setMenu(false));
setMenu(false);

document.addEventListener("click", (event) => {
  if (!serviceMenu.parentElement.contains(event.target)) serviceMenu.open = false;
  if (mobile.matches && !navigation.contains(event.target) && !menuButton.contains(event.target)) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (serviceMenu.open) {
    serviceMenu.open = false;
    serviceMenu.querySelector("summary").focus();
  } else if (mobile.matches && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
