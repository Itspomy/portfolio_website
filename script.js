// Simple client-side form validation and confirmation
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const toast = document.getElementById("form-toast");

  function clearErrors() {
    document.getElementById("error-name").textContent = "";
    document.getElementById("error-email").textContent = "";
    document.getElementById("error-message").textContent = "";
  }

  function showToast(msg, success = true) {
    toast.textContent = msg;
    toast.style.color = success ? "#d1fae5" : "#ffdcdc";
    toast.style.opacity = "1";
    setTimeout(() => (toast.textContent = ""), 3200);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    let valid = true;
    if (!name.value.trim()) {
      document.getElementById("error-name").textContent =
        "Please enter your name.";
      valid = false;
    }
    if (!email.value.trim()) {
      document.getElementById("error-email").textContent =
        "Please enter your email.";
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
      document.getElementById("error-email").textContent =
        "Please enter a valid email address.";
      valid = false;
    }
    if (!message.value.trim()) {
      document.getElementById("error-message").textContent =
        "Please enter a message.";
      valid = false;
    }

    if (!valid) {
      showToast("Please fix form errors and try again.", false);
      return;
    }

    // Simulate submission (no backend) with a small animation
    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
      showToast(
        `Thanks, ${name.value.trim()}! Your message has been received.`
      );
      form.reset();
    }, 900);
  });
});
