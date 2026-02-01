document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const summary=getSalesSummary();
const items=getInventory();
document.getElementById("kpiRevenue").textContent="$"+(summary.revenue/1000).toFixed(1)+"K";
document.getElementById("kpiOrders").textContent=summary.totalOrders;
const lowStock=items.filter(i=>i.qty<10).length;
document.getElementById("kpiLowStock").textContent=lowStock;

const catCtx=document.getElementById("salesByCategoryChart");
if(catCtx){new Chart(catCtx,{type:"doughnut",data:{labels:["Electronics","Audio","Charging","Wearables","Other"],datasets:[{data:[42,18,15,12,13],backgroundColor:["#2f66d6","#4ade80","#f093fb","#ef4444","#6b7280"]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}}}});}

const regionCtx=document.getElementById("revenueByRegionChart");
if(regionCtx){new Chart(regionCtx,{type:"doughnut",data:{labels:["North America","Europe","Asia","Other"],datasets:[{data:[45,25,20,10],backgroundColor:["#2f66d6","#4ade80","#f093fb","#ef4444"]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}}}});}

const perfCtx=document.getElementById("monthlyPerformanceChart");
if(perfCtx){new Chart(perfCtx,{type:"line",data:{labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{label:"Revenue",data:[120,135,128,142,155,168,175,182,190,198,210,225],borderColor:"#2f66d6",backgroundColor:"rgba(47,102,214,0.1)",fill:true,tension:0.3}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,ticks:{callback:function(v){return "$"+v+"K"}}}}},plugins:{legend:{display:false}}});}
});
