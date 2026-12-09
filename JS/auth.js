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
      const emailRedirectTo = new URL("login.html", window.location.href).href;

      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,

        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            design_interest: designInterest,
          },

          emailRedirectTo: emailRedirectTo,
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
      console.error("Registration error:", error);
      showMessage(message, error.message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Create Account";
    }
  });
}

// ========================================
// FORGOT PASSWORD
// ========================================

const forgotPasswordForm = document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {
  forgotPasswordForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("resetEmail").value.trim();
    const message = document.getElementById("forgotPasswordMessage");
    const button = forgotPasswordForm.querySelector('button[type="submit"]');

    if (!email) {
      showMessage(message, "Please enter your email address.", "error");
      return;
    }

    if (!supabaseClient?.auth) {
      showMessage(message, "Authentication connection failed.", "error");
      return;
    }

    button.disabled = true;
    button.textContent = "Sending...";

    try {
      const redirectUrl = new URL("update-password.html", window.location.href)
        .href;

      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

      if (error) throw error;

      showMessage(
        message,
        "If an account exists for this email, a password reset link will be sent. Please check your inbox.",
        "success",
      );

      forgotPasswordForm.reset();
    } catch (error) {
      console.error("Password reset error:", error);

      showMessage(
        message,
        error.message || "Unable to send the reset email. Please try again.",
        "error",
      );
    } finally {
      button.disabled = false;
      button.textContent = "Send Reset Link";
    }
  });
}

// ========================================
// UPDATE PASSWORD
// ========================================

const updatePasswordForm = document.getElementById("updatePasswordForm");

if (updatePasswordForm) {
  updatePasswordForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmNewPassword").value;

    const message = document.getElementById("updatePasswordMessage");
    const button = updatePasswordForm.querySelector('button[type="submit"]');

    if (newPassword.length < 8) {
      showMessage(
        message,
        "Password must contain at least 8 characters.",
        "error",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      showMessage(message, "Passwords do not match.", "error");
      return;
    }

    if (!supabaseClient?.auth) {
      showMessage(message, "Authentication connection failed.", "error");
      return;
    }

    button.disabled = true;
    button.textContent = "Updating...";

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabaseClient.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        throw new Error(
          "Your reset link is invalid or expired. Please request a new one.",
        );
      }

      const { error } = await supabaseClient.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      showMessage(
        message,
        "Your password has been updated successfully! Redirecting to login...",
        "success",
      );

      updatePasswordForm.reset();

      await supabaseClient.auth.signOut();

      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
    } catch (error) {
      console.error("Password update error:", error);
      showMessage(message, error.message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Update Password";
    }
  });
}
