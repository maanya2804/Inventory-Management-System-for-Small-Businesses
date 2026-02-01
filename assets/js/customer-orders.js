document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const body=document.getElementById("ordersBody");if(!body)return;
const allOrders=getOrders();
console.log("All orders in storage:", allOrders);
const customerOrders=allOrders.filter(o=>o.customer==="Customer");
console.log("Customer orders:", customerOrders);
body.innerHTML=customerOrders.map(o=>{
const dt=(o.createdAt||"").slice(0,10);
console.log("Rendering order:", o);
// Handle multi-item orders
if(o.items && Array.isArray(o.items)){
const itemsHtml = o.items.map(item => 
  `<div style="padding: 5px 0; border-bottom: 1px solid #eee;">
    <strong>${item.itemName}</strong> (${item.sku})<br>
    Qty: ${item.qty} × ${formatCurrency(item.unitPrice)} = ${formatCurrency(item.total)}
  </div>`
).join('');
return `<tr>
  <td>${o.id}</td><td>${dt}</td><td>${itemsHtml}</td><td>${formatCurrency(o.total||0)}</td><td>${o.shippingAddress||"N/A"}</td>
</tr>`;
}
// Handle single item orders (backward compatibility)
const item=getInventory().find(i=>i.id===o.itemId);
const itemHtml = `<div style="padding: 5px 0;">
  <strong>${item?item.name:"N/A"}</strong> (${item?item.sku:"N/A"})<br>
  Qty: ${o.qty} × ${formatCurrency(item?item.price:0)} = ${formatCurrency(o.total||0)}
</div>`;
return `<tr>
  <td>${o.id}</td><td>${dt}</td><td>${itemHtml}</td><td>${formatCurrency(o.total||0)}</td><td>${o.shippingAddress||"N/A"}</td>
</tr>`;
}).join("") || `<tr><td colspan="5" class="notice">No orders yet</td></tr>`;
console.log("Orders rendered:", customerOrders.length);
});
