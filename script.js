// Select DOM elements
let registrationForm = document.getElementById("registrationForm");

let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");

let usernameError = document.getElementById("usernameError");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let confirmPasswordError = document.getElementById("confirmPasswordError");

let successMessage = document.getElementById("successMessage");

// Load saved username from localStorage
window.addEventListener("load", function() {
    let savedUsername = localStorage.getItem("username");

    if (savedUsername) {
        username.value = savedUsername;
    }
});

// Validate username
username.addEventListener("input", function() {
    if (username.validity.valueMissing) {
        usernameError.textContent = "Username is required.";
    } else if (username.validity.tooShort) {
        usernameError.textContent = "Username must be at least 3 characters.";
    } else {
        usernameError.textContent = "";
    }
});

// Validate email
email.addEventListener("input", function() {
    if (email.validity.valueMissing) {
        emailError.textContent = "Email is required.";
    } else if (email.validity.typeMismatch) {
        emailError.textContent = "Enter a valid email address.";
    } else {
        emailError.textContent = "";
    }
});

// Validate password
password.addEventListener("input", function() {
    if (password.validity.valueMissing) {
        passwordError.textContent = "Password is required.";
    } else if (password.validity.tooShort) {
        passwordError.textContent = "Password must be at least 8 characters.";
    } else if (password.validity.patternMismatch) {
        passwordError.textContent =
            "Include uppercase, lowercase, and a number.";
    } else {
        passwordError.textContent = "";
    }

    validateConfirmPassword();
});

// Validate confirm password
function validateConfirmPassword() {
    if (confirmPassword.validity.valueMissing) {
        confirmPasswordError.textContent = "Please confirm your password.";
    } else if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match.";
    } else {
        confirmPasswordError.textContent = "";
    }
}

confirmPassword.addEventListener("input", validateConfirmPassword);

// Handle form submission
registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Perform final validation
    username.dispatchEvent(new Event("input"));
    email.dispatchEvent(new Event("input"));
    password.dispatchEvent(new Event("input"));
    confirmPassword.dispatchEvent(new Event("input"));

    // Check all fields
    if (
        username.checkValidity() &&
        email.checkValidity() &&
        password.checkValidity() &&
        confirmPassword.checkValidity() &&
        password.value === confirmPassword.value
    ) {

        // Save username
        localStorage.setItem("username", username.value);

        // Display success message
        successMessage.textContent = "Registration successful!";

        // Reset form
        registrationForm.reset();

    } else {

        // Clear success message
        successMessage.textContent = "";

        // Focus on first invalid field
        if (!username.checkValidity()) {
            username.focus();
        } else if (!email.checkValidity()) {
            email.focus();
        } else if (!password.checkValidity()) {
            password.focus();
        } else {
            confirmPassword.focus();
        }
    }
});