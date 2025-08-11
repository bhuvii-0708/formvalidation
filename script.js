// Clear specific error message when user starts typing
function clearError(id) {
    document.getElementById(id).innerText = "";
}

// Form validation function
function validateForm(event) {
    event.preventDefault(); // prevent form from submitting

    let isValid = true;

    // Get form values
    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    // Name validation
    if (name.length < 5) {
        document.getElementById("nameError").innerText = "Name must be at least 5 characters long.";
        isValid = false;
    }

    // Email validation
    if (!email.includes("@") || email.startsWith("@") || email.endsWith("@")) {
        document.getElementById("emailError").innerText = "Enter a valid email address.";
        isValid = false;
    }

    // Phone number validation
    if (phone === "123456789" || !/^\d{10}$/.test(phone)) {
        document.getElementById("phoneError").innerText = "Enter a valid 10-digit phone number.";
        isValid = false;
    }

    // Password validation
    if (password.toLowerCase() === "password" || password.toLowerCase() === name.toLowerCase() || password.length < 8) {
        document.getElementById("passwordError").innerText = "Password is not strong enough.";
        isValid = false;
    }

    // Confirm password match
    if (password !== confirmPassword) {
        document.getElementById("confirmError").innerText = "Passwords do not match.";
        isValid = false;
    }

    // If form is valid, show success message
    if (isValid) {
        alert("Form submitted successfully!");
        document.getElementById("registrationForm").reset();
    }

    return false;
}
