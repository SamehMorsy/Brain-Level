let isLogin = true;

function openAuth(loginMode = true) {
  isLogin = loginMode;
  document.getElementById("authBox").style.display = "flex";
  updateForm();
}

function closeAuth() {
  document.getElementById("authBox").style.display = "none";
}

function toggleForm() {
  isLogin = !isLogin;
  updateForm();
}

function updateForm() {
  document.getElementById("formTitle").innerText = isLogin ? "Login" : "Sign Up";
  document.querySelector(".auth-box button").innerText = isLogin ? "Login" : "Sign Up";

  // إظهار/إخفاء الحقول
  document.getElementById("username").style.display = isLogin ? "none" : "block";
  document.getElementById("email").style.display = isLogin ? "none" : "block";
  document.getElementById("confirmPassword").style.display = isLogin ? "none" : "block";

  document.getElementById("toggleText").innerHTML = isLogin
    ? `Don't have an account? <span onclick="toggleForm()">Sign Up</span>`
    : `Already have an account? <span onclick="toggleForm()">Login</span>`;
}

function handleAuth() {
  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirmPassword").value;

  if (isLogin) {
    let savedUser = localStorage.getItem("username");
    let savedPass = localStorage.getItem("password");

    if (password === savedPass) {
      alert("Login Successful ✅");
      closeAuth();
    } else {
      alert("Wrong password ❌");
    }
  } else {
    if (!username || !email || !password || !confirm) {
      alert("Fill all fields");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match ❌");
      return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Account created 🎉");
    toggleForm();
  }
}