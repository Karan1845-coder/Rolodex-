import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "./Button";
import type { UserFormValues } from "../types/user";
import "./UserForm.css";

interface UserFormProps {
  initialValues: UserFormValues;
  mode: "create" | "edit";
  isSubmitting: boolean;
  onSubmit: (values: UserFormValues) => void;
  onCancel: () => void;
}

type FieldErrors = Partial<Record<keyof UserFormValues, string>>;

// Lightweight validation — just enough to catch empty required fields
// and an obviously malformed email before we bother hitting the API.
function validate(values: UserFormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.username.trim()) errors.username = "Username is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  return errors;
}

// Shared by both the "create" and "edit" flows — only the initial
// values, submit label, and submit handler differ between the two.
export function UserForm({
  initialValues,
  mode,
  isSubmitting,
  onSubmit,
  onCancel,
}: UserFormProps) {
  const [values, setValues] = useState<UserFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});

  function handleChange(field: keyof UserFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values);
    }
  }

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      <div className="user-form__grid">
        <Field
          label="Full name"
          required
          value={values.name}
          error={errors.name}
          onChange={(v) => handleChange("name", v)}
          autoFocus
        />
        <Field
          label="Username"
          required
          value={values.username}
          error={errors.username}
          onChange={(v) => handleChange("username", v)}
        />
        <Field
          label="Email"
          type="email"
          required
          value={values.email}
          error={errors.email}
          onChange={(v) => handleChange("email", v)}
        />
        <Field
          label="Phone"
          value={values.phone}
          onChange={(v) => handleChange("phone", v)}
        />
        <Field
          label="Website"
          value={values.website}
          onChange={(v) => handleChange("website", v)}
        />
        <Field
          label="Company"
          value={values.companyName}
          onChange={(v) => handleChange("companyName", v)}
        />
        <Field
          label="Street"
          value={values.street}
          onChange={(v) => handleChange("street", v)}
        />
        <Field
          label="City"
          value={values.city}
          onChange={(v) => handleChange("city", v)}
        />
      </div>

      <div className="user-form__footer">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving…"
            : mode === "create"
            ? "Add user"
            : "Save changes"}
        </Button>
      </div>
    </form>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
  error?: string;
  autoFocus?: boolean;
}

// A labeled text input with inline error message. Kept local to this
// file since it's only ever used inside UserForm.
function Field({
  label,
  value,
  onChange,
  required,
  type = "text",
  error,
  autoFocus,
}: FieldProps) {
  return (
    <label className="user-form__field">
      <span className="user-form__label">
        {label}
        {required && <span className="user-form__required">*</span>}
      </span>
      <input
        type={type}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        className={error ? "is-invalid" : ""}
        aria-invalid={Boolean(error)}
      />
      {error && <span className="user-form__error">{error}</span>}
    </label>
  );
}
