import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

type Variant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

// A single button component with a few visual variants, so every
// action in the app (save, cancel, delete) shares the same shape,
// sizing, and focus behavior.
export function Button({
  variant = "primary",
  className = "",
  ...rest
}: ButtonProps) {
  return <button className={`btn btn--${variant} ${className}`} {...rest} />;
}
