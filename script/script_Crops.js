let cropsData = []; // لتخزين البيانات

// جلب البيانات من JSON
fetch("data/crops.json")
  .then(response => response.json())
  .then(data => {
    cropsData = data.crops;
    renderAll(cropsData);
  })
  .catch(err => console.error("Error loading crops.json:", err));

/* ------------------- دوال العرض ------------------- */

// دالة عرض الكروت والجدول
function renderAll(crops) {
  document.getElementById("crops-list").innerHTML = "";
  document.querySelector("#crops-table tbody").innerHTML = "";
  renderCards(crops);
  renderTable(crops);
}

// عرض الكروت
function renderCards(crops) {
  const list = document.getElementById("crops-list");
  crops.forEach(crop => {
    const card = document.createElement("div");
    card.className = "crop-card";
    card.innerHTML = `
      <h3>${crop.name}</h3>
      <p><strong>Area:</strong> ${crop.area ? crop.area : "N/A"} ${crop.unit}</p>
      <p>${crop.description}</p>
      <p class="examples">Examples: ${crop.examples.join(", ")}</p>
    `;
    list.appendChild(card);
  });
}

// عرض الجدول
function renderTable(crops) {
  const tbody = document.querySelector("#crops-table tbody");
  crops.forEach(crop => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${crop.type}</td>
      <td>${crop.area ? crop.area : "N/A"}</td>
      <td>${crop.unit}</td>
      <td>${crop.examples.join(", ")}</td>
    `;
    tbody.appendChild(row);
  });
}

/* ------------------- الفلترة ------------------- */
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");

function filterCrops() {
  const keyword = searchInput.value.toLowerCase();
  const filterValue = filterSelect.value;

  const filtered = cropsData.filter(crop => {
    const matchesSearch =
      crop.name.toLowerCase().includes(keyword) ||
      crop.examples.some(ex => ex.toLowerCase().includes(keyword));

    const matchesFilter = filterValue === "all" || crop.type === filterValue;

    return matchesSearch && matchesFilter;
  });

  renderAll(filtered);
}

searchInput.addEventListener("input", filterCrops);
filterSelect.addEventListener("change", filterCrops);

/* ------------------- الثيم ------------------- */
const footerThemeBtn = document.getElementById("footer-theme-toggle");

// تحميل الثيم المحفوظ
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    footerThemeBtn.textContent = "☀️";
  }
});

// تبديل الثيم
footerThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    footerThemeBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    footerThemeBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});
