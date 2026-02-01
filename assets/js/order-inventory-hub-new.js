document.addEventListener("DOMContentLoaded",()=>{requireAuth();
let orders=getOrders();
function renderStats(){const total=orders.length;const pending=orders.filter(o=>!o.status||o.status==="pending").length;const completed=orders.filter(o=>o.status==="completed").length;const revenue=orders.reduce((s,o)=>s+(o.total||0),0);
document.getElementById("totalOrders").textContent=total;
document.getElementById("pendingOrders").textContent=pending;
document.getElementById("completedOrders").textContent=completed;
document.getElementById("totalRevenue").textContent="$"+(revenue/1000).toFixed(1)+"K";}
function renderOrders(){
const search=document.getElementById("orderSearch")?.value.toLowerCase()||"";
const status=document.getElementById("statusFilter")?.value||"";
let filtered=orders;
if(search)filtered=filtered.filter(o=>o.id.toLowerCase().includes(search)||o.customer.toLowerCase().includes(search)||(o.productName||o.itemName||'').toLowerCase().includes(search));
if(status)filtered=filtered.filter(o=>o.status===status);
const tbody=document.getElementById("ordersTableBody");if(!tbody)return;
tbody.innerHTML=filtered.map(o=>`<tr>
  <td>${o.id}</td>
  <td><div>${o.customer}</div><small style="color:var(--muted)">${o.customer.replace(/\s+/g,".").toLowerCase()}@example.com</small></td>
  <td>${o.productName || o.itemName || 'N/A'}</td>
  <td>${formatCurrency(o.total)}</td>
  <td>${(o.createdAt||"").slice(0,10)}</td>
  <td><span class="badge ${o.status==="completed"?"badgeOk":o.status==="cancelled"?"badgeDanger":"badgeLow"}">${o.status||"pending"}</span></td>
  <td>
    <button class="btn" data-action="view" data-id="${o.id}" title="View">👁</button>
    ${o.status!=="completed"?`<button class="btn btnSuccess" data-action="approve" data-id="${o.id}" title="Approve">✓</button>`:""}
    ${o.status!=="cancelled"?`<button class="btn btnDanger" data-action="cancel" data-id="${o.id}" title="Cancel">✗</button>`:""}
  </td>
</tr>`).join("") || `<tr><td colspan="7" class="notice">No orders</td></tr>`;}
renderStats();renderOrders();
document.getElementById("orderSearch")?.addEventListener("input",()=>{renderOrders();renderStats();});
document.getElementById("statusFilter")?.addEventListener("change",()=>{renderOrders();renderStats();});
document.getElementById("newOrderBtn")?.addEventListener("click",()=>{window.location.href="dashboard-admin.html";});
document.addEventListener("click",e=>{
const btn=e.target.closest("button[data-action]");if(!btn)return;
const action=btn.getAttribute("data-action");const id=btn.getAttribute("data-id");
if(action==="view"){const order=orders.find(o=>o.id===id);if(order){alert(`Order Details:\n\nID: ${order.id}\nCustomer: ${order.customer}\nProduct: ${order.productName || order.itemName || 'N/A'}\nTotal: ${formatCurrency(order.total)}\nStatus: ${order.status}\nDate: ${(order.createdAt||'').slice(0,10)}`);}else{alert('Order not found');}}
else if(action==="approve"){const idx=orders.findIndex(o=>o.id===id);if(idx!==-1){orders[idx].status="completed";saveOrders(orders);renderStats();renderOrders();}}
else if(action==="cancel"){const idx=orders.findIndex(o=>o.id===id);if(idx!==-1){orders[idx].status="cancelled";saveOrders(orders);renderStats();renderOrders();}}
});
document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))alert("Export functionality coming soon!");if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))window.location.href="settings.html";}));
});
