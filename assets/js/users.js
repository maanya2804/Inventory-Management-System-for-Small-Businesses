document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const sampleUsers=[
{id:"U001",name:"Alice Johnson",role:"Admin",status:"Active",sales:12500,active:true},
{id:"U002",name:"Bob Smith",role:"Staff",status:"Active",sales:8300,active:true},
{id:"U003",name:"Carol Lee",role:"Staff",status:"Inactive",sales:2100,active:false},
{id:"U004",name:"David Kim",role:"Admin",status:"Active",sales:15200,active:true},
{id:"U005",name:"Eve Davis",role:"Customer",status:"Active",sales:0,active:true}
];
const body=document.getElementById("usersBody");if(!body)return;
body.innerHTML=sampleUsers.map(u=>`<tr>
  <td>${u.id}</td><td>${u.name}</td><td>${u.role}</td><td><span class="badge ${u.status==="Active"?"badgeOk":"badgeLow"}">${u.status}</span></td><td>${formatCurrency(u.sales)}</td><td>${u.active?"Yes":"No"}</td>
  <td><div class="actions" style="position:relative;"><button class="btn" data-action="menu" data-id="${u.id}">Actions</button></div></td>
</tr>`).join("") || `<tr><td colspan="7" class="notice">No users</td></tr>`;
document.addEventListener("click",e=>{
const btn=e.target.closest("button[data-action='menu']");if(!btn)return;
e.stopPropagation();const id=btn.getAttribute("data-id");
const existing=document.querySelector(".actionsDropdown");if(existing)existing.remove();
const dropdown=document.createElement("div");dropdown.className="actionsDropdown";dropdown.style.position="absolute";dropdown.style.background="#fff";dropdown.style.border="1px solid var(--border)";dropdown.style.borderRadius="8px";dropdown.style.padding="4px 0";dropdown.style.boxShadow="0 4px 12px rgba(0,0,0,0.1)";dropdown.style.zIndex="1000";dropdown.style.minWidth="140px";
["Deactivate","Reset Password","View Details","Delete"].forEach(act=>{const opt=document.createElement("button");opt.className="btn";opt.style.display="block";opt.style.width="100%";opt.style.textAlign="left";opt.style.padding="6px 12px";opt.style.border="none";opt.style.background="transparent";opt.textContent=act;opt.onclick=()=>{alert(`${act} for user ${id}`);dropdown.remove();};dropdown.appendChild(opt);});
btn.parentElement.appendChild(dropdown);});
document.addEventListener("click",()=>{const d=document.querySelector(".actionsDropdown");if(d)d.remove();});
});
