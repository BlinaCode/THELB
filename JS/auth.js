// ========================================
// THELB AUTHENTICATION
// ========================================

const supabaseClient = window.supabaseClient;

// ========================================
// PASSWORD VISIBILITY
// ========================================

document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);

    if (!input) return;

    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    button.textContent = isHidden ? "Hide" : "Show";
  });
});

// ========================================
// MESSAGE HELPER
// ========================================

function showMessage(element, message, type = "") {
  if (!element) return;

  element.textContent = message;
  element.className = "auth-message";

  if (type) element.classList.add(type);
}

// ========================================
// CHECK CONNECTION
// ========================================

if (!supabaseClient || !supabaseClient.auth) {
  console.error("THELB authentication client is unavailable.");
}

// ========================================
// LOGIN
// ========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("authMessage");
    const button = loginForm.querySelector('button[type="submit"]');

    if (!email || !password) {
      showMessage(message, "Please fill in all fields.", "error");
      return;
    }

    if (!supabaseClient?.auth) {
      showMessage(message, "Authentication connection failed.", "error");
      return;
    }

    button.disabled = true;
    button.textContent = "Logging in...";

    try {
      const { error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      showMessage(message, "Login successful! Welcome to THELB.", "success");

      window.location.href = "index.html";
    } catch (error) {
      showMessage(
        message,
        error.message === "Invalid login credentials"
          ? "Incorrect email or password."
          : error.message,
        "error",
      );
    } finally {
      button.disabled = false;
      button.textContent = "Login";
    }
  });
}

// ========================================
// REGISTRATION
// ========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const designInterest = document.getElementById("designInterest").value;
    const terms = document.getElementById("terms").checked;

    const message = document.getElementById("registerMessage");
    const button = registerForm.querySelector('button[type="submit"]');

    // VALIDATION

    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !confirmPassword ||
      !designInterest
    ) {
      showMessage(message, "Please fill in all fields.", "error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      showMessage(message, "Please enter a valid email address.", "error");
      return;
    }

    if (password.length < 8) {
      showMessage(
        message,
        "Password must contain at least 8 characters.",
        "error",
      );
      return;
    }

    if (password !== confirmPassword) {
      showMessage(message, "Passwords do not match.", "error");
      return;
    }

    if (!terms) {
      showMessage(message, "Please accept the Terms and Conditions.", "error");
      return;
    }

    if (!supabaseClient?.auth) {
      showMessage(message, "Authentication connection failed.", "error");
      return;
    }

    // CREATE ACCOUNT

    button.disabled = true;
    button.textContent = "Creating account...";

    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            design_interest: designInterest,
          },
          emailRedirectTo: window.location.origin + "/login.html",
        },
      });

      if (error) throw error;

      registerForm.reset();

      if (data.session) {
        showMessage(
          message,
          "Your account has been created successfully! Welcome to THELB.",
          "success",
        );
      } else {
        showMessage(
          message,
          "Your account has been created! Please check your email to confirm your account before logging in.",
          "success",
        );
      }
    } catch (error) {
      showMessage(message, error.message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Create Account";
    }
  });
}
