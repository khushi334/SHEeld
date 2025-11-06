// Select form + input fields
const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const cpasswordInput = document.getElementById("cpassword");

// Email validator
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Phone validator
function isValidPhone(phone) {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent default submit

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let phone = phoneInput.value.trim();
  let password = passwordInput.value;
  let cpassword = cpasswordInput.value;

  // Validation
  if (!name || !email || !phone || !password || !cpassword) {
    alert("Please fill all fields.");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email.");
    return;
  }

  if (!isValidPhone(phone)) {
    alert("Phone number must be 10 digits.");
    return;
  }

  if (password !== cpassword) {
    alert("Passwords do not match!");
    return;
  }

  // ✅ On success — save demo data
  const user = { name, email, phone, password };
  localStorage.setItem("SheSecureUser", JSON.stringify(user));

  // ✅ Show success alert
  alert("Account created successfully!");

  // ✅ Redirect to login page
  window.location.href = "login.html";
});
