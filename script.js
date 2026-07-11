// Simple client-side form validation and confirmation
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const toast = document.getElementById("form-toast");

  // Nothing to wire up if the contact form is not on this page.
  if (!form) {
    return;
  }
  if (!toast) {
    console.error("Contact form toast element (#form-toast) is missing.");
  }

  function setFieldError(fieldId, msg) {
    const el = document.getElementById(fieldId);
    if (!el) {
      console.error(`Missing error element: #${fieldId}`);
      return;
    }
    el.textContent = msg;
  }

  function clearErrors() {
    setFieldError("error-name", "");
    setFieldError("error-email", "");
    setFieldError("error-message", "");
  }

  function showToast(msg, success = true) {
    if (!toast) {
      // Surface the message even when the toast element is unavailable.
      (success ? console.log : console.warn)(msg);
      return;
    }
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

    if (!name || !email || !message) {
      console.error("Contact form is missing one or more input fields.");
      showToast("Something went wrong. Please try again later.", false);
      return;
    }

    let valid = true;
    if (!name.value.trim()) {
      setFieldError("error-name", "Please enter your name.");
      valid = false;
    }
    if (!email.value.trim()) {
      setFieldError("error-email", "Please enter your email.");
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
      setFieldError("error-email", "Please enter a valid email address.");
      valid = false;
    }
    if (!message.value.trim()) {
      setFieldError("error-message", "Please enter a message.");
      valid = false;
    }

    if (!valid) {
      showToast("Please fix form errors and try again.", false);
      return;
    }

    // Simulate submission (no backend) with a small animation.
    const submitBtn = form.querySelector("button[type=submit]");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    setTimeout(() => {
      try {
        showToast(
          `Thanks, ${name.value.trim()}! Your message has been received.`
        );
        form.reset();
      } catch (err) {
        // Do not swallow submission errors: log them and inform the user.
        console.error("Failed to complete form submission:", err);
        showToast("Something went wrong. Please try again later.", false);
      } finally {
        // Always restore the button so the form never gets stuck.
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
        }
      }
    }, 900);
  });
});
