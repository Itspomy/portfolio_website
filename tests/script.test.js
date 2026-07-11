/**
 * Unit tests for script.js — the contact form validation module.
 *
 * script.js wires up its behaviour inside a "DOMContentLoaded" handler and
 * operates purely on the DOM, so each test builds the form markup, (re)loads
 * the module, and fires a "DOMContentLoaded" event to attach the handler.
 */

const path = require("path");

const SCRIPT_PATH = path.resolve(__dirname, "..", "script.js");

function buildDom() {
  document.body.innerHTML = `
    <form id="contactForm" novalidate>
      <input type="text" id="name" name="name" />
      <div class="error" id="error-name"></div>
      <input type="email" id="email" name="email" />
      <div class="error" id="error-email"></div>
      <textarea id="message" name="message"></textarea>
      <div class="error" id="error-message"></div>
      <button type="submit">Send Message</button>
      <div class="toast" id="form-toast"></div>
    </form>
  `;
}

function loadScript() {
  // Require the module a single time (see beforeAll). Its "DOMContentLoaded"
  // handler stays attached to `document`; re-dispatching the event re-runs the
  // setup against the freshly rebuilt form, so we avoid stacking duplicate
  // submit handlers across tests.
  document.dispatchEvent(new Event("DOMContentLoaded"));
}

function fillForm({ name, email, message }) {
  if (name !== undefined) document.getElementById("name").value = name;
  if (email !== undefined) document.getElementById("email").value = email;
  if (message !== undefined) document.getElementById("message").value = message;
}

function submit() {
  const form = document.getElementById("contactForm");
  const event = new Event("submit", { bubbles: true, cancelable: true });
  form.dispatchEvent(event);
  return event;
}

const errors = () => ({
  name: document.getElementById("error-name").textContent,
  email: document.getElementById("error-email").textContent,
  message: document.getElementById("error-message").textContent,
});

const toast = () => document.getElementById("form-toast");
const submitBtn = () =>
  document.querySelector("#contactForm button[type=submit]");

beforeAll(() => {
  require(SCRIPT_PATH);
});

beforeEach(() => {
  jest.useFakeTimers();
  buildDom();
  loadScript();
});

afterEach(() => {
  jest.clearAllTimers();
  jest.useRealTimers();
});

describe("submit event handling", () => {
  test("prevents default form submission", () => {
    const event = submit();
    expect(event.defaultPrevented).toBe(true);
  });
});

describe("validation errors", () => {
  test("all fields empty produces an error for each field", () => {
    fillForm({ name: "", email: "", message: "" });
    submit();

    expect(errors().name).toBe("Please enter your name.");
    expect(errors().email).toBe("Please enter your email.");
    expect(errors().message).toBe("Please enter a message.");
  });

  test("whitespace-only values are treated as empty", () => {
    fillForm({ name: "   ", email: "   ", message: "   " });
    submit();

    expect(errors().name).toBe("Please enter your name.");
    expect(errors().email).toBe("Please enter your email.");
    expect(errors().message).toBe("Please enter a message.");
  });

  test("invalid email format is rejected", () => {
    fillForm({ name: "Kidist", email: "not-an-email", message: "Hello" });
    submit();

    expect(errors().name).toBe("");
    expect(errors().email).toBe("Please enter a valid email address.");
    expect(errors().message).toBe("");
  });

  test("missing message is reported on its own", () => {
    fillForm({ name: "Kidist", email: "kidist@example.com", message: "" });
    submit();

    expect(errors().name).toBe("");
    expect(errors().email).toBe("");
    expect(errors().message).toBe("Please enter a message.");
  });

  test("shows a failure toast when validation fails", () => {
    fillForm({ name: "", email: "", message: "" });
    submit();

    expect(toast().textContent).toBe("Please fix form errors and try again.");
    expect(toast().style.color).toBe("rgb(255, 220, 220)");
  });

  test("does not disable the submit button when validation fails", () => {
    fillForm({ name: "", email: "", message: "" });
    submit();

    expect(submitBtn().disabled).toBe(false);
    expect(submitBtn().textContent).toBe("Send Message");
  });

  test("clears previous errors on resubmission", () => {
    fillForm({ name: "", email: "", message: "" });
    submit();
    expect(errors().name).toBe("Please enter your name.");

    fillForm({ name: "Kidist", email: "kidist@example.com", message: "Hi" });
    submit();

    expect(errors().name).toBe("");
    expect(errors().email).toBe("");
    expect(errors().message).toBe("");
  });
});

describe("successful submission", () => {
  beforeEach(() => {
    fillForm({
      name: "  Kidist  ",
      email: "kidist@example.com",
      message: "Hello there!",
    });
  });

  test("no validation errors are shown", () => {
    submit();
    expect(errors().name).toBe("");
    expect(errors().email).toBe("");
    expect(errors().message).toBe("");
  });

  test("disables the submit button and shows a sending state immediately", () => {
    submit();
    expect(submitBtn().disabled).toBe(true);
    expect(submitBtn().textContent).toBe("Sending...");
  });

  test("re-enables the button and shows a success toast after the delay", () => {
    submit();
    jest.advanceTimersByTime(900);

    expect(submitBtn().disabled).toBe(false);
    expect(submitBtn().textContent).toBe("Send Message");
    expect(toast().textContent).toBe(
      "Thanks, Kidist! Your message has been received."
    );
    expect(toast().style.color).toBe("rgb(209, 250, 229)");
  });

  test("resets the form after a successful submission", () => {
    submit();
    jest.advanceTimersByTime(900);

    expect(document.getElementById("name").value).toBe("");
    expect(document.getElementById("email").value).toBe("");
    expect(document.getElementById("message").value).toBe("");
  });
});

describe("toast auto-dismiss", () => {
  test("clears the toast text after the dismiss timeout", () => {
    fillForm({ name: "", email: "", message: "" });
    submit();
    expect(toast().textContent).toBe("Please fix form errors and try again.");

    jest.advanceTimersByTime(3200);
    expect(toast().textContent).toBe("");
  });
});
