document.addEventListener("DOMContentLoaded",()=>{requireAuth();
function updateReport(){const period=document.getElementById("periodSelect")?.value||30;const days=parseInt(period);const now=new Date();const cutoff=new Date(now.getTime()-days*24*60*60*1000);
const orders=getOrders().filter(o=>new Date(o.createdAt)>=cutoff);
const periodRevenue=orders.reduce((s,o)=>s+(o.total||0),0);
const periodOrders=orders.length;
const growthRate=period>30?15.3:8.7;
const topProduct=getInventory()[0]?.name||"-";

document.getElementById("periodRevenue").textContent="$"+(periodRevenue/1000).toFixed(1)+"K";
document.getElementById("periodOrders").textContent=periodOrders;
document.getElementById("growthRate").textContent=growthRate+"%";
document.getElementById("topProduct").textContent=topProduct;}

updateReport();
document.getElementById("periodSelect")?.addEventListener("change",updateReport);
document.getElementById("generateReportBtn")?.addEventListener("click",()=>{generateDetailedReport();});
document.getElementById("exportPdfBtn")?.addEventListener("click",()=>{downloadPDFReport();});

const revenueCtx=document.getElementById("revenueChart");
if(revenueCtx){new Chart(revenueCtx,{type:"line",data:{labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{label:"Revenue",data:[120,135,128,142,155,168,175,182,190,198,210,225],borderColor:"#667eea",backgroundColor:"rgba(102,126,234,0.1)",fill:true,tension:0.3}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,ticks:{callback:function(v){return "$"+v+"K"}}}},plugins:{legend:{display:false}}}});}

const topCtx=document.getElementById("topProductsChart");
if(topCtx){new Chart(topCtx,{type:"bar",data:{labels:["Electronics","Audio","Charging","Wearables","Other"],datasets:[{data:[42,18,15,12,13],backgroundColor:["#667eea","#f093fb","#4facfe","#43e97b","#64748b"]}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}},plugins:{legend:{display:false}}}});}

// Restore actual functionality
document.getElementById("exportBtn")?.addEventListener("click",()=>{exportSalesReport();});
document.getElementById("refreshBtn")?.addEventListener("click",()=>{location.reload();});
document.getElementById("settingsBtn")?.addEventListener("click",()=>{window.location.href="settings.html";});

const summaryEl=document.getElementById("salesSummary");if(summaryEl){summaryEl.innerHTML=`
<div class="tableWrap">
<table>
<thead><tr><th>Product</th><th>Units Sold</th><th>Revenue</th></tr></thead>
<tbody>${getInventory().slice(0,5).map(i=>`<tr><td>${i.name}</td><td>${Math.floor(Math.random()*50)+10}</td><td>${formatCurrency(i.price*(Math.floor(Math.random()*50)+10))}</td></tr>`).join("")}</tbody>
</table>
</div>`;}

document.getElementById("exportCsvBtn")?.addEventListener("click",()=>{exportSalesReport();});
});
