const StorageKeys={session:"ims_session",inventory:"ims_inventory",orders:"ims_orders",cart:"ims_cart"};

function loadJson(key,fallback){try{const raw=localStorage.getItem(key);if(!raw)return fallback;return JSON.parse(raw);}catch{return fallback;}}
function saveJson(key,value){localStorage.setItem(key,JSON.stringify(value));}

function seedData(){
  const inv=loadJson(StorageKeys.inventory,null);
  if(!inv || !inv[0].name.includes('📓')){
    saveJson(StorageKeys.inventory,[
      {id:"i1",name:"📓 Notebook",sku:"NB-001",qty:40,price:50},
      {id:"i2",name:"🖊️ Pen Pack",sku:"PP-010",qty:25,price:30},
      {id:"i3",name:"🖇️ Stapler",sku:"ST-200",qty:8,price:120},
      {id:"i4",name:"🎧 Bluetooth Earbuds",sku:"AU-BE01",qty:32,price:899},
      {id:"i5",name:"🎧 Wireless Headphones",sku:"AU-WH02",qty:18,price:1599},
      {id:"i6",name:"🔌 USB-C Cable",sku:"CH-UC03",qty:75,price:199},
      {id:"i7",name:"⚡ Fast Charger 20W",sku:"CH-FC04",qty:45,price:449},
      {id:"i8",name:"🔋 Power Bank 10000mAh",sku:"CH-PB05",qty:28,price:799},
      {id:"i9",name:"⌚ Smart Watch",sku:"WE-SW06",qty:12,price:2999},
      {id:"i10",name:"🏃 Fitness Band",sku:"WE-FB07",qty:22,price:1299},
      {id:"i11",name:"📱 Phone Case Pro",sku:"MA-PC08",qty:60,price:299},
      {id:"i12",name:"🛡️ Screen Protector",sku:"MA-SP09",qty:88,price:149},
      {id:"i13",name:"🚗 Car Mount Holder",sku:"MA-CM10",qty:15,price:399},
      {id:"i14",name:"🔊 Portable Speaker",sku:"AU-PS11",qty:9,price:1199},
      {id:"i15",name:"🖱️ Wireless Mouse",sku:"MA-WM12",qty:34,price:599},
      {id:"i16",name:"🔌 USB Hub 4-Port",sku:"CH-UH13",qty:21,price:349},
      {id:"i17",name:"💍 Smart Ring",sku:"WE-SR14",qty:7,price:1899},
      {id:"i18",name:"🔋 Charging Pad",sku:"CH-CP15",qty:19,price:699},
      {id:"i19",name:"🎮 Gaming Headset",sku:"AU-GH16",qty:11,price:2499},
      {id:"i20",name:"💻 Laptop Stand",sku:"MA-LS17",qty:13,price:799},
      {id:"i21",name:"⌨️ Mechanical Keyboard RGB",sku:"AU-MK18",qty:16,price:2499},
      {id:"i22",name:"🖱️ Gaming Mouse Pad XL",sku:"MA-MP19",qty:24,price:499},
      {id:"i23",name:"🔌 HDMI to VGA Adapter",sku:"CH-HV20",qty:38,price:299},
      {id:"i24",name:"🔌 USB-C to HDMI Cable",sku:"CH-CH21",qty:31,price:599},
      {id:"i25",name:"🔋 Wireless Charging Pad",sku:"CH-WP22",qty:27,price:799},
      {id:"i26",name:"🔊 Bluetooth Speaker Mini",sku:"AU-BS23",qty:19,price:1299},
      {id:"i27",name:"📹 Smartphone Gimbal",sku:"MA-SG24",qty:8,price:3499},
      {id:"i28",name:"🔌 USB-C Hub 7-in-1",sku:"CH-UH25",qty:14,price:1199},
      {id:"i29",name:"💡 LED Desk Lamp",sku:"MA-DL26",qty:11,price:899},
      {id:"i30",name:"📹 Webcam HD 1080p",sku:"AU-WC27",qty:22,price:1799},
      {id:"i31",name:"🎤 Microphone USB",sku:"AU-MU28",qty:9,price:2299},
      {id:"i32",name:"🔧 Cable Management Sleeve",sku:"MA-CM29",qty:45,price:199},
      {id:"i33",name:"🖥️ Monitor Stand with Drawer",sku:"MA-MS30",qty:7,price:1499},
      {id:"i34",name:"🎧 Wireless Earbuds Pro",sku:"AU-WE31",qty:28,price:3499},
      {id:"i35",name:"💡 Smart Light Bulb",sku:"MA-SL32",qty:33,price:699},
      {id:"i36",name:"💾 Portable SSD 1TB",sku:"CH-PS33",qty:12,price:4999},
      {id:"i37",name:"🌐 Ethernet Cable Cat6",sku:"CH-EC34",qty:50,price:249},
      {id:"i38",name:"📱 Phone Tripod Flexible",sku:"MA-PT35",qty:20,price:399},
      {id:"i39",name:"🚗 Car Charger Dual USB",sku:"CH-CC36",qty:41,price:449},
      {id:"i40",name:"🔌 Smart Plug WiFi",sku:"MA-SP37",qty:26,price:799}
    ]);
  }
  const orders=loadJson(StorageKeys.orders,null);
  if(!orders){
    saveJson(StorageKeys.orders,[]);
  }
}

