// * HEADER
const btnBars = document.querySelector('.btn-bars');
const menuResponsive = document.querySelector('.menu-responsive');
const btnClose = document.querySelector('.btn-close');

btnBars.addEventListener('click', () => {
	menuResponsive.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
});

btnClose.addEventListener('click', () => {
	menuResponsive.classList.remove('active');
    document.body.classList.remove('no-scroll');
});
// --- Carrusel Hero ---
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".hero-slide");
  const prev = document.querySelector(".hero-btn.prev");
  const next = document.querySelector(".hero-btn.next");

  if (!slides.length) return; // evita error si no hay slides en otra página

  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  }

  next?.addEventListener("click", nextSlide);
  prev?.addEventListener("click", prevSlide);

  // autoplay cada 5s
  setInterval(nextSlide, 5000);
});
