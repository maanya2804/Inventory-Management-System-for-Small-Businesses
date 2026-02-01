function getCart(){return loadJson(StorageKeys.cart,[]);}
function saveCart(cart){saveJson(StorageKeys.cart,cart);}
function addToCart(itemId,qty){console.log("addToCart called with:", itemId, qty);const cart=getCart();const it=getInventory().find(x=>x.id===itemId);if(!it){console.log("Item not found:", itemId);return false;}
const existing=cart.find(x=>x.itemId===itemId);
if(existing){console.log("Item exists in cart, updating quantity from", existing.qty, "to", existing.qty + qty);existing.qty+=qty;existing.total=Number(existing.unitPrice)*existing.qty;}
else{console.log("Adding new item to cart");cart.push({itemId,qty,name:it.name,sku:it.sku,unitPrice:it.price,total:Number(it.price)*qty});}
console.log("Cart after adding:", cart);
saveCart(cart);return true;}

function removeFromCart(itemId){const cart=getCart();saveCart(cart.filter(x=>x.itemId!==itemId));}
function updateCartQty(itemId,qty){const cart=getCart();const it=cart.find(x=>x.itemId===itemId);if(!it)return;
if(qty<=0){removeFromCart(itemId);}else{it.qty=qty;it.total=Number(it.unitPrice)*qty;}saveCart(cart);}

function renderShop(){const items=getInventory();const body=document.getElementById("shopBody");if(!body)return;
body.innerHTML=items.map(i=>`<tr>
  <td>${i.name}</td><td>${i.sku}</td><td>${i.qty}</td><td>${formatCurrency(i.price)}</td>
  <td><button class="btn" data-action="add" data-id="${i.id}">Add to Cart</button></td>
</tr>`).join("") || `<tr><td colspan="5" class="notice">No products</td></tr>`;}

function renderCart(){const cart=getCart();console.log("renderCart called, cart:", cart);console.log("Cart details:", cart.map(c=>({id:c.itemId,name:c.name,qty:c.qty,total:c.total})));const body=document.getElementById("cartBody");const totalEl=document.getElementById("cartTotal");console.log("cartBody element:", body);console.log("cartTotal element:", totalEl);if(!body){console.error("cartBody element not found!");return;}
const html=cart.map(c=>`<tr>
  <td>${c.name}</td>
  <td><input type="number" min="1" value="${c.qty}" data-action="qty" data-id="${c.itemId}" style="width:60px;"></td>
  <td>${formatCurrency(c.unitPrice)}</td>
  <td>${formatCurrency(c.total)}</td>
  <td><button class="btn btnDanger" data-action="remove" data-id="${c.itemId}">Remove</button></td>
</tr>`).join("") || `<tr><td colspan="5" class="notice">Cart empty</td></tr>`;
console.log("Setting cart HTML:", html);
body.innerHTML=html;
// Force DOM refresh
body.style.display='none';
body.offsetHeight; // Trigger reflow
body.style.display='';
const total=cart.reduce((s,c)=>s+(Number(c.total)||0),0);
if(totalEl){totalEl.textContent=`Total: ${formatCurrency(total)}`;console.log("Set total to:", totalEl.textContent);}else{console.error("cartTotal element not found!");}
console.log("Cart rendered with total:", total);
updateCartBadge();
}

// Update cart badge in sidebar
function updateCartBadge(){
const cart=getCart();
const cartLink=document.querySelector('a[data-nav="cart"]');
if(cartLink){
const count=cart.reduce((sum,item)=>sum+item.qty,0);
cartLink.innerHTML=`Cart ${count>0?`<span style="background:#667eea;color:white;border-radius:10px;padding:2px 6px;font-size:11px;margin-left:5px;">${count}</span>`:''}`;
}
}

document.addEventListener("DOMContentLoaded",()=>{requireAuth();
renderShop();renderCart();
updateCartBadge();

// Handle sidebar navigation
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    const navType = this.getAttribute('data-nav');
    if (navType === 'cart') {
      e.preventDefault();
      document.getElementById('cartSection').scrollIntoView({behavior: 'smooth'});
      document.querySelector('.topbar .title').textContent = 'Shopping Cart';
    } else if (navType === 'dashboard') {
      document.querySelector('.topbar .title').textContent = 'Shop';
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  });
});

