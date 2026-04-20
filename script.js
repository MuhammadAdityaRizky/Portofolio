// =====================
// ELEMENTS
// =====================
const menu = document.getElementById("menu");
const closeButton = document.getElementById("close-mobile");
const nav = document.getElementById("nav-mobile");
const navLinks = document.querySelectorAll(".nav-link");
const showWorkBtn = document.getElementById("showWorkBtn");


// =====================
// OPEN MOBILE MENU
// =====================
menu.addEventListener("click", () => {
  nav.classList.add("show");
  document.body.style.overflow = "hidden"; // disable scroll
});


// =====================
// CLOSE MOBILE MENU
// =====================
closeButton.addEventListener("click", () => {
  nav.classList.remove("show");
  document.body.style.overflow = "auto";
});


// =====================
// CLOSE MENU ON LINK CLICK
// =====================
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    document.body.style.overflow = "auto";
  });
});


// =====================
// CLOSE MENU WHEN CLICK OUTSIDE
// =====================
nav.addEventListener("click", (e) => {
  if (e.target === nav) {
    nav.classList.remove("show");
    document.body.style.overflow = "auto";
  }
});


// =====================
// SCROLL TO PROJECT
// =====================
showWorkBtn.addEventListener("click", () => {
  document.getElementById("project").scrollIntoView({
    behavior: "smooth",
  });
});