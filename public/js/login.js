document.getElementById("loginForm").addEventListener("submit", async function(e){

e.preventDefault();

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

const res = await fetch("/api/students/login",{

method:"POST",

headers:{ "Content-Type":"application/json" },

body:JSON.stringify({email,password})

});

if(res.status===200){

const user = await res.json();

localStorage.setItem("studentId",user._id);

window.location="dashboard.html";

}else{

alert("Invalid login");

}

});