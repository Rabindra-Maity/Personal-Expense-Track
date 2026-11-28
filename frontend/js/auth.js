
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    // Login form
    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }

    // Registration form
    if (registerForm) {
        registerForm.addEventListener("submit", handleRegister);
    }
});


// =====================================
// USER REGISTRATION
// =====================================

async function handleRegister(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    // Validate fields
    if (!username || !email || !password || !confirmPassword) {
        showAuthMessage("registerMessage", "Please fill in all fields.");
        return;
    }

    if (password.length < 6) {
        showAuthMessage(
            "registerMessage",
            "Password must contain at least 6 characters."
        );
        return;
    }

    if (password !== confirmPassword) {
        showAuthMessage(
            "registerMessage",
            "Passwords do not match."
        );
        return;
    }

    const userData = {
        username,
        email,
        password
    };

    try {
        const result = await registerUser(userData);

        showAuthMessage(
            "registerMessage",
            result.message || "Registration successful.",
            true
        );

        document.getElementById("registerForm").reset();

        // Go to login page after successful registration
        setTimeout(() => {
            window.location.href = "./login.html";
        }, 1000);

    } catch (error) {
        showAuthMessage(
            "registerMessage",
            error.message || "Registration failed."
        );
    }
}


// =====================================
// USER LOGIN
// =====================================

async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        showAuthMessage(
            "loginMessage",
            "Please enter your email and password."
        );
        return;
    }

    const userData = {
        email,
        password
    };

    try {
        const result = await loginUser(userData);

        showAuthMessage(
            "loginMessage",
            result.message || "Login successful.",
            true
        );

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = "./dashboard.html";
        }, 800);

    } catch (error) {
        showAuthMessage(
            "loginMessage",
            error.message || "Invalid email or password."
        );
    }
}


// =====================================
// MESSAGE HELPER
// =====================================

function showAuthMessage(elementId, message, success = false) {
    const messageElement = document.getElementById(elementId);

    if (!messageElement) return;

    messageElement.textContent = message;
    messageElement.style.color = success ? "#16a34a" : "#dc2626";
}
