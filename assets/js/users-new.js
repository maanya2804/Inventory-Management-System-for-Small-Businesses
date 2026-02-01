document.addEventListener("DOMContentLoaded",()=>{requireAuth();
const sampleUsers=[
{id:1,name:"John Doe",email:"john@example.com",role:"Super Admin",status:"active",lastActive:new Date()},
{id:2,name:"Jane Smith",email:"jane@example.com",role:"Admin",status:"active",lastActive:new Date(Date.now()-3600000)},
{id:3,name:"Bob Johnson",email:"bob@example.com",role:"Staff",status:"active",lastActive:new Date(Date.now()-7200000)},
{id:4,name:"Alice Brown",email:"alice@example.com",role:"Customer",status:"inactive",lastActive:new Date(Date.now()-86400000)},
{id:5,name:"Charlie Wilson",email:"charlie@example.com",role:"Staff",status:"active",lastActive:new Date(Date.now()-1800000)},
{id:6,name:"Diana Prince",email:"diana@example.com",role:"Admin",status:"active",lastActive:new Date(Date.now()-900000)},
{id:7,name:"Eve Adams",email:"eve@example.com",role:"Customer",status:"active",lastActive:new Date(Date.now()-2700000)},
{id:8,name:"Frank Miller",email:"frank@example.com",role:"Staff",status:"inactive",lastActive:new Date(Date.now()-172800000)}
];
function renderStats(){document.getElementById("totalUsers").textContent=sampleUsers.length;document.getElementById("activeUsers").textContent=sampleUsers.filter(u=>u.status==="active").length;document.getElementById("adminUsers").textContent=sampleUsers.filter(u=>u.role.includes("Admin")).length;document.getElementById("newUsers").textContent=sampleUsers.filter(u=>new Date(u.lastActive).getMonth()===new Date().getMonth()).length;}
function renderTable(){const tbody=document.getElementById("usersTableBody");if(!tbody)return;
tbody.innerHTML=sampleUsers.map(u=>`<tr>
  <td>${u.name}</td>
  <td>${u.email}</td>
  <td><span class="badge badge${u.role.replace(" ","")}">${u.role}</span></td>
  <td><span class="badge badge${u.status}">${u.status}</span></td>
  <td>${formatLastActive(u.lastActive)}</td>
  <td>
    <div class="dropdown">
      <button class="btn" onclick="toggleDropdown(this)">⋮</button>
      <div class="dropdownContent">
        <a href="#" onclick="editUser(${u.id})">Edit</a>
        <a href="#" onclick="resetPassword(${u.id})">Reset Password</a>
        <a href="#" onclick="toggleStatus(${u.id})">Toggle Status</a>
        <a href="#" onclick="deleteUser(${u.id})" style="color: #dc2626;">Delete</a>
      </div>
    </div>
  </td>
</tr>`).join("") || `<tr><td colspan="6" class="notice">No users found</td></tr>`;}
function formatLastActive(date){const now=new Date();const diff=now-date;const minutes=Math.floor(diff/60000);if(minutes<1)return"Just now";if(minutes<60)return`${minutes}m ago`;const hours=Math.floor(diff/3600000);if(hours<24)return`${hours}h ago`;return date.toLocaleDateString();}
window.toggleDropdown=function(btn){btn.parentElement.classList.toggle("show");};
window.editUser=function(id){alert(`Edit user ${id}`);};
window.resetPassword=function(id){if(confirm("Reset password for this user?")){alert("Password reset email sent!");}};
window.toggleStatus=function(id){const user=sampleUsers.find(u=>u.id===id);if(user){user.status=user.status==="active"?"inactive":"active";renderStats();renderTable();}};
window.deleteUser=function(id){if(confirm("Delete this user?")){const idx=sampleUsers.findIndex(u=>u.id===id);if(idx!==-1){sampleUsers.splice(idx,1);renderStats();renderTable();}}};
window.showAddUserModal=function(){const modal=document.createElement('div');modal.style.cssText=`
  position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; align-items: center; justify-content: center;
`;
modal.innerHTML=`
  <div style="background: white; border-radius: 12px; padding: 30px; width: 90%; max-width: 500px; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
    <h3 style="margin: 0 0 20px 0; color: #1a2332; font-size: 24px;">Add New User</h3>
    <form id="addUserForm">
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px; color: #374151; font-weight: 500;">Name</label>
        <input type="text" id="newUserName" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px; color: #374151; font-weight: 500;">Email</label>
        <input type="email" id="newUserEmail" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px; color: #374151; font-weight: 500;">Role</label>
        <select id="newUserRole" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
          <option value="">Select Role</option>
          <option value="Super Admin">Super Admin</option>
          <option value="Admin">Admin</option>
          <option value="Staff">Staff</option>
          <option value="Customer">Customer</option>
        </select>
      </div>
      <div style="margin-bottom: 20px;">
        <label style="display: block; margin-bottom: 5px; color: #374151; font-weight: 500;">Status</label>
        <select id="newUserStatus" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px;">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div style="display: flex; gap: 10px; justify-content: flex-end;">
        <button type="button" onclick="this.closest('.modal').remove()" style="padding: 10px 20px; border: 1px solid #ddd; background: white; border-radius: 6px; cursor: pointer;">Cancel</button>
        <button type="submit" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 6px; cursor: pointer;">Add User</button>
      </div>
    </form>
  </div>
`;
modal.className='modal';
document.body.appendChild(modal);
modal.querySelector('#addUserForm').addEventListener('submit',(e)=>{e.preventDefault();
const name=document.getElementById('newUserName').value.trim();
const email=document.getElementById('newUserEmail').value.trim();
const role=document.getElementById('newUserRole').value;
const status=document.getElementById('newUserStatus').value;
if(!name||!email||!role){alert('Please fill all required fields');return;}
const newUser={id:Math.max(...sampleUsers.map(u=>u.id))+1,name,email,role,status,lastActive:new Date(),active:status==='active'};
sampleUsers.push(newUser);renderStats();renderTable();modal.remove();showNotification('User added successfully!','success');});};
document.getElementById("addUserBtn")?.addEventListener("click",()=>{showAddUserModal();});
document.querySelectorAll(".dashboardActions button").forEach(btn=>btn.addEventListener("click",(e)=>{const text=e.target.textContent;if(text.includes("Export"))exportUsers();if(text.includes("Refresh"))location.reload();if(text.includes("Settings"))window.location.href="settings.html";}));
document.addEventListener("click",e=>{if(!e.target.closest(".dropdown")){document.querySelectorAll(".dropdown").forEach(d=>d.classList.remove("show"));}});
renderStats();renderTable();
});
