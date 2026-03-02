// MENU RESPONSIVO
const menuToggle = document.getElementById("menuToggle");
const menuList = document.getElementById("menu-list");

menuToggle.addEventListener("click", function() {
menuList.classList.toggle("active");
});

// POPUP LOGIN
const loginForm = document.getElementById("loginForm");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

loginForm.addEventListener("submit", function(e) {
e.preventDefault();
popup.style.display = "flex";
});

closePopup.addEventListener("click", function() {
popup.style.display = "none";
});