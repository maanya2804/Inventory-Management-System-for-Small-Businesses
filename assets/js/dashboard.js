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

const body=document.getElementById("recentOrdersBody");
if(body){
const orders=getOrders().slice(0,7);
body.innerHTML=orders.map(o=>{
const dt=(o.createdAt||"").slice(0,10);
return `<tr><td>${o.id}</td><td>${dt}</td><td>${o.customer}</td><td>${o.itemName}</td><td>${o.qty}</td><td>${formatCurrency(o.total)}</td></tr>`;
}).join("") || `<tr><td colspan="6" class="notice">No orders yet</td></tr>`;
}
});
