"use client";

import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initial: Fields = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(v: Fields): Errors {
    const e: Errors = {};
    if (!v.name.trim()) e.name = "Please enter your name.";
    if (!v.email.trim()) e.email = "Please enter your email.";
    else if (!EMAIL_RE.test(v.email))
      e.email = "Please enter a valid email address.";
    if (!v.message.trim()) e.message = "Please tell us about your project.";
    else if (v.message.trim().length < 10)
      e.message = "Please provide a little more detail (10+ characters).";
    return e;
  }

  function update<K extends keyof Fields>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    // No backend — simulate an async submission.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setValues(initial);
    }, 900);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-card">
        <FaCheckCircle className="mx-auto h-12 w-12 text-green-500" />
        <h3 className="mt-4 text-xl font-bold text-foreground">
          Thank you! Your message is on its way.
        </h3>
        <p className="mt-2 text-foreground-muted">
          A member of the Mamora team will get back to you within one business day.
        </p>
        <Button className="mt-6" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  const fieldClass = (hasError?: string) =>
    cn(
      "w-full rounded-xl border bg-background px-4 py-3 text-foreground placeholder:text-foreground-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary/40",
      hasError ? "border-red-500" : "border-border focus:border-secondary"
    );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={fieldClass(errors.name)}
            placeholder="Jane Doe"
          />
          {errors.name && (
            <p id="err-name" className="mt-1 text-sm text-red-500">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={fieldClass(errors.email)}
            placeholder="jane@company.com"
          />
          {errors.email && (
            <p id="err-email" className="mt-1 text-sm text-red-500">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-foreground">
            Company
          </label>
          <input
            id="company"
            type="text"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            className={fieldClass()}
            placeholder="Company (optional)"
          />
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-foreground">
            Service of interest
          </label>
          <select
            id="service"
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            className={fieldClass()}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "err-message" : undefined}
          className={fieldClass(errors.message)}
          placeholder="Tell us about your goals and how we can help…"
        />
        {errors.message && (
          <p id="err-message" className="mt-1 text-sm text-red-500">
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
        {submitting ? "Sending…" : "Send Message"}
      </Button>
      <p className="mt-3 text-center text-xs text-foreground-muted">
        We respect your privacy. Your details are never shared.
      </p>
    </form>
  );
}
