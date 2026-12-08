function toggleTheme() {
  document.body.classList.toggle("light");
}
function toggleBox(id) {
  document.getElementById(id).classList.toggle("hidden");
}
function checkForm() {
  var name = document.getElementById("fname").value;
  var pass = document.getElementById("pass").value;
  var msg = document.getElementById("msg");

  if (name === "") {
    msg.innerText = "Please enter your name.";
  } else if (pass.length < 4) {
    msg.innerText = "Password must be at least 4 characters.";
  } else {
    msg.innerText = "Request sent successfully, " + name + "!";
  }
  return false;
}