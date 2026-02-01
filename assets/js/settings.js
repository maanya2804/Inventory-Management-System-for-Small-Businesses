document.addEventListener("DOMContentLoaded",()=>{requireAuth();
function updateDateTime(){const now=new Date();const opts={weekday:"long",year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:true,timeZoneName:"short"};
const el=document.getElementById("currentDateTime");if(el)el.textContent=now.toLocaleString("en-US",opts);}
updateDateTime();setInterval(updateDateTime,60000);

const saveBtn=document.getElementById("saveChangesBtn");if(saveBtn)saveBtn.addEventListener("click",()=>{alert("Settings saved!");});
const deleteBtn=document.getElementById("deleteAllDataBtn");if(deleteBtn)deleteBtn.addEventListener("click",()=>{if(confirm("Delete all data? This cannot be undone.")){localStorage.clear();alert("All data deleted. Please refresh.");}});
});
