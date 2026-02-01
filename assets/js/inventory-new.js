document.addEventListener("DOMContentLoaded",()=>{requireAuth();
function renderStats(){const items=getInventory();const totalProducts=items.length;const lowStock=items.filter(i=>i.qty<10).length;const totalValue=items.reduce((s,i)=>s+(i.qty*i.price),0);const categories=new Set(items.map(i=>i.sku.split("-")[0])).size;
document.getElementById("totalProducts").textContent=totalProducts;
document.getElementById("lowStockCount").textContent=lowStock;
document.getElementById("totalValue").textContent="$"+(totalValue/1000).toFixed(1)+"K";
document.getElementById("categories").textContent=categories;}
function renderTable(){const items=getInventory();const tbody=document.getElementById("stockBody");if(!tbody)return;
tbody.innerHTML=items.map(i=>{const status=i.qty<10?"Low Stock":"In Stock";const statusClass=i.qty<10?"badgeLow":"badgeOk";const totalValue=i.qty*i.price;return `<tr>
  <td>${i.name}</td><td>${i.sku}</td><td>${i.qty}</td><td>${formatCurrency(i.price)}</td><td>${formatCurrency(totalValue)}</td><td><span class="badge ${statusClass}">${status}</span></td>
  <td><button class="btn" data-action="edit" data-id="${i.id}">✏️</button> <button class="btn btnDanger" data-action="delete" data-id="${i.id}">🗑️</button></td>
</tr>`;}).join("") || `<tr><td colspan="7" class="notice">No products</td></tr>`;}
renderStats();renderTable();
document.getElementById("addForm")?.addEventListener("submit",(e)=>{e.preventDefault();const fd=new FormData(e.target);const newItem={id:"i"+Date.now(),name:fd.get("name"),sku:fd.get("sku"),qty:Number(fd.get("qty")),price:Number(fd.get("price"))};
addInventoryItem(newItem);renderStats();renderTable();e.target.reset();alert("Product added!");});
document.addEventListener("click",e=>{
const btn=e.target.closest("button[data-action]");if(!btn)return;
const action=btn.getAttribute("data-action");const id=btn.getAttribute("data-id");
if(action==="edit"){const qty=prompt("Enter new quantity:");if(qty&&!isNaN(qty)){updateInventoryItem(id,{qty:Number(qty)});renderStats();renderTable();}}
if(action==="delete"){if(confirm("Delete this product?")){deleteInventoryItem(id);renderStats();renderTable();}}
});
document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))exportInventory();if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))window.location.href="settings.html";}));
});
