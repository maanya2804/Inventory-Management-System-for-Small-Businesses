document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const items=getInventory();
const orders=getOrders();
const today=new Date().toDateString();
const todayOrders=orders.filter(o=>new Date(o.createdAt).toDateString()===today);
const todayRevenue=todayOrders.reduce((s,o)=>s+(o.total||0),0);
const lowStock=items.filter(i=>i.qty<10).length;
const pendingOrders=orders.filter(o=>!o.status||o.status==="pending").length;

document.getElementById("todayRevenue").textContent="$"+(todayRevenue/1000).toFixed(1)+"K";
document.getElementById("todayOrders").textContent=todayOrders.length;
document.getElementById("lowStockStat").textContent=lowStock;
document.getElementById("pendingOrders").textContent=pendingOrders;

const todayCtx=document.getElementById("todayChart");
if(todayCtx){new Chart(todayCtx,{type:"bar",data:{labels:["9AM","10AM","11AM","12PM","1PM","2PM","3PM","4PM","5PM"],datasets:[{label:"Revenue",data:[0,1200,800,1500,900,2000,1800,1100,500],backgroundColor:"#667eea"}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true,ticks:{callback:function(v){return "$"+v}}}},plugins:{legend:{display:false}}}});}

const activities=[
{title:"New order received",time:"2 minutes ago",icon:"📦",color:"#f093fb"},
{title:"Low stock alert: Stapler",time:"15 minutes ago",icon:"📉",color:"#4facfe"},
{title:"Customer registered",time:"1 hour ago",icon:"👤",color:"#43e97b"},
{title:"Payment received",time:"2 hours ago",icon:"💰",color:"#667eea"},
{title:"Inventory updated",time:"3 hours ago",icon:"📊",color:"#764ba2"}
];
const activityList=document.getElementById("activityList");
if(activityList){activityList.innerHTML=activities.map(a=>`<div class="activityItem">
  <div class="activityIcon" style="background: ${a.color}; color: white;">${a.icon}</div>
  <div class="activityContent">
    <div class="activityTitle">${a.title}</div>
    <div class="activityTime">${a.time}</div>
  </div>
</div>`).join("");}

document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))alert("Export functionality coming soon!");if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))window.location.href="settings.html";}));
document.querySelectorAll(".chartCard button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Low Stock"))window.location.href="inventory.html";if(text.includes("Orders"))window.location.href="order-inventory-hub.html";if(text.includes("Report"))window.location.href="reports.html";if(text.includes("Users"))window.location.href="users.html";}));
});
