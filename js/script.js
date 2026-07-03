
function validate(){

var userName = document.getElementById("username").value;  
var email = document.getElementById("email").value;
var password = document.getElementById("password").value;
var confirmPassword = document.getElementById("confirm_password").value;
var errorMessage = document.getElementById("errormessage");

errorMessage.style.padding= "5px";
errorMessage.style.fontSize= "18px";
errorMessage.style.backgroundColor= "hsl(354.55deg 70.21% 90.78%)";
errorMessage.style.color ="hsl(354.55deg 70.21% 50.78%)";
errorMessage.style.textAlign="center";
errorMessage.style.marginBottom="20px";

var text = ""; 

if( email=="" && userName=="" && password==""&& confirmPassword==""){
    text= "please Insert Valid Data";
    errorMessage.innerHTML =text;
    return false;
}
else if(userName.length <5 || userName.length >15){
    text ="please Insert 5-15 character in username";
    errorMessage.innerHTML =text;
    return false;
}
else if(email.indexOf("@")==-1){
    text= "Please Enter Valid Email";
    errorMessage.innerHTML =text;
    return false;
}
else if (password.length<8){
    text ="please Insert atleast 8 character in password";
    errorMessage.innerHTML =text;
    return false;
}
else if(password != confirmPassword){
    text= "please Matched password";
    errorMessage.innerHTML =text;
    return false;
}
else{
   
    return true;
}
}

