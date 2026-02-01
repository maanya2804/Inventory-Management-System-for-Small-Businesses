document.addEventListener("DOMContentLoaded",()=>{requireAuth();

const monthlyCtx=document.getElementById("monthlyPerformanceChart");
if(monthlyCtx){new Chart(monthlyCtx,{type:"line",data:{labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{label:"Revenue",data:[180000,195000,178000,210000,235000,268000,285000,298000,315000,332000,358000,385000],borderColor:"#667eea",backgroundColor:"rgba(102,126,234,0.1)",fill:true,tension:0.3},{label:"Orders",data:[1200,1350,1280,1420,1550,1680,1750,1820,1900,1980,2100,2250],borderColor:"#f093fb",backgroundColor:"rgba(240,147,251,0.1)",fill:true,tension:0.3}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,ticks:{callback:v=>v>=1000?"$"+(v/1000)+"K":v}}},plugins:{legend:{display:true,position:"top"}}}});}

const categoryCtx=document.getElementById("categoryChart");
if(categoryCtx){new Chart(categoryCtx,{type:"doughnut",data:{labels:["Electronics","Audio","Charging","Wearables","Other"],datasets:[{data:[42,18,15,12,13],backgroundColor:["#667eea","#f093fb","#4facfe","#43e97b","#64748b"]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}}}});}

const topProductsCtx=document.getElementById("topProductsChart");
if(topProductsCtx){new Chart(topProductsCtx,{type:"bar",data:{labels:["Bluetooth Earbuds","Wireless Headphones","Power Bank","Smart Watch","USB-C Cable"],datasets:[{data:[342,285,198,156,142],backgroundColor:["#667eea","#f093fb","#4facfe","#43e97b","#64748b"]}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}},plugins:{legend:{display:false}}}});}

document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))exportGlobalReport();if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))window.location.href="settings.html";}));
document.querySelector(".actionsBar .btnPrimary")?.addEventListener("click",()=>{generateFullReport();});
document.querySelector(".actionsBar .btn:not(.btnPrimary)")?.addEventListener("click",()=>{downloadPDFReport();});
});
