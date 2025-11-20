let currentIndex = 0;

function showSlides(index) {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    // Remove active classes from all slides and dots
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active-dot"));

    // Calculate new index
    currentIndex = (index + slides.length) % slides.length;

    // Add active classes to the current slide and dot
    slides[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active-dot");
}

function nextSlide() {
    showSlides(currentIndex + 1);
}

function prevSlide() {
    showSlides(currentIndex - 1);
}

document.addEventListener("DOMContentLoaded", () => {
    showSlides(currentIndex);
    setInterval(nextSlide, 3000);
});
function toggleAnswer(element) {
    let answer = element.querySelector('.faq-answer');
    let toggle = element.querySelector('.toggle');
    let isVisible = answer.style.display === 'block';
    answer.style.display = isVisible ? 'none' : 'block';
    toggle.textContent = isVisible ? '+' : '-';
}

document.getElementById('year').textContent = new Date().getFullYear();
document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    toggle.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });
  });
function toggleMenu() {
  const menu = document.getElementById('menu');
  const social = document.querySelector('.social-icons');
  const contact = document.getElementById('contact');
  const logoRow = document.querySelector('.logo-row');
  const menuClose = document.querySelector('.menu-close');
  const menuToggle = document.querySelector('.menu-toggle');

  const isOpen = menu.classList.contains('show');

  if (isOpen) {
    menu.classList.remove('show');
    social.style.display = 'none';
    contact.style.display = 'none';
    logoRow.classList.remove('mobile-centered');
    menuClose.style.display = 'none';
    menuToggle.style.display = 'block';
  } else {
    menu.classList.add('show');
    social.style.display = 'flex';
    contact.style.display = 'flex';
    logoRow.classList.add('mobile-centered');
    menuClose.style.display = 'block';
    menuToggle.style.display = 'none';
  }
}
