const RolePasswords={"Super Admin":"super123",Admin:"admin123",Staff:"staff123",Customer:""};

document.addEventListener("DOMContentLoaded",()=>{seedData();
const form=document.getElementById("loginForm");
const roleSel=document.getElementById("role");
const pass=document.getElementById("password");
const msg=document.getElementById("loginMsg");
if(!form)return;
form.addEventListener("submit",(e)=>{e.preventDefault();
const role=roleSel.value;
const p=String(pass.value||"");
const expected=RolePasswords[role]||"";
if(role==="Customer"){
setSession({role,createdAt:new Date().toISOString()});
window.location.href="dashboard.html";
return;
}
if(!p){msg.textContent="Enter password";return;}
if(p!==expected){msg.textContent="Invalid password";return;}
setSession({role,createdAt:new Date().toISOString()});
window.location.href="dashboard.html";
});
});



// document.addEventListener("DOMContentLoaded", function () {
//   const form = document.getElementById("loginForm");
//   const role = document.getElementById("role");
//   const password = document.getElementById("password");
//   const msg = document.getElementById("loginMsg");

//   form.addEventListener("submit", function (e) {
//     e.preventDefault();

//     if (!role.value) {
//       msg.textContent = "Please select a role";
//       msg.className = "message error";
//       return;
//     }

//     if (role.value !== "Customer" && !password.value) {
//       msg.textContent = "Password required";
//       msg.className = "message error";
//       return;
//     }

//     alert("Login successful for " + role.value);
//   });
// });