function getSession(){return loadJson(StorageKeys.session,null);} 
function setSession(session){saveJson(StorageKeys.session,session);} 
function clearSession(){localStorage.removeItem(StorageKeys.session);} 

function getInventory(){return loadJson(StorageKeys.inventory,[]);} 
function saveInventory(items){saveJson(StorageKeys.inventory,items);} 

function addInventoryItem(item){const items=getInventory();items.push(item);saveInventory(items);} 
function updateInventoryItem(id,patch){const items=getInventory();const idx=items.findIndex(x=>x.id===id);if(idx===-1)return false;items[idx]={...items[idx],...patch};saveInventory(items);return true;} 
function deleteInventoryItem(id){const items=getInventory().filter(x=>x.id!==id);saveInventory(items);} 

function getOrders(){return loadJson(StorageKeys.orders,[]);}
function saveOrders(orders){saveJson(StorageKeys.orders,orders);} 

function createOrder({customer,itemId,qty,shippingAddress,items}){const inventory=getInventory();
// Handle single item order (backward compatibility)
if(itemId && qty){
const it=inventory.find(x=>x.id===itemId);if(!it)return{ok:false,error:"Item not found"};const q=Number(qty);
if(!Number.isFinite(q)||q<=0)return{ok:false,error:"Invalid quantity"};
if(it.qty<q)return{ok:false,error:"Not enough stock"};
const price=Number(it.price)||0;const total=price*q;
const order={id:"o"+Date.now(),createdAt:new Date().toISOString(),customer:String(customer||"").trim()||"Walk-in",itemId:it.id,itemName:it.name,sku:it.sku,qty:q,unitPrice:price,total,shippingAddress:shippingAddress||"",items:[{itemId:it.id,itemName:it.name,sku:it.sku,qty:q,unitPrice:price,total}]};
it.qty=Number(it.qty)-q;saveInventory(inventory);
const orders=getOrders();orders.unshift(order);saveOrders(orders);
return{ok:true,order};}
// Handle multi-item order
if(!items||!Array.isArray(items)||items.length===0)return{ok:false,error:"No items in order"};
let orderTotal=0;const orderItems=[];
for(const item of items){const it=inventory.find(x=>x.id===item.itemId);if(!it)return{ok:false,error:"Item not found: "+item.itemId};const q=Number(item.qty);
if(!Number.isFinite(q)||q<=0)return{ok:false,error:"Invalid quantity for "+it.name};
if(it.qty<q)return{ok:false,error:"Not enough stock for "+it.name};
const price=Number(it.price)||0;const total=price*q;
orderItems.push({itemId:it.id,itemName:it.name,sku:it.sku,qty:q,unitPrice:price,total});
orderTotal+=total;
it.qty=Number(it.qty)-q;}
const order={id:"o"+Date.now(),createdAt:new Date().toISOString(),customer:String(customer||"").trim()||"Walk-in",shippingAddress:shippingAddress||"",items:orderItems,total:orderTotal};
saveInventory(inventory);
const orders=getOrders();orders.unshift(order);saveOrders(orders);
return{ok:true,order};}

function getSalesSummary(){const orders=getOrders();const revenue=orders.reduce((s,o)=>s+(Number(o.total)||0),0);const totalOrders=orders.length;const byDay={};
for(const o of orders){const day=(o.createdAt||"").slice(0,10)||"unknown";byDay[day]=(byDay[day]||0)+(Number(o.total)||0);} 
const daily=Object.entries(byDay).sort((a,b)=>b[0].localeCompare(a[0])).map(([day,total])=>({day,total}));
return{revenue,totalOrders,daily};}

function formatCurrency(n){const v=Number(n)||0;return "₹"+v.toFixed(2);}
