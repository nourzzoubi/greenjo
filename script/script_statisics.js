// Burger
const burger=document.querySelector('.burger'); const nav=document.querySelector('.nav-links');
burger.addEventListener('click',()=>nav.classList.toggle('nav-active'));

// Team hover
const teamCards=document.querySelectorAll('.team-card'); const detailsBox=document.getElementById('team-details');
teamCards.forEach(card=>{card.addEventListener('mouseenter',()=>{detailsBox.innerHTML=`<strong>${card.querySelector('.name').textContent}</strong> | Email: ${card.dataset.email} | Phone: ${card.dataset.phone}`});card.addEventListener('mouseleave',()=>{detailsBox.innerHTML='';});});

// Charts
const treeCtx=document.getElementById('treeChart').getContext('2d');
new Chart(treeCtx,{type:'bar',data:{labels:['Total Trees','Fruitful Trees'],datasets:[{label:'Number of Trees',data:[24506006,19176560],backgroundColor:['#2e8b57','#ffd700']}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}});

const areaCtx=document.getElementById('areaChart').getContext('2d');
new Chart(areaCtx,{type:'pie',data:{labels:['Fruit Trees','Field Crops','Vegetables'],datasets:[{label:'Total Area',data:[847666.2,941796.2,370612.6],backgroundColor:['#2e8b57','#299457','#207746']}]},options:{responsive:true,plugins:{legend:{position:'bottom'}}}});

const irrCtx=document.getElementById('irrigationChart').getContext('2d');
new Chart(irrCtx,{type:'doughnut',data:{labels:['Irrigated','Rainfed'],datasets:[{label:'Area Distribution',data:[467052.3+102015.6+343324.5,380613.8+839780.5+27288.0],backgroundColor:['#2ecc71','#ffd700']}]},options:{responsive:true,plugins:{legend:{position:'bottom'}},cutout:'60%'}});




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
