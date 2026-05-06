"use client";

import clsx from "clsx";
import { forwardRef, ButtonHTMLAttributes, ReactNode } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type ButtonVariant =
  | "filled"       // highest emphasis
  | "tonal"        // medium-high emphasis
  | "outlined"     // medium emphasis
  | "elevated"     // medium emphasis (with shadow)
  | "text";        // lowest emphasis

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  loading?: boolean;
  children: ReactNode;
}

// ─── State Layer (M3 Ripple / Hover / Focus) ──────────────────────────────────
// M3 uses a "state layer" overlay that changes opacity on interaction.
// We simulate this with a pseudo-element via a wrapper span + CSS.

// ─── Variant Styles ───────────────────────────────────────────────────────────

const variantStyles: Record<ButtonVariant, string> = {
  filled: [
    // Container
    "bg-(--md-primary) text-(--md-on-primary)",
    // State layer (hover/pressed via group)
    "before:bg-(--md-on-primary)",
    // Shadow — none by default in M3 filled
    "shadow-none",
    // Disabled
    "disabled:bg-(--md-on-surface)/[.12] disabled:text-(--md-on-surface)/[.38]",
  ].join(" "),

  tonal: [
    "bg-(--md-secondary-container) text-(--md-on-secondary-container)",
    "before:bg-(--md-on-secondary-container)",
    "shadow-none",
    "disabled:bg-(--md-on-surface)/[.12] disabled:text-(--md-on-surface)/[.38]",
  ].join(" "),

  outlined: [
    "bg-transparent text-(--md-primary)",
    "border border-(--md-outline)",
    "before:bg-(--md-primary)",
    "disabled:border-(--md-on-surface)/[.12] disabled:text-(--md-on-surface)/[.38]",
  ].join(" "),

  elevated: [
    "bg-(--md-surface-container-low) text-(--md-primary)",
    "before:bg-(--md-primary)",
    // M3 elevated uses shadow level 1
    "shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_1px_rgba(0,0,0,0.15)]",
    "hover:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_2px_6px_2px_rgba(0,0,0,0.15)]",
    "active:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_1px_rgba(0,0,0,0.15)]",
    "disabled:shadow-none disabled:bg-(--md-on-surface)/[.12] disabled:text-(--md-on-surface)/[.38]",
  ].join(" "),

  text: [
    "bg-transparent text-(--md-primary)",
    "before:bg-(--md-primary)",
    "disabled:text-(--md-on-surface)/[.38]",
  ].join(" "),
};

// ─── Size Styles ──────────────────────────────────────────────────────────────
// M3 spec: height 40dp, horizontal padding 24dp (16dp with icon), label-large font

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-[13px] gap-1.5",
  md: "h-10 px-6 text-[14px] gap-2",      // M3 default
  lg: "h-12 px-8 text-[15px] gap-2.5",
};

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: "text-[16px] w-4 h-4",
  md: "text-[18px] w-[18px] h-[18px]",
  lg: "text-[20px] w-5 h-5",
};

// Tighten left padding when leading icon is present (M3: 16dp left, 24dp right)
const leadingIconPadding: Record<ButtonSize, string> = {
  sm: "pl-3",
  md: "pl-4",
  lg: "pl-5",
};

const trailingIconPadding: Record<ButtonSize, string> = {
  sm: "pr-3",
  md: "pr-4",
  lg: "pr-5",
};

// ─── Spinner ──────────────────────────────────────────────────────────────────

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={clsx("animate-spin", className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * M3 Button — Material Design 3
 *
 * Variants: filled · tonal · outlined · elevated · text
 * Motion:   M3 "Emphasized" easing (cubic-bezier(0.2, 0, 0, 1.0))
 *           State layer with 8% hover, 12% pressed, 12% focus opacity
 *
 * Usage:
 *   <Button variant="filled">Label</Button>
 *   <Button variant="tonal" leadingIcon={<Icon />}>Label</Button>
 *   <Button variant="outlined" loading>Saving...</Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "filled",
      size = "md",
      leadingIcon,
      trailingIcon,
      loading = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        className={clsx(
          // ── Base layout
          "relative inline-flex items-center justify-center",
          "select-none cursor-pointer",
          "overflow-hidden",
          "rounded-full",        // M3: fully rounded (full pill shape)
          "font-medium tracking-[0.00625em]", // label-large: 0.1px tracking

          // ── M3 Emphasized easing for all transitions
          // cubic-bezier(0.2, 0, 0, 1.0) — standard M3 emphasized decelerate
          "transition-all duration-[200ms] ease-[cubic-bezier(0.2,0,0,1.0)]",

          // ── State layer (before pseudo-element)
          // M3 uses a color overlay at specific opacities per state
          "before:absolute before:inset-0 before:rounded-full",
          "before:opacity-0 before:transition-opacity",
          "before:duration-[200ms] before:ease-[cubic-bezier(0.2,0,0,1.0)]",
          "before:pointer-events-none",

          // Hover: 8% state layer
          "hover:before:opacity-[0.08]",
          // Focus-visible: 12% state layer
          "focus-visible:before:opacity-[0.12]",
          "focus-visible:outline-none",
          // Active/pressed: 12% state layer
          "active:before:opacity-[0.12]",
          // Active scale — subtle M3 press feedback
          "active:scale-[0.98]",

          // ── Disabled
          "disabled:pointer-events-none disabled:cursor-not-allowed",

          // ── Size
          sizeStyles[size],
          leadingIcon && leadingIconPadding[size],
          trailingIcon && !leadingIcon && trailingIconPadding[size],

          // ── Variant
          variantStyles[variant],

          className
        )}
        {...props}
      >
        {/* Leading icon or spinner */}
        {loading ? (
          <Spinner className={clsx(iconSizeStyles[size])} />
        ) : leadingIcon ? (
          <span
            className={clsx(
              "inline-flex items-center justify-center shrink-0",
              iconSizeStyles[size]
            )}
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        ) : null}

        {/* Label */}
        <span className="relative z-10">{children}</span>

        {/* Trailing icon */}
        {!loading && trailingIcon && (
          <span
            className={clsx(
              "inline-flex items-center justify-center shrink-0",
              iconSizeStyles[size]
            )}
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;