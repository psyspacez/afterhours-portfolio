"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Arrow } from "./editorial";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email address", autoComplete: "email", maxLength: 254 },
  { name: "company", label: "Company", autoComplete: "organization", maxLength: 120 },
  { name: "role", label: "Role", autoComplete: "organization-title", maxLength: 120 },
  { name: "city", label: "City", autoComplete: "address-level2", maxLength: 120 },
  { name: "interest", label: "What brings you to Afterhours?", autoComplete: "off", maxLength: 1500 },
] as const;

type Field = (typeof fields)[number];
type Control = HTMLInputElement | HTMLTextAreaElement;

function fieldError(field: Field, input: Control) {
  if (!input.value.trim()) return `Enter ${field.name === "interest" ? "a short introduction" : `your ${field.label.toLowerCase()}`}.`;
  if (input.validity.typeMismatch) return "Enter a valid email address.";
  return undefined;
}

export function ApplicationForm() {
  const [errors, setErrors] = useState<Partial<Record<Field["name"], string>>>({});
  const [ready, setReady] = useState(false);
  const [complete, setComplete] = useState(false);
  const success = useRef<HTMLDivElement>(null);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (complete) success.current?.focus();
  }, [complete]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors: typeof errors = {};
    let firstInvalid: Control | undefined;

    for (const field of fields) {
      const input = form.elements.namedItem(field.name) as Control;
      const message = fieldError(field, input);
      if (message) {
        nextErrors[field.name] = message;
        firstInvalid ??= input;
      }
    }

    setErrors(nextErrors);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    setComplete(true);
  }

  if (complete) {
    return (
      <div className="form-success" tabIndex={-1} ref={success}>
        <h3>Thank you for introducing yourself.</h3>
        <p>Your demo application is complete. Your details stayed in this browser.</p>
      </div>
    );
  }

  return (
    <form className="application-form" onSubmit={submit} noValidate aria-describedby="form-note">
      {fields.map((field) => {
        const error = errors[field.name];
        const input = {
          id: `apply-${field.name}`, name: field.name, autoComplete: field.autoComplete,
          required: true, maxLength: field.maxLength, "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `error-${field.name}` : undefined,
          onChange: (event: FormEvent<Control>) => {
            if (error) setErrors({ ...errors, [field.name]: fieldError(field, event.currentTarget) });
          },
        };
        return (
          <div className={`field ${field.name === "interest" ? "field-wide" : ""}`} key={field.name}>
            <label htmlFor={input.id}>{field.label}</label>
            {field.name === "interest" ? <textarea {...input} rows={2} /> : <input {...input} type={field.name === "email" ? "email" : "text"} />}
            {error && <span className="field-error" id={`error-${field.name}`} role="alert">{error}</span>}
          </div>
        );
      })}
      <div className="form-actions field-wide">
        <button className="button" type="submit" disabled={!ready}>Send application <Arrow /></button>
        <p id="form-note">All fields are required.</p>
      </div>
    </form>
  );
}
