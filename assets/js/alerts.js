document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const sampleAlerts=[
{timestamp:new Date().toISOString(),type:"Low Stock",message:"Stapler quantity is below threshold (8 remaining)",status:"active"},
{timestamp:new Date(Date.now()-3600000).toISOString(),type:"New Order",message:"Customer placed order for Bluetooth Earbuds",status:"active"},
{timestamp:new Date(Date.now()-7200000).toISOString(),type:"System",message:"Daily backup completed successfully",status:"resolved"},
{timestamp:new Date(Date.now()-10800000).toISOString(),type:"Low Stock",message:"Power Bank 10000mAh quantity is below threshold (12 remaining)",status:"active"},
{timestamp:new Date(Date.now()-86400000).toISOString(),type:"System",message:"New user registration: Bob Smith",status:"resolved"}
];
const tbody=document.getElementById("alertsBody");if(!tbody)return;
tbody.innerHTML=sampleAlerts.map(a=>`<tr>
  <td>${new Date(a.timestamp).toLocaleString()}</td>
  <td><span class="badge ${a.type==="Low Stock"?"badgeLow":a.type==="System"?"badgeOk":"badgePrimary"}">${a.type}</span></td>
  <td>${a.message}</td>
  <td><span class="badge ${a.status==="active"?"badgeLow":"badgeOk"}">${a.status}</span></td>
  <td><button class="btn" data-action="resolve" data-id="${a.timestamp}">Resolve</button></td>
</tr>`).join("") || `<tr><td colspan="5" class="notice">No alerts</td></tr>`;
document.addEventListener("click",e=>{
const btn=e.target.closest("button[data-action='resolve']");if(!btn)return;
btn.closest("tr").querySelector(".badge:last-child").textContent="resolved";
btn.closest("tr").querySelector(".badge:last-child").className="badge badgeOk";
btn.remove();
});
});
