const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Opcional: abrir/colapsar dropdowns individualmente en mobile
document.querySelectorAll(".dropdown-title").forEach(title => {
    title.addEventListener("click", () => {
        const parent = title.closest(".dropdown");
        parent.classList.toggle("open");
    });
});

