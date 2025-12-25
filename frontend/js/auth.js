document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // SIMULASI LOGIN
  if (username === "admin" && password === "admin") {
    localStorage.setItem("role", "admin");
    window.location.href = "admin.html";
  } else {
    localStorage.setItem("role", "user");
    window.location.href = "user.html";
  }
});

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
