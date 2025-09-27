// Burger Menu
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
});

// Highlight current page
const links = document.querySelectorAll('.nav-links a');
const currentPage = window.location.pathname.split("/").pop();
links.forEach(link => {
    if(link.getAttribute('href') === currentPage){
        link.classList.add('current-page');
    }
});

// Irrigation Cards Modal
const cards = document.querySelectorAll(".irrigation-card");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeBtn = document.getElementById("closeBtn");

// عرض الصور مباشرة على الكاردز
cards.forEach(card => {
  card.style.backgroundImage = `url(${card.dataset.img})`;
  card.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = card.dataset.img;
    modalTitle.textContent = card.dataset.title;
    modalDescription.textContent = card.dataset.text;
  });
});

// Close modal
closeBtn.addEventListener("click", () => modal.style.display="none");
modal.addEventListener("click", e => {
  if(e.target === modal) modal.style.display="none";
});

// Dark Mode Toggle
const footerThemeBtn = document.getElementById('footer-theme-toggle');

if(localStorage.getItem('darkMode') === 'true'){
    document.body.classList.add('dark-mode');
    footerThemeBtn.textContent = '☀️';
} else {
    document.body.classList.remove('dark-mode');
    footerThemeBtn.textContent = '🌙';
}

footerThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
  footerThemeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});