// Handle hash navigation on page load
if(window.location.hash === '#cart'){
document.getElementById('cartSection').scrollIntoView({behavior: 'smooth'});
document.querySelector('.topbar .title').textContent = 'Shopping Cart';
}
const placeBtn=document.getElementById("placeOrderBtn");const msg=document.getElementById("cartMsg");
if(placeBtn)placeBtn.addEventListener("click",()=>{
console.log("Place Order button clicked");
const cart=getCart();console.log("Current cart:", cart);
if(cart.length===0){if(msg)msg.textContent="Cart empty";return;}

// Validate shipping address
const shipName=document.getElementById("shipName").value.trim();
const shipPhone=document.getElementById("shipPhone").value.trim();
const shipAddress=document.getElementById("shipAddress").value.trim();
const shipCity=document.getElementById("shipCity").value.trim();
const shipPostal=document.getElementById("shipPostal").value.trim();

if(!shipName||!shipPhone||!shipAddress||!shipCity||!shipPostal){
if(msg)msg.textContent="Please fill in all shipping address fields";
return;
}

const shippingAddress = shipName + ", " + shipAddress + ", " + shipCity + ", " + shipPostal + ", Phone: " + shipPhone;
console.log("Shipping address:", shippingAddress);

const orderItems=cart.map(c=>({itemId:c.itemId,qty:c.qty}));
console.log("Order items to create:", orderItems);
let allOk=true;let errorMsg="";
for(const ci of orderItems){const it=getInventory().find(x=>x.id===ci.itemId);if(!it){errorMsg="Item not found";allOk=false;break;}
if(it.qty<ci.qty){errorMsg=`Not enough stock for ${it.name}`;allOk=false;break;}}
if(!allOk){if(msg)msg.textContent=errorMsg;return;}
console.log("Creating single order with multiple items...");
// Create a single order with all items
const orderData = {
  customer: "Customer",
  items: orderItems,
  shippingAddress: shippingAddress
};
const result = createOrder(orderData);
console.log("Order creation result:", result);
console.log("Orders after creation:", getOrders());
console.log("Clearing cart...");
saveCart([]);renderCart();renderShop();
// Clear shipping form
document.getElementById("shipName").value="";
document.getElementById("shipPhone").value="";
document.getElementById("shipAddress").value="";
document.getElementById("shipCity").value="";
document.getElementById("shipPostal").value="";
if(msg)msg.textContent="Order placed! Check My Orders page.";
console.log("Order placed successfully!");
});

// Setup event listeners for shop table
const shopBody=document.getElementById("shopBody");
console.log("shopBody element:", shopBody);
if(shopBody){
shopBody.addEventListener("click",e=>{
console.log("Click detected on shopBody");
const btn=e.target.closest("button[data-action='add']");
console.log("Add button found:", btn);
if(btn){const id=btn.getAttribute("data-id");console.log("Add button clicked:", id);
btn.textContent="Added!";
btn.style.background="#28a745";
setTimeout(()=>{btn.textContent="Add to Cart";btn.style.background="";},500);
addToCart(id,1);renderCart();updateCartBadge();}
});
}else{
console.error("shopBody element not found!");
}

// Setup event listeners for cart table
const cartBody=document.getElementById("cartBody");
if(cartBody){cartBody.addEventListener("click",e=>{
const btn=e.target.closest("button[data-action='remove']");
if(btn){const id=btn.getAttribute("data-id");removeFromCart(id);renderCart();updateCartBadge();}
});
cartBody.addEventListener("change",e=>{
if(e.target.matches("input[data-action='qty']")){
const id=e.target.getAttribute("data-id");
const qty=Number(e.target.value);
updateCartQty(id,qty);renderCart();updateCartBadge();}
});}

// Test cart functionality
const testBtn=document.getElementById("testCartBtn");
if(testBtn){testBtn.addEventListener("click",()=>{
console.log("Test cart button clicked");
const items=getInventory();
if(items.length>0){addToCart(items[0].id,1);renderCart();updateCartBadge();console.log("Added first item to cart for testing");}
});}

// Refresh cart functionality
const refreshBtn=document.getElementById("refreshCartBtn");
if(refreshBtn){refreshBtn.addEventListener("click",()=>{
console.log("Refresh cart button clicked");
renderCart();
console.log("Cart refreshed");
});}
});
