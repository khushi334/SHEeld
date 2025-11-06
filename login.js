// Select form + fields
const form = document.querySelector("form");
const identifierInput = document.getElementById("identifier");
const passwordInput = document.getElementById("password");

// Validate email OR phone
function isValidIdentifier(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;   // Indian format example
    return emailRegex.test(value) || phoneRegex.test(value);
}

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop default submission

    const identifier = identifierInput.value.trim();
    const password = passwordInput.value.trim();

    // Field validation
    if (!identifier || !password) {
        alert("Please fill all fields.");
        return;
    }

    if (!isValidIdentifier(identifier)) {
        alert("Enter a valid email or 10-digit phone number.");
        return;
    }

    // ✅ Demo login
    if (password === "password123") {
        alert("Login Successful!");
        window.location.href = "home.html";   // redirect to home
    } else {
        alert("Invalid credentials. Try password: password123");
    }
});
