
function toggleCallButton() {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const isSmallScreen = window.innerWidth <= 768; // opcional: tamaño pantalla
  const showButton = isMobile || isSmallScreen;

  document.querySelectorAll('.btn[href^="tel:"]').forEach(btn => {
    btn.style.display = showButton ? "flex" : "none";
  });
}

// correr al cargar
document.addEventListener("DOMContentLoaded", toggleCallButton);

// correr también al cambiar tamaño de pantalla
window.addEventListener("resize", toggleCallButton);

