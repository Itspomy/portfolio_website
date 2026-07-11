// Page rendering and client-side contact form validation.

const projectCard = (p) => `
  <div class="project-card">
    <div class="project-image">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" />
    </div>
    <div class="project-content">
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.description)}</p>
      <div class="project-tech">
        ${p.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
      </div>
      <a href="${escapeHtml(p.link)}" class="btn-secondary" target="_blank">View Project</a>
    </div>
  </div>`;

const skillItem = (s) => `
  <div class="skill-item">
    <h3>${escapeHtml(s.name)}</h3>
    <div class="skill-bar">
      <div class="skill-fill" style="width: ${Number(s.level)}%"></div>
    </div>
    <span>${Number(s.level)}%</span>
  </div>`;

// Fields to validate, paired with the element that shows their error.
const contactFields = [
  {
    id: "name",
    errorId: "error-name",
    validate: (v) => (v.trim() ? "" : "Please enter your name."),
  },
  {
    id: "email",
    errorId: "error-email",
    validate: (v) => {
      if (!v.trim()) return "Please enter your email.";
      if (!/^\S+@\S+\.\S+$/.test(v)) return "Please enter a valid email address.";
      return "";
    },
  },
  {
    id: "message",
    errorId: "error-message",
    validate: (v) => (v.trim() ? "" : "Please enter a message."),
  },
];

document.addEventListener("DOMContentLoaded", function () {
  renderList($("projects-grid"), projects, projectCard);
  renderList($("skills-grid"), skills, skillItem);

  const form = $("contactForm");
  const toast = $("form-toast");
  if (!form) return;

  function clearErrors() {
    contactFields.forEach((f) => {
      $(f.errorId).textContent = "";
    });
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

    let valid = true;
    contactFields.forEach((f) => {
      const error = f.validate($(f.id).value);
      if (error) {
        $(f.errorId).textContent = error;
        valid = false;
      }
    });

    if (!valid) {
      showToast("Please fix form errors and try again.", false);
      return;
    }

    // Simulate submission (no backend) with a small animation
    const submitBtn = form.querySelector("button[type=submit]");
    const name = $("name");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
      showToast(`Thanks, ${name.value.trim()}! Your message has been received.`);
      form.reset();
    }, 900);
  });
});
