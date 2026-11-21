document.addEventListener("DOMContentLoaded",()=>{
 document.querySelector("[data-password-toggle]")?.addEventListener("click",e=>{const input=e.target.parentElement.querySelector("input");input.type=input.type==="password"?"text":"password";e.target.textContent=input.type==="password"?"Show":"Hide"});
 const register=document.getElementById("registerForm");
 register?.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(register));if(d.name.trim().length<2)return alert("Enter your full name");if(d.password.length<6)return alert("Password must be at least 6 characters");const users=JSON.parse(localStorage.getItem("marketUsers")||"[]");if(users.some(u=>u.login.toLowerCase()==d.login.toLowerCase()))return alert("This account already exists");users.push(d);localStorage.setItem("marketUsers",JSON.stringify(users));alert("Registration successful");location.href="login.html"});
 const login=document.getElementById("loginForm");
 login?.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(login));const users=JSON.parse(localStorage.getItem("marketUsers")||"[]"); const found=users.find(x=>x.login.toLowerCase()===d.login.toLowerCase()&&x.password===d.password);if(!found)return alert("Invalid login details");localStorage.setItem("marketUser",JSON.stringify(found));location.href="profile.html"});
});
