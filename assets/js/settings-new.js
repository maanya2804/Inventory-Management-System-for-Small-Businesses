document.addEventListener("DOMContentLoaded",()=>{requireAuth();
function updateDateTime(){const now=new Date();const opts={weekday:"long",year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:true,timeZoneName:"short"};
const el=document.getElementById("currentDateTime");if(el)el.textContent=now.toLocaleString("en-US",opts);}
updateDateTime();setInterval(updateDateTime,60000);

document.getElementById("saveChangesBtn")?.addEventListener("click",()=>{alert("Settings saved successfully!");});
document.getElementById("resetBtn")?.addEventListener("click",()=>{if(confirm("Reset all settings to default values?")){document.getElementById("appName").value="InventoryIQ";document.getElementById("timezone").value="IST";document.getElementById("defaultCurrency").value="$";document.getElementById("enableTwoFactor").checked=false;document.getElementById("allowSelfReg").checked=true;document.getElementById("emailNotifications").checked=true;document.getElementById("autoBackup").checked=true;alert("Settings reset to default!");}});
document.getElementById("deleteAllDataBtn")?.addEventListener("click",()=>{if(confirm("Delete all data? This cannot be undone.")){localStorage.clear();alert("All data deleted. Please refresh.");}});
document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))alert("Export functionality coming soon!");if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))alert("Already on Settings page!");}));
});
