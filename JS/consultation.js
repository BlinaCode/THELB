
const consultationForm = document.getElementById("consultationForm");

if (consultationForm) {
  const consultationDate = document.getElementById("consultationDate");

  // Prevent selecting a date in the past
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  consultationDate.min = localToday;

  consultationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("consultationEmail").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const spaceType = document.getElementById("spaceType").value;
    const date = consultationDate.value;
    const contactMethod = document.getElementById("contactMethod").value;

    const message = document.getElementById("consultationMessage");

    message.textContent = "";
    message.className = "consultation-message";

    if (
      fullName === "" ||
      email === "" ||
      phone === "" ||
      spaceType === "" ||
      date === "" ||
      contactMethod === ""
    ) {
      message.textContent = "Please complete all required fields.";
      message.classList.add("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      message.textContent = "Please enter a valid email address.";
      message.classList.add("error");
      return;
    }

    if (phone.length < 7) {
      message.textContent = "Please enter a valid phone number.";
      message.classList.add("error");
      return;
    }

    if (date < localToday) {
      message.textContent = "Please select a future date.";
      message.classList.add("error");
      return;
    }

    message.textContent =
      "Thank you! Your consultation request has been submitted successfully.";

    message.classList.add("success");

    consultationForm.reset();
    consultationDate.min = localToday;
  });
}
