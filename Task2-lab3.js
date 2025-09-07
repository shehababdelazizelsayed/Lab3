const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberMeCheckbox = document.getElementById("rememberMe");
const loginForm = document.getElementById("loginForm");
const messageDiv = document.getElementById("message");
const clearBtn = document.getElementById("clearBtn");

window.onload = () => {
  const savedEmail = localStorage.getItem("rememberedEmail");
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberMeCheckbox.checked = true;
    messageDiv.textContent = `Welcome back, ${savedEmail}!`;
  }
};

loginForm.addEventListener("submit", () => {
  const email = emailInput.value;
  const password = passwordInput.value;
  const remember = rememberMeCheckbox.checked;

  if (remember) {
    localStorage.setItem("rememberedEmail", email);
    localStorage.setItem("rememberedPassword", password);
    messageDiv.textContent = `Welcome back, ${email}!`;
  } else {
    localStorage.removeItem("rememberedEmail");
    localStorage.removeItem("rememberedPassword");
    messageDiv.textContent = "";
  }
});

clearBtn.addEventListener("click", () => {
  localStorage.removeItem("rememberedEmail");
  localStorage.removeItem("rememberedPassword");
  emailInput.value = "";
  passwordInput.value = "";
  rememberMeCheckbox.checked = false;
  messageDiv.textContent = "";
  alert("Remember Me data cleared!");
});
