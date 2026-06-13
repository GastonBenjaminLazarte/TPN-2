const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("usernameInput");
const passwordInput = document.getElementById("passwordInput");
const message = document.getElementById("message");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (username === "admin" && password === "1234") {
    message.textContent = "Ingreso exitoso";
    message.style.color = "green";
  } else {
    message.textContent = "Usuario o contraseña incorrectos";
    message.style.color = "red";
  }
});
