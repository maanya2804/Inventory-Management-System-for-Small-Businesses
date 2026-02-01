document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const items=getInventory();
const low=items.filter(i=>(Number(i.qty)||0)<=10);
const today=new Date().toISOString().slice(0,10);
const todayOrders=getOrders().filter(o=>(o.createdAt||"").slice(0,10)===today);

const kpiProducts=document.getElementById("kpiProducts");
const kpiProductsSub=document.getElementById("kpiProductsSub");
const kpiLow=document.getElementById("kpiLow");
const kpiTodayOrders=document.getElementById("kpiTodayOrders");

if(kpiProducts)kpiProducts.textContent=String(items.length);
if(kpiProductsSub)kpiProductsSub.textContent=`Total products in inventory`;
if(kpiLow)kpiLow.textContent=String(low.length);
if(kpiTodayOrders)kpiTodayOrders.textContent=String(todayOrders.length);

const lowBody=document.getElementById("lowStockBody");
if(lowBody){
lowBody.innerHTML=low.map(i=>`<tr><td>${i.name}</td><td>${i.sku}</td><td>${i.qty}</td><td><span class="badge badgeLow">Low</span></td></tr>`).join("") || `<tr><td colspan="4" class="notice">No low stock items</td></tr>`;
}
});
