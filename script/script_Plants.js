let plantsData = [];

// Fetch JSON
fetch("data/plants.json")
  .then(res => res.json())
  .then(data => {
    plantsData = data.plants;
    renderAll(plantsData);
  })
  .catch(err => console.error("Failed to load plants data:", err));

// Render everything
function renderAll(plants) {
  renderCards(plants);
  renderTable(plants);
}

// Render plant cards
function renderCards(plants) {
  const list = document.getElementById("plants-list");
  list.innerHTML = ""; // Clear previous cards

  plants.forEach(plant => {
    const card = document.createElement("div");
    card.className = "plant-card";
    card.innerHTML = `
      <h3>${plant.name}</h3>
      <p><strong>Type:</strong> ${plant.type}</p>
      <p>${plant.description}</p>
      <p class="extra"><strong>Region:</strong> ${plant.region.join(", ")} | <strong>Uses:</strong> ${plant.uses.join(", ")}</p>
    `;
    list.appendChild(card);
  });
}

// Render plant table
function renderTable(plants) {
  const tbody = document.querySelector("#plants-table tbody");
  tbody.innerHTML = ""; // Clear previous rows

  plants.forEach(plant => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${plant.name}</td>
      <td>${plant.type}</td>
      <td>${plant.region.join(", ")}</td>
      <td>${plant.uses.join(", ")}</td>
    `;
    tbody.appendChild(row);
  });
}

// Search + Filter
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");

function filterPlants() {
  const keyword = searchInput.value.toLowerCase();
  const typeFilter = filterSelect.value;

  const filtered = plantsData.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(keyword) ||
      p.type.toLowerCase().includes(keyword) ||
      p.region.some(r => r.toLowerCase().includes(keyword)) ||
      p.uses.some(u => u.toLowerCase().includes(keyword));

    const matchesFilter = typeFilter === "all" || p.type === typeFilter;
    return matchesSearch && matchesFilter;
  });

  renderAll(filtered);
}

// Event listeners
searchInput.addEventListener("input", filterPlants);
filterSelect.addEventListener("change", filterPlants);
// Dark Mode Toggle Footer Button
const footerThemeBtn = document.getElementById('footer-theme-toggle');

// حفظ الثيم في localStorage
if(localStorage.getItem('theme') === 'dark'){
  document.body.classList.add('dark-mode');
  footerThemeBtn.textContent = '☀️';
}

footerThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  if(document.body.classList.contains('dark-mode')){
    footerThemeBtn.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    footerThemeBtn.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
});
