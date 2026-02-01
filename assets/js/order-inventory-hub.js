document.addEventListener("DOMContentLoaded",()=>{requireAuth();
let orders=getOrders();
function renderOrders(){
const search=document.getElementById("orderSearch")?.value.toLowerCase()||"";
const status=document.getElementById("statusFilter")?.value||"";
let filtered=orders;
if(search)filtered=filtered.filter(o=>o.id.toLowerCase().includes(search)||o.customer.toLowerCase().includes(search)||o.itemName.toLowerCase().includes(search));
if(status)filtered=filtered.filter(o=>o.status===status);
const tbody=document.getElementById("ordersTableBody");if(!tbody)return;
tbody.innerHTML=filtered.map(o=>`<tr>
  <td>${o.id}</td>
  <td><div>${o.customer}</div><small style="color:var(--muted)">${o.customer.replace(/\s+/g,".").toLowerCase()}@example.com</small></td>
  <td>${o.qty}</td>
  <td>${formatCurrency(o.total)}</td>
  <td>${(o.createdAt||"").slice(0,10)}</td>
  <td><span class="badge ${o.status==="completed"?"badgeOk":o.status==="pending"?"badgeLow":"badgeDanger"}">${o.status||"pending"}</span></td>
  <td>
    <button class="btn" data-action="view" data-id="${o.id}" title="View">👁</button>
    ${o.status!=="completed"?`<button class="btn btnSuccess" data-action="approve" data-id="${o.id}" title="Approve">✓</button>`:""}
    ${o.status!=="cancelled"?`<button class="btn btnDanger" data-action="cancel" data-id="${o.id}" title="Cancel">✗</button>`:""}
  </td>
</tr>`).join("") || `<tr><td colspan="7" class="notice">No orders</td></tr>`;}
renderOrders();
document.getElementById("orderSearch")?.addEventListener("input",renderOrders);
document.getElementById("statusFilter")?.addEventListener("change",renderOrders);
document.getElementById("newOrderBtn")?.addEventListener("click",()=>alert("New Order form coming soon!"));
document.addEventListener("click",e=>{
const btn=e.target.closest("button[data-action]");if(!btn)return;
const action=btn.getAttribute("data-action");const id=btn.getAttribute("data-id");
if(action==="view"){alert(`View order ${id}`);}
else if(action==="approve"){const idx=orders.findIndex(o=>o.id===id);if(idx!==-1){orders[idx].status="completed";saveOrders(orders);renderOrders();}}
else if(action==="cancel"){const idx=orders.findIndex(o=>o.id===id);if(idx!==-1){orders[idx].status="cancelled";saveOrders(orders);renderOrders();}}
});
});
