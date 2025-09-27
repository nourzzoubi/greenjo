
// ================= Welcome Popup =================
window.addEventListener("load", () => {
  const popup = document.getElementById("welcome-popup");
  const closeBtn = document.getElementById("close-popup");

  // Show popup بعد 0.5 ثانية
  setTimeout(() => {
    if (popup) popup.classList.add("active");
  }, 500);

  // Close popup on button click
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      popup.classList.remove("active");
    });
  }

  // Load saved theme عند فتح الصفحة
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    const footerThemeToggle = document.getElementById("footer-theme-toggle");
    if (footerThemeToggle) footerThemeToggle.textContent = "☀️";
  }
});

// ================= Cards Hover Effect =================
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.03)";
    card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.5)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
    card.style.boxShadow = "0 4px 8px rgba(1, 1, 0, 0.4)";
  });
});

// ================= Dark / Light Mode Footer Button =================
const footerThemeToggle = document.getElementById("footer-theme-toggle");

if (footerThemeToggle) {
  footerThemeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      footerThemeToggle.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      footerThemeToggle.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });
}

// ================= Burger Menu (Mobile Navbar) =================
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

if (burger && nav) {
  burger.addEventListener("click", () => {
    burger.classList.toggle("open"); // تحول شكل البرقر
    nav.classList.toggle("nav-active"); // يظهر القائمة
  });
}
window.addEventListener('load', () => {
  setTimeout(() => {
    const overlay = document.getElementById('welcome-overlay');
    overlay.style.display = 'none';
  }, 4000); // 4 ثوانٍ
});
