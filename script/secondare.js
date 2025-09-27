// ===== Burger Menu Toggle =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');  
  nav.classList.toggle('nav-active'); 
});

// ===== Navbar scroll effect =====
const navbar = document.querySelector('.navbar');
const links = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercent = (scrollTop / scrollHeight) * 100;
  document.getElementById('progress-bar').style.width = scrollPercent + '%';
});

// ===== Highlight current page link =====
const currentPage = window.location.pathname.split("/").pop();
links.forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('current-page');
});

// ===== Footer Team Hover =====
const teamCards = document.querySelectorAll('.team-card');
const detailsBox = document.getElementById('team-details');

teamCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const name = card.querySelector('.name').textContent;
    const email = card.getAttribute('data-email');
    const phone = card.getAttribute('data-phone');
    detailsBox.innerHTML = `<strong>${name}</strong> | Email: ${email} | Phone: ${phone}`;
  });
  card.addEventListener('mouseleave', () => { detailsBox.innerHTML = ''; });
});

// ===== Dark / Light Mode Toggle =====
const footerThemeToggle = document.getElementById("footer-theme-toggle");
const body = document.body;

function setTheme(theme) {
  if (theme === 'dark') {
    body.classList.add('dark-mode');
    footerThemeToggle.textContent = "☀️";
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark-mode');
    footerThemeToggle.textContent = "🌙";
    localStorage.setItem('theme', 'light');
  }
}

// Load saved theme & show popup on page load
window.addEventListener("load", () => {
 ;

  const popup = document.getElementById("welcome-popup");
  const closeBtn = document.getElementById("close-popup");

  setTimeout(() => { popup?.classList.add("active"); }, 500);
  closeBtn?.addEventListener("click", () => popup?.classList.remove("active"));
});

