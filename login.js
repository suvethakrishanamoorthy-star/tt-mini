// script.js
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const correctUsername = "admin";
  const correctPassword = "1234";

  if (username === correctUsername && password === correctPassword) {
    // ✅ Redirect to welcome.html
    window.location.href = "main.html";
  } else {
    alert("Incorrect username or password.");
  }
});


