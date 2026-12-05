"use client";

import { useState } from "react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import { cn } from "@/lib/utils";

const initialValues = { name: "", email: "", message: "" };
const isDev = process.env.NODE_ENV === "development";

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.message.trim()) {
    errors.message = "Please write a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Your message should be at least 10 characters.";
  }

  return errors;
}

// Used as the button icon while sending
function Spinner({ className }) {
  return (
    <LoaderCircle
      className={cn(className, "animate-spin")}
      aria-hidden="true"
    />
  );
}

function Field({ name, label, error, multiline = false, ...inputProps }) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const Control = multiline ? "textarea" : "input";

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <Control
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "mt-2 w-full rounded-button border bg-background/60 px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted/60 focus:border-accent",
          multiline && "resize-y",
          error ? "border-red-700/40" : "border-line",
        )}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const isConfigured = Boolean(siteConfig.formspreeId);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) =>
      current[name] ? { ...current, [name]: undefined } : current,
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "submitting") return;

    const newErrors = validate(values);
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    // Hidden spam trap: real visitors never fill it in
    const honeypot = new FormData(event.currentTarget).get("_gotcha");
    if (honeypot) {
      setStatus("success");
      return;
    }

    if (!isConfigured) {
      setStatus("error");
      setErrorMessage(
        siteConfig.email
          ? `The contact form is not set up yet. Please email me directly at ${siteConfig.email}.`
          : "The contact form is not set up yet. Please try again later.",
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(
        `https://formspree.io/f/${siteConfig.formspreeId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
            _subject: `New portfolio message from ${values.name.trim()}`,
          }),
        },
      );

      if (response.ok) {
        setValues(initialValues);
        setStatus("success");
        return;
      }

      const data = await response.json().catch(() => null);
      const apiMessage = data?.errors?.map((item) => item.message).join(", ");
      throw new Error(apiMessage || "Something went wrong.");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error && error.message !== "Failed to fetch"
          ? `${error.message} Please try again.`
          : "Could not send your message. Please check your connection and try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-accent">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="text-xl font-semibold text-foreground">Message sent</h3>
        <p className="leading-relaxed text-muted">
          Thank you for reaching out. I will get back to you as soon as I can.
        </p>
        <SecondaryButton size="sm" onClick={() => setStatus("idle")}>
          Send another message
        </SecondaryButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {isDev && !isConfigured && (
        <p className="rounded-button border border-dashed border-line px-3 py-2 text-xs text-muted">
          Dev hint (hidden in production): add NEXT_PUBLIC_FORMSPREE_ID to
          .env.local and restart the dev server to make this form send emails.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          name="name"
          label="Name"
          type="text"
          autoComplete="name"
          maxLength={100}
          placeholder="Your name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Field
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          maxLength={150}
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
      </div>

      <Field
        name="message"
        label="Message"
        multiline
        rows={6}
        maxLength={2000}
        placeholder="How can I help you?"
        value={values.message}
        onChange={handleChange}
        error={errors.message}
      />

      {/* Honeypot field for spam bots (hidden from people and screen readers) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-gotcha">Leave this field empty</label>
        <input
          id="contact-gotcha"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-button border border-red-700/40 bg-red-700/10 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}

      <PrimaryButton
        type="submit"
        icon={status === "submitting" ? Spinner : Send}
        disabled={status === "submitting"}
        className="w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </PrimaryButton>
    </form>
  );
}
