document.getElementById("loginForm")
.addEventListener("submit", function(e){

e.preventDefault();

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

let valid = true;

document.getElementById("emailError")
.innerText="";

document.getElementById("passwordError")
.innerText="";

if(email===""){
document.getElementById("emailError")
.innerText="Email is required";
valid=false;
}

if(password===""){
document.getElementById("passwordError")
.innerText="Password is required";
valid=false;
}

if(valid){
alert("Login Successful");
}

});

function togglePassword(){

let password =
document.getElementById("password");

if(password.type==="password"){
password.type="text";
}
else{
password.type="password";
}

}