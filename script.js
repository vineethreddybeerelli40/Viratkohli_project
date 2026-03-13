function toggleTheme(){

document.body.classList.toggle("light");

}

function sendMessage(e){

e.preventDefault();

document.getElementById("msg").innerText="Message Sent Successfully!";

}