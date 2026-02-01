document.addEventListener("DOMContentLoaded",()=>{requireAuth();

// Add export functionality for dashboard
const exportButtons = document.querySelectorAll(".dashboardActions button");
exportButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    const text = e.target.textContent;
    if (text.includes("Export")) {
      exportSalesSummary();
    } else if (text.includes("Refresh")) {
      location.reload();
    } else if (text.includes("Settings")) {
      window.location.href = "settings.html";
    }
  });
});

function updateDateTime(){const now=new Date();const opts={weekday:"long",year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:true,timeZoneName:"short"};
const el=document.getElementById("currentDateTime");if(el)el.textContent=now.toLocaleString("en-US",opts);}
updateDateTime();setInterval(updateDateTime,60000);

const summary=getSalesSummary();
const items=getInventory();
document.getElementById("summaryRevenue").textContent="$"+(summary.revenue/1000).toFixed(1)+"K";
document.getElementById("summaryOrders").textContent=summary.totalOrders;
document.getElementById("summaryProducts").textContent=items.length;
const sampleUsers=[
{id:1,name:"John Doe",email:"john@example.com",role:"Super Admin",status:"active",lastActive:new Date()},
{id:2,name:"Jane Smith",email:"jane@example.com",role:"Admin",status:"active",lastActive:new Date(Date.now()-3600000)},
{id:3,name:"Bob Johnson",email:"bob@example.com",role:"Staff",status:"active",lastActive:new Date(Date.now()-7200000)},
{id:4,name:"Alice Brown",email:"alice@example.com",role:"Customer",status:"inactive",lastActive:new Date(Date.now()-86400000)},
{id:5,name:"Charlie Wilson",email:"charlie@example.com",role:"Staff",status:"active",lastActive:new Date(Date.now()-1800000)},
{id:6,name:"Diana Prince",email:"diana@example.com",role:"Admin",status:"active",lastActive:new Date(Date.now()-900000)},
{id:7,name:"Eve Adams",email:"eve@example.com",role:"Customer",status:"active",lastActive:new Date(Date.now()-2700000)},
{id:8,name:"Frank Miller",email:"frank@example.com",role:"Staff",status:"inactive",lastActive:new Date(Date.now()-172800000)}
];
document.getElementById("summaryUsers").textContent=sampleUsers.length;

const catCtx=document.getElementById("salesByCategoryChart");
if(catCtx){new Chart(catCtx,{type:"doughnut",data:{labels:["Electronics","Audio","Charging","Wearables","Other"],datasets:[{data:[42,18,15,12,13],backgroundColor:["#2f66d6","#4ade80","#f093fb","#ef4444","#6b7280"]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}}}});}

const regionCtx=document.getElementById("revenueByRegionChart");
if(regionCtx){new Chart(regionCtx,{type:"doughnut",data:{labels:["North America","Europe","Asia","Other"],datasets:[{data:[45,25,20,10],backgroundColor:["#2f66d6","#4ade80","#f093fb","#ef4444"]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}}}});}

const topBody=document.getElementById("topProductsBody");
if(topBody){
  const topItems=items.slice(0,5).map(i=>({name:i.name,category:"Electronics",returned:Math.floor(Math.random()*5),sold:Math.floor(Math.random()*50)+10,stock:i.qty,stack:Math.floor(Math.random()*100)+20}));
  topBody.innerHTML=topItems.map(p=>`<tr>
      <td>${p.name}</td><td>${p.category}</td><td>${p.returned}</td><td>${p.sold}</td><td>${p.stock}</td><td>${p.stack}</td>
    </tr>`).join("") || `<tr><td colspan="6" class="notice">No data</td></tr>`;
}

});
