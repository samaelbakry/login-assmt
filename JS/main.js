var nameIn = document.getElementById("nameIn");
var emailIn = document.getElementById("emailIn");
var passIn = document.getElementById("passIn");
var loginBtn = document.querySelector(".loginBtn");
var signInBtn = document.querySelector(".signInBtn");
var logOutBtn = document.querySelector(".logOutBtn");
var loginMsg = document.querySelector(".loginMsg");
var signInMsg = document.querySelector(".signInMsg");
var alertMsg = document.querySelector(".alertMsg");
var logSection = document.querySelector(".log-section");
var enteredSection = document.querySelector(".entered-section");
var inputsData = [];

if (localStorage.getItem("dataArray") != null) {
  inputsData = JSON.parse(localStorage.getItem("dataArray"));
}
// Add new user data to localStorage// 

function setData() {
  var data = {
    name: nameIn.value,
    email: emailIn.value,
    password: passIn.value,
  };
  inputsData.push(data);
  localStorage.setItem("dataArray", JSON.stringify(inputsData));
  clearInputs();
}
// Validate all input fields before submitting and enable the login button//

loginBtn.addEventListener("click", function () {
  if (checkValidation()) {
    setData();
    nameIn.classList.add("d-none");
    signInMsg.classList.add("d-none");
    loginMsg.classList.remove("d-none");
    loginBtn.classList.add("d-none");
    signInBtn.classList.remove("d-none");
  }
});

function validation(input) {
  var regex = {
    nameIn: /^[A-Za-z]{3,20}$/,
    passIn: /^.{6,}$/,
    emailIn: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com)$/,
  };
  if (regex[input.id].test(input.value.trim()) === true) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}
function checkValidation() {
  return validation(nameIn) &&
   validation(emailIn) && 
   validation(passIn);
}
// Verify login credentials match stored user data//

function checkLogin() {
  var emailValue = emailIn.value.trim();
  var passValue = passIn.value.trim();

  for (var i = 0; i < inputsData.length; i++) {
    if (inputsData[i].email === emailValue &&
        inputsData[i].password === passValue) {
      return inputsData[i];
    }
  }
  return false;
}

// Retrieve stored user data and enable the Sign In button //

function signData() {
  var user = checkLogin();
  if (user) {
    alertMsg.classList.remove("d-none");
    alertMsg.innerHTML = "process went successfully";
    localStorage.setItem("currentUser", JSON.stringify(user));
    logSection.classList.add("d-none");
    enteredSection.classList.remove("d-none");
    display();
  } else {
    alertMsg.classList.remove("d-none");
    alertMsg.innerHTML = "Email or Password is incorrect";
    alertMsg.classList.replace("text-success", "text-danger");
    return;
  }
  clearInputs();
}
signInBtn.addEventListener("click", signData);

// Display username on the welcome page //

function display() {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));
  document.querySelector(".userName").innerHTML = currentUser.name;
}

// After logout, redirect back to the login page //

logOutBtn.addEventListener("click", function () {
  logSection.classList.remove("d-none");
  enteredSection.classList.add("d-none");
});

function clearInputs() {
  nameIn.value = "";
  passIn.value = "";
  emailIn.value = "";
  passIn.classList.remove("is-valid");
  emailIn.classList.remove("is-valid");
  alertMsg.classList.add("d-none");
}

