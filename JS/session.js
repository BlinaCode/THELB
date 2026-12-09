// ========================================
// THELB SESSION MANAGEMENT
// ========================================

(() => {
  const client = window.supabaseClient;
  const navAccount = document.getElementById("navAccount");

  if (!client) {
    console.error("THELB Supabase client unavailable.");
    return;
  }

  function updateNavigation(session) {
    if (!navAccount) return;

    navAccount.replaceChildren();

    if (session) {
      const firstName = session.user.user_metadata?.first_name || "Member";

      const welcome = document.createElement("span");
      welcome.className = "nav-welcome";
      welcome.textContent = `Welcome, ${firstName}`;

      const logoutButton = document.createElement("button");
      logoutButton.type = "button";
      logoutButton.className = "nav-logout";
      logoutButton.textContent = "Logout";

      logoutButton.addEventListener("click", async () => {
        logoutButton.disabled = true;

        const { error } = await client.auth.signOut();

        if (error) {
          console.error("Logout failed:", error.message);
          logoutButton.disabled = false;
          return;
        }

        window.location.href = "index.html";
      });

      navAccount.append(welcome, logoutButton);
    } else {
      const login = document.createElement("a");
      login.href = "login.html";
      login.textContent = "Login";

      const signup = document.createElement("a");
      signup.href = "register.html";
      signup.textContent = "Sign Up";

      navAccount.append(login, signup);
    }
  }

  // Listen for login/logout events
  client.auth.onAuthStateChange((_event, session) => {
    updateNavigation(session);
  });

  // Load the current session
  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error("Session error:", error.message);
      return;
    }

    updateNavigation(data.session);
  });
})();
