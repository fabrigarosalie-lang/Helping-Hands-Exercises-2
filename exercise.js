const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");

    const isOpen = menu.classList.contains("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
  });
}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}s