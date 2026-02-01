function $(sel,root=document){return root.querySelector(sel);} 
function $all(sel,root=document){return Array.from(root.querySelectorAll(sel));}

function requireAuth(){const s=getSession();if(!s){window.location.href="../pages/login.html";return null;}return s;}

function setActiveNav(){const page=document.body.getAttribute("data-page");if(!page)return;const link=document.querySelector(`.nav a[data-nav="${page}"]`);if(link)link.classList.add("active");}

function injectRoleNav(){const s=getSession();if(!s)return;const nav=document.getElementById("roleNav");const footer=document.getElementById("roleFooter");if(!nav||!footer)return;
let links="";let footerText="";
if(s.role==="Super Admin"){links=`<a href="dashboard-super.html" data-nav="dashboard">Dashboard</a>
<a href="users.html" data-nav="users">Users</a>
<a href="settings.html" data-nav="settings">Settings</a>
<a href="global-reports.html" data-nav="global-reports">Global Reports</a>`;footerText="Super Admin Panel";}
else if(s.role==="Admin"){links=`<a href="dashboard-admin.html" data-nav="dashboard">Dashboard</a>
<a href="inventory.html" data-nav="inventory">Inventory</a>
<a href="reports.html" data-nav="reports">Sales Reports</a>
<a href="users.html" data-nav="users">Staff</a>
<a href="alerts.html" data-nav="alerts">Alerts</a>
<a href="settings.html" data-nav="settings">Settings</a>`;footerText="Admin Panel";}
else{links=`<a href="dashboard-staff.html" data-nav="dashboard">Dashboard</a>
<a href="inventory.html" data-nav="inventory">Inventory</a>
<a href="orders.html" data-nav="orders">Orders</a>
<a href="reports.html" data-nav="reports">Sales Reports</a>`;footerText="Staff Panel";}
nav.innerHTML=links;footer.textContent=footerText;setActiveNav();}

function initLogout(){const btn=document.getElementById("logoutBtn");if(!btn)return;btn.addEventListener("click",()=>{clearSession();window.location.href="../pages/login.html";});}

function setTopbarMeta(){const s=getSession();const el=document.getElementById("sessionMeta");if(!el)return;el.textContent=s?`Role: ${s.role}`:"";}

function mountShell(){const s=requireAuth();if(!s)return;if(document.getElementById("roleNav")){injectRoleNav();}else{setActiveNav();}initLogout();setTopbarMeta();}

document.addEventListener("DOMContentLoaded",()=>{seedData();if(document.body.getAttribute("data-require-auth")==="true"){mountShell();}});
