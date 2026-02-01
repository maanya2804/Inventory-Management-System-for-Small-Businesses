document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const items=getInventory();
const units=items.reduce((s,i)=>s+(Number(i.qty)||0),0);
const low=items.filter(i=>(Number(i.qty)||0)<=10).length;
const summary=getSalesSummary();

const kpiProducts=document.getElementById("kpiProducts");
const kpiProductsSub=document.getElementById("kpiProductsSub");
const kpiUnits=document.getElementById("kpiUnits");
const kpiUnitsSub=document.getElementById("kpiUnitsSub");
const kpiRevenue=document.getElementById("kpiRevenue");
const kpiRevenueSub=document.getElementById("kpiRevenueSub");

if(kpiProducts)kpiProducts.textContent=String(items.length);
if(kpiProductsSub)kpiProductsSub.textContent=`Low stock products: ${low}`;
if(kpiUnits)kpiUnits.textContent=String(units);
if(kpiUnitsSub)kpiUnitsSub.textContent="All quantities combined";
if(kpiRevenue)kpiRevenue.textContent=formatCurrency(summary.revenue);
if(kpiRevenueSub)kpiRevenueSub.textContent=`Total orders: ${summary.totalOrders}`;

// Add charts
function renderCharts(){
  // Order Status Chart
  const statusCtx=document.getElementById("orderStatusChart");
  if(statusCtx){
    const orders=getOrders();
    const statusData=[
      {status:"Pending",count:orders.filter(o=>o.status==="pending").length,color:"#ef4444"},
      {status:"Processing",count:orders.filter(o=>o.status==="processing").length,color:"#f59e0b"},
      {status:"Completed",count:orders.filter(o=>o.status==="completed").length,color:"#10b981"},
      {status:"Cancelled",count:orders.filter(o=>o.status==="cancelled").length,color:"#6b7280"}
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

  // Revenue Trend Chart
  const revenueCtx=document.getElementById("revenueTrendChart");
  if(revenueCtx){
    const last7Days=[];
    const revenueData=[];
    for(let i=6;i>=0;i--){
      const date=new Date();
      date.setDate(date.getDate()-i);
      last7Days.push(date.toLocaleDateString("en",{month:"short",day:"numeric"}));
      revenueData.push(Math.floor(Math.random()*5000)+1000);
    }
    new Chart(revenueCtx,{
      type:"line",
      data:{
        labels:last7Days,
        datasets:[{
          label:"Revenue",
          data:revenueData,
          borderColor:"#667eea",
          backgroundColor:"rgba(102,126,234,0.1)",
          fill:true,
          tension:0.3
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
}

renderCharts();

let orders=getOrders();
function renderOrders(){
const search=document.getElementById("orderSearch")?.value.toLowerCase()||"";
const status=document.getElementById("statusFilter")?.value||"";
let filtered=orders;
if(search)filtered=filtered.filter(o=>o.id.toLowerCase().includes(search)||o.customer.toLowerCase().includes(search)||(o.productName||o.itemName||'').toLowerCase().includes(search));
if(status)filtered=filtered.filter(o=>o.status===status);
const tbody=document.getElementById("ordersTableBody");if(!tbody)return;
tbody.innerHTML=filtered.map(o=>`<tr>
  <td>${o.id}</td>
  <td>${o.customer}</td>
  <td>${o.productName||o.itemName||'-'}</td>
  <td>${formatCurrency(o.total)}</td>
  <td>${new Date(o.createdAt).toLocaleDateString()}</td>
  <td><span class="badge ${o.status==='completed'?'badgeOk':o.status==='pending'?'badgeLow':'badgeMedium'}">${o.status}</span></td>
  <td><button class="btn btnPrimary" onclick="viewOrder('${o.id}')">View</button></td>
</tr>`).join("")||`<tr><td colspan="7" style="text-align:center;padding:40px;color:#64748b;">No orders found</td></tr>`;}
renderOrders();
document.getElementById("orderSearch")?.addEventListener("input",renderOrders);
document.getElementById("statusFilter")?.addEventListener("change",renderOrders);
document.getElementById("newOrderBtn")?.addEventListener("click",()=>{window.location.href="orders.html";});
function viewOrder(id){window.location.href=`orders.html?id=${id}`;}
});
