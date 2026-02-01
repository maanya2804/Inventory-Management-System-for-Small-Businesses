document.addEventListener("DOMContentLoaded",()=>{requireAuth();
function renderStats(){const items=getInventory();const orders=getOrders();const today=new Date().toDateString();
const todayOrders=orders.filter(o=>new Date(o.createdAt).toDateString()===today);
const lowStockItems=items.filter(i=>i.qty<10);
const completedToday=todayOrders.filter(o=>o.status==="completed").length;

document.getElementById("totalProducts").textContent=items.length;
document.getElementById("lowStockCount").textContent=lowStockItems.length;
document.getElementById("todayOrders").textContent=todayOrders.length;
document.getElementById("completedOrders").textContent=completedToday;}

function renderLowStock(){const items=getInventory().filter(i=>i.qty<10);
const tbody=document.getElementById("lowStockBody");if(!tbody)return;
tbody.innerHTML=items.map(i=>`<tr>
  <td>${i.name}</td>
  <td>${i.sku}</td>
  <td>${i.qty}</td>
  <td><span class="badge badgeLow">Low Stock</span></td>
  <td><button class="btn btnPrimary" onclick="window.location.href='inventory.html'">Restock</button></td>
</tr>`).join("") || `<tr><td colspan="5" style="text-align: center; padding: 40px; color: #64748b;">No low stock items</td></tr>`;}

function renderCharts(){
  const items=getInventory();
  const orders=getOrders();
  const today=new Date().toDateString();
  const todayOrders=orders.filter(o=>new Date(o.createdAt).toDateString()===today);
  const completedToday=todayOrders.filter(o=>o.status==="completed").length;

  // Today's Performance Chart
  const todayCtx=document.getElementById("todayPerformanceChart");
  if(todayCtx){
    const hours=["9AM","10AM","11AM","12PM","1PM","2PM","3PM","4PM","5PM"];
    const revenueData=[0,800,1200,600,1500,900,1100,700,400];
    new Chart(todayCtx,{
      type:"bar",
      data:{
        labels:hours,
        datasets:[{
          label:"Revenue",
          data:revenueData,
          backgroundColor:"#667eea",
          borderColor:"#667eea",
          borderWidth:1
        }]
      },
      options:{
        responsive:true,
        maintainAspectRatio:false,
        scales:{
          y:{beginAtZero:true,ticks:{callback:function(v){return "$"+v}}}
        },
        plugins:{legend:{display:false}}
      }
    });
  }

  // Order Status Chart
  const statusCtx=document.getElementById("orderStatusChart");
  if(statusCtx){
    const statusData=[
      {status:"Pending",count:todayOrders.filter(o=>o.status==="pending").length,color:"#ef4444"},
      {status:"Processing",count:todayOrders.filter(o=>o.status==="processing").length,color:"#f59e0b"},
      {status:"Completed",count:completedToday,color:"#10b981"},
      {status:"Cancelled",count:todayOrders.filter(o=>o.status==="cancelled").length,color:"#6b7280"}
    ];
    new Chart(statusCtx,{
      type:"doughnut",
      data:{
        labels:statusData.map(s=>s.status),
        datasets:[{
          data:statusData.map(s=>s.count),
          backgroundColor:statusData.map(s=>s.color)
        }]
      },
      options:{
        responsive:true,
        maintainAspectRatio:false,
        plugins:{
          legend:{position:"bottom"}
        }
      }
    });
  }
}

document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export")){exportLowStockReport();}if(text.includes("Refresh")){renderStats();renderLowStock();renderCharts();}if(text.includes("Settings"))window.location.href="settings.html";}));
renderStats();renderLowStock();renderCharts();
});
