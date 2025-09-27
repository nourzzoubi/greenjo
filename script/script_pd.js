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

// Team hover info
const teamCards = document.querySelectorAll('.team-card');
const detailsBox = document.getElementById('team-details');

teamCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const name = card.querySelector('.name').textContent;
        const email = card.getAttribute('data-email');
        const phone = card.getAttribute('data-phone');
        if(detailsBox) {
            detailsBox.innerHTML = `<strong>${name}</strong> | Email: ${email} | Phone: ${phone}`;
        }
    });
    card.addEventListener('mouseleave', () => {
        if(detailsBox) detailsBox.innerHTML = '';
    });
});

// Dark Mode Toggle Footer Button
const footerThemeBtn = document.getElementById('footer-theme-toggle');

// Load saved theme from localStorage
if(localStorage.getItem('darkMode') === 'enabled'){
    document.body.classList.add('dark-mode');
    if(footerThemeBtn) footerThemeBtn.textContent = '☀️';
}

footerThemeBtn?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    // Update localStorage
    if(document.body.classList.contains('dark-mode')){
        localStorage.setItem('darkMode', 'enabled');
        footerThemeBtn.textContent = '☀️';
    } else {
        localStorage.setItem('darkMode', 'disabled');
        footerThemeBtn.textContent = '🌙';
    }
});
