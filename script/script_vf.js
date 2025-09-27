// Burger toggle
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

// Footer Team hover details
const teamCards = document.querySelectorAll('.team-card');
const detailsBox = document.getElementById('team-details');

teamCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const name = card.querySelector('.name').textContent;
    const email = card.getAttribute('data-email');
    const phone = card.getAttribute('data-phone');
    detailsBox.innerHTML = `<strong>${name}</strong> | Email: ${email} | Phone: ${phone}`;
  });
  card.addEventListener('mouseleave', () => {
    detailsBox.innerHTML = '';
  });
});
// Theme toggle
const footerThemeBtn = document.getElementById('footer-theme-toggle');

footerThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  // تغيير أيقونة الزر
  if(document.body.classList.contains('dark-mode')){
    footerThemeBtn.textContent = '☀️'; // أيقونة لايت مود
  } else {
    footerThemeBtn.textContent = '🌙'; // أيقونة دارك مود
  }
});
