// Select DOM elements
let registrationForm = document.getElementById("registrationForm");

let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");

// Select error messages
let usernameError = document.getElementById("usernameError");
let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let confirmPasswordError = document.getElementById("confirmPasswordError");

let successMessage = document.getElementById("successMessage");

// Track validated fields
let usernameChecked = false;
let emailChecked = false;
let passwordChecked = false;
let confirmPasswordChecked = false;


// Load saved username
window.addEventListener("load", function() {

    let savedUsername = localStorage.getItem("username");

    if (savedUsername) {
        username.value = savedUsername;
    }

});


// Display validation results
function showValidation(input, errorElement, message) {

    if (input.validity.valid && message === "") {

        input.classList.remove("invalid");
        input.classList.add("valid");

        errorElement.textContent = "✓ Correct information";
        errorElement.style.color = "green";

        return true;

    } else {

        input.classList.remove("valid");
        input.classList.add("invalid");

        errorElement.textContent = "✗ " + message;
        errorElement.style.color = "red";

        return false;
    }
}


// Validate username
function validateUsername() {

    let message = "";

    if (username.validity.valueMissing) {
        message = "Username is required.";
    } else if (username.validity.tooShort) {
        message = "Username must be at least 3 characters.";
    }

    return showValidation(username, usernameError, message);
}


// Validate email
function validateEmail() {

    let message = "";

    if (email.validity.valueMissing) {
        message = "Email is required.";
    } else if (email.validity.typeMismatch) {
        message = "Please enter a valid email address.";
    }

    return showValidation(email, emailError, message);
}


// Validate password
function validatePassword() {

    let message = "";

    if (password.validity.valueMissing) {
        message = "Password is required.";
    } else if (password.validity.tooShort) {
        message = "Password must contain at least 8 characters.";
    } else if (password.validity.patternMismatch) {
        message = "Include uppercase, lowercase, and a number.";
    }

    let result = showValidation(password, passwordError, message);

    // Recheck confirmation whenever original password changes
    if (confirmPasswordChecked) {
        validateConfirmPassword();
    }

    return result;
}


// Validate confirm password
function validateConfirmPassword() {

    let message = "";

    if (confirmPassword.value === "") {
        message = "Please confirm your password.";
    } else if (confirmPassword.value !== password.value) {
        message = "Passwords do not match.";
    }

    return showValidation(
        confirmPassword,
        confirmPasswordError,
        message
    );
}


// INPUT EVENTS

username.addEventListener("input", function() {
    if (usernameChecked) {
        validateUsername();
    }
});

email.addEventListener("input", function() {
    if (emailChecked) {
        validateEmail();
    }
});

password.addEventListener("input", function() {

    if (passwordChecked) {
        validatePassword();
    }

    if (confirmPasswordChecked) {
        validateConfirmPassword();
    }

});

confirmPassword.addEventListener("input", function() {
    if (confirmPasswordChecked) {
        validateConfirmPassword();
    }
});


// BLUR EVENTS

username.addEventListener("blur", function() {
    usernameChecked = true;
    validateUsername();
});

email.addEventListener("blur", function() {
    emailChecked = true;
    validateEmail();
});

password.addEventListener("blur", function() {
    passwordChecked = true;
    validatePassword();
});

confirmPassword.addEventListener("blur", function() {
    confirmPasswordChecked = true;
    validateConfirmPassword();
});


// FORM SUBMISSION

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Enable validation for all fields
    usernameChecked = true;
    emailChecked = true;
    passwordChecked = true;
    confirmPasswordChecked = true;

    // Perform final validation
    let usernameValid = validateUsername();
    let emailValid = validateEmail();
    let passwordValid = validatePassword();
    let confirmPasswordValid = validateConfirmPassword();

    // Check all fields
    if (
        usernameValid &&
        emailValid &&
        passwordValid &&
        confirmPasswordValid
    ) {

        // Save username
        localStorage.setItem("username", username.value);

        // Display success message
        successMessage.textContent = "Registration successful!";
        successMessage.className = "success-message";

        // Reset form
        registrationForm.reset();

        // Remove validation colors
        let inputs = registrationForm.querySelectorAll("input");

        inputs.forEach(function(input) {
            input.classList.remove("valid", "invalid");
        });

        // Clear error messages
        usernameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
        confirmPasswordError.textContent = "";

        // Reset validation tracking
        usernameChecked = false;
        emailChecked = false;
        passwordChecked = false;
        confirmPasswordChecked = false;

    } else {

        successMessage.textContent = "";

        // Focus on first invalid field
        if (!usernameValid) {
            username.focus();
        } else if (!emailValid) {
            email.focus();
        } else if (!passwordValid) {
            password.focus();
        } else {
            confirmPassword.focus();
        }

    }

});