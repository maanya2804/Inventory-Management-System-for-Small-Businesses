function renderInventory(){
const items=getInventory();
const body=document.getElementById("invBody");
if(!body)return;
body.innerHTML=items.map(i=>{
const qty=Number(i.qty)||0;
const low=qty<=10;
const badge=low?`<span class="badge badgeLow">Low</span>`:`<span class="badge badgeOk">OK</span>`;
return `<tr>
  <td>${i.name}</td>
  <td>${i.sku}</td>
  <td>${qty}</td>
  <td>${formatCurrency(i.price)}</td>
  <td>${badge}</td>
  <td>
    <div class="actions">
      <button class="btn" type="button" data-action="edit" data-id="${i.id}">Edit</button>
      <button class="btn btnDanger" type="button" data-action="delete" data-id="${i.id}">Delete</button>
    </div>
  </td>
</tr>`;
}).join("") || `<tr><td colspan="6" class="notice">No products. Add one above.</td></tr>`;
}

function setMsg(text){const el=document.getElementById("invMsg");if(el)el.textContent=text||"";}

document.addEventListener("DOMContentLoaded",()=>{requireAuth();
renderInventory();
const form=document.getElementById("addItemForm");
if(form){
form.addEventListener("submit",(e)=>{e.preventDefault();
setMsg("");
const name=document.getElementById("pName").value.trim();
const sku=document.getElementById("pSku").value.trim();
const qty=Number(document.getElementById("pQty").value);
const price=Number(document.getElementById("pPrice").value);
if(!name||!sku){setMsg("Enter product name and SKU");return;}
if(!Number.isFinite(qty)||qty<0){setMsg("Invalid quantity");return;}
if(!Number.isFinite(price)||price<0){setMsg("Invalid price");return;}
addInventoryItem({id:"i"+Date.now(),name,sku,qty,price});
form.reset();
setMsg("Product added");
renderInventory();
});
}

const body=document.getElementById("invBody");
if(body){
body.addEventListener("click",(e)=>{
const btn=e.target.closest("button[data-action]");
if(!btn)return;
const action=btn.getAttribute("data-action");
const id=btn.getAttribute("data-id");
if(action==="delete"){
if(confirm("Delete this product?")){
deleteInventoryItem(id);
renderInventory();
}
return;
}
if(action==="edit"){
const items=getInventory();
const it=items.find(x=>x.id===id);
if(!it)return;
const newQty=prompt("New quantity",String(it.qty));
if(newQty===null)return;
const newPrice=prompt("New unit price",String(it.price));
if(newPrice===null)return;
const q=Number(newQty);const p=Number(newPrice);
if(!Number.isFinite(q)||q<0){setMsg("Invalid quantity");return;}
if(!Number.isFinite(p)||p<0){setMsg("Invalid price");return;}
updateInventoryItem(id,{qty:q,price:p});
setMsg("Updated");
renderInventory();
}
});
}

// Add export functionality
document.addEventListener("DOMContentLoaded",()=>{
  const exportButtons = document.querySelectorAll(".dashboardActions button");
  exportButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const text = e.target.textContent;
      if (text.includes("Export")) {
        exportInventory();
      } else if (text.includes("Refresh")) {
        location.reload();
      } else if (text.includes("Settings")) {
        window.location.href = "settings.html";
      }
    });
  });
});
});
