const menuBtn = document.getElementById("menu-btn");
const options = document.getElementById("options");

function closeMenu() {
    options.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
}

// open or close the menu when the button is clicked
menuBtn.addEventListener("click", function () {
    const isOpen = options.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// close the menu after a link is clicked
options.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        closeMenu();
    }
});

// close the menu with the Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// close the menu if the screen grows to desktop size
window.matchMedia("(min-width: 601px)").addEventListener("change", function (event) {
    if (event.matches) {
        closeMenu();
    }
});