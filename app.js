function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("registerForm").classList.add("hidden");
  clearErrors();
}

function showRegister() {
  document.getElementById("registerForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
  clearErrors();
}

function clearErrors() {
  document.getElementById("loginError").innerText = "";
  document.getElementById("registerError").innerText = "";
}

function validateEmail(email) {
  const re = /^[^@]+@[^@]+\.[^@]+$/;
  return re.test(email);
}

function validateLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    document.getElementById("loginError").innerText = "All fields are required.";
    return false;
  }

  if (!validateEmail(email)) {
    document.getElementById("loginError").innerText = "Invalid email format.";
    return false;
  }

  alert("Login successful!");
  return true; // allow form submission (or you can prevent if using AJAX)
}

function validateRegister() {
  const name = document.getElementById("regName").value.trim();
  const father = document.getElementById("regFather").value.trim();
  const contact = document.getElementById("regContact").value.trim();
  const address = document.getElementById("regAddress").value.trim();
  const qualification = document.getElementById("regQualification").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.getElementById("regConfirmPassword").value;

  if (!name || !father || !contact || !address || !qualification || !email || !password || !confirmPassword) {
    document.getElementById("registerError").innerText = "All fields are required.";
    return false;
  }

  if (!/^\d{10,15}$/.test(contact)) {
    document.getElementById("registerError").innerText = "Enter valid contact number (10–15 digits).";
    return false;
  }

  if (!validateEmail(email)) {
    document.getElementById("registerError").innerText = "Invalid email format.";
    return false;
  }

  if (password.length < 6) {
    document.getElementById("registerError").innerText = "Password must be at least 6 characters.";
    return false;
  }

  if (password !== confirmPassword) {
    document.getElementById("registerError").innerText = "Passwords do not match.";
    return false;
  }

  alert("Registration successful!");
  return true;
}
