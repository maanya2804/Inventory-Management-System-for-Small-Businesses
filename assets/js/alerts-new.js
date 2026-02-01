document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const sampleAlerts=[
{timestamp:new Date().toISOString(),type:"Low Stock",message:"Stapler quantity is below threshold (8 remaining)",status:"active"},
{timestamp:new Date(Date.now()-3600000).toISOString(),type:"New Order",message:"Customer placed order for Bluetooth Earbuds",status:"active"},
{timestamp:new Date(Date.now()-7200000).toISOString(),type:"System",message:"Daily backup completed successfully",status:"resolved"},
{timestamp:new Date(Date.now()-10800000).toISOString(),type:"Low Stock",message:"Power Bank 10000mAh quantity is below threshold (12 remaining)",status:"active"},
{timestamp:new Date(Date.now()-86400000).toISOString(),type:"System",message:"New user registration: Bob Smith",status:"resolved"},
{timestamp:new Date(Date.now()-172800000).toISOString(),type:"Critical",message:"Server CPU usage exceeded 90%",status:"active"}
];
const total=sampleAlerts.length;const active=sampleAlerts.filter(a=>a.status==="active").length;const resolved=sampleAlerts.filter(a=>a.status==="resolved").length;const critical=sampleAlerts.filter(a=>a.type==="Critical").length;
document.getElementById("totalAlerts").textContent=total;
document.getElementById("activeAlerts").textContent=active;
document.getElementById("resolvedAlerts").textContent=resolved;
document.getElementById("criticalAlerts").textContent=critical;
const tbody=document.getElementById("alertsBody");if(!tbody)return;
tbody.innerHTML=sampleAlerts.map(a=>`<tr>
  <td>${new Date(a.timestamp).toLocaleString()}</td>
  <td><span class="badge ${a.type==="Low Stock"?"badgeLow":a.type==="Critical"?"badgeDanger":a.type==="System"?"badgeOk":"badgePrimary"}">${a.type}</span></td>
  <td>${a.message}</td>
  <td><span class="badge ${a.status==="active"?"badgeLow":"badgeOk"}">${a.status}</span></td>
  <td><button class="btn btnPrimary" data-action="resolve" data-id="${a.timestamp}">Resolve</button></td>
</tr>`).join("") || `<tr><td colspan="5" class="notice">No alerts</td></tr>`;
document.addEventListener("click",e=>{
const btn=e.target.closest("button[data-action='resolve']");if(!btn)return;
btn.closest("tr").querySelector(".badge:last-child").textContent="resolved";
btn.closest("tr").querySelector(".badge:last-child").className="badge badgeOk";
btn.remove();
const activeEl=document.getElementById("activeAlerts");const resolvedEl=document.getElementById("resolvedAlerts");
if(activeEl)activeEl.textContent=parseInt(activeEl.textContent)-1;
if(resolvedEl)resolvedEl.textContent=parseInt(resolvedEl.textContent)+1;
});
document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))alert("Export functionality coming soon!");if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))window.location.href="settings.html";}));
});
