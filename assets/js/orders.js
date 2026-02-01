function setOrderMsg(text){const el=document.getElementById("orderMsg");if(el)el.textContent=text||"";}

function populateItems(){
const sel=document.getElementById("itemSelect");
if(!sel)return;
const items=getInventory();
sel.innerHTML=items.map(i=>`<option value="${i.id}">${i.name} (${i.sku})</option>`).join("");
if(items.length===0){sel.innerHTML=`<option value="">No products</option>`;}
updateAvailability();
}

function updateAvailability(){
const sel=document.getElementById("itemSelect");
const box=document.getElementById("availability");
if(!sel||!box)return;
const id=sel.value;
const it=getInventory().find(x=>x.id===id);
if(!it){box.value="";return;}
box.value=`In stock: ${it.qty} | Unit: ${formatCurrency(it.price)}`;
}

function renderOrders(){
const body=document.getElementById("ordersBody");
if(!body)return;
const orders=getOrders();
body.innerHTML=orders.map(o=>{
const dt=(o.createdAt||"").slice(0,10);
return `<tr>
  <td>${o.id}</td>
  <td>${dt}</td>
  <td>${o.customer}</td>
  <td>${o.sku}</td>
  <td>${o.itemName}</td>
  <td>${o.qty}</td>
  <td>${formatCurrency(o.unitPrice)}</td>
  <td>${formatCurrency(o.total)}</td>
</tr>`;
}).join("") || `<tr><td colspan="8" class="notice">No orders yet</td></tr>`;
}

document.addEventListener("DOMContentLoaded",()=>{requireAuth();
populateItems();
renderOrders();
const sel=document.getElementById("itemSelect");
if(sel)sel.addEventListener("change",updateAvailability);

const form=document.getElementById("orderForm");
if(form){
form.addEventListener("submit",(e)=>{e.preventDefault();
setOrderMsg("");
const customer=document.getElementById("customer").value;
const itemId=document.getElementById("itemSelect").value;
const qty=document.getElementById("orderQty").value;
const res=createOrder({customer,itemId,qty});
if(!res.ok){setOrderMsg(res.error||"Failed");return;}
setOrderMsg(`Order placed. Total: ${formatCurrency(res.order.total)}`);
form.reset();
populateItems();
renderOrders();
});
}
});
