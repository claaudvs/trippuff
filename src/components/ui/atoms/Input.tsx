"use client";

import clsx from "clsx";
import {
  forwardRef,
  useId,
  useState,
  useCallback,
  CSSProperties,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface BaseTextFieldProps {
  label: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  onTrailingIconClick?: () => void;
  helperText?: string;
  errorText?: string;
  error?: boolean;
  characterCount?: boolean;
  maxLength?: number;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

interface InputTextFieldProps
  extends BaseTextFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "disabled" | "required" | "maxLength"> {
  multiline?: false;
  rows?: never;
}

interface TextareaTextFieldProps
  extends BaseTextFieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "disabled" | "required" | "maxLength"> {
  multiline: true;
  rows?: number;
}

type TextFieldProps = InputTextFieldProps | TextareaTextFieldProps;

// ─── Component ───────────────────────────────────────────────────────────────

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, TextFieldProps>(
  (props, ref) => {
    const {
      label,
      leadingIcon,
      trailingIcon,
      onTrailingIconClick,
      helperText,
      errorText,
      error = false,
      characterCount = false,
      maxLength,
      disabled = false,
      required = false,
      className,
      multiline,
      ...rest
    } = props;

    const uid = useId();
    const inputId = `tf-${uid}`;
    const helperId = `tf-helper-${uid}`;

    const [focused, setFocused] = useState(false);
    const [hasValue, setHasValue] = useState(
      Boolean(
        (rest as InputHTMLAttributes<HTMLInputElement>).defaultValue ||
          (rest as InputHTMLAttributes<HTMLInputElement>).value
      )
    );
    const [charCount, setCharCount] = useState(0);

    const isFloating = focused || hasValue;
    const isError = error || Boolean(errorText);
    const supportText = isError ? errorText || helperText : helperText;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setHasValue(e.target.value.length > 0);
        setCharCount(e.target.value.length);
        if (multiline) {
          (rest as TextareaHTMLAttributes<HTMLTextAreaElement>).onChange?.(
            e as React.ChangeEvent<HTMLTextAreaElement>
          );
        } else {
          (rest as InputHTMLAttributes<HTMLInputElement>).onChange?.(
            e as React.ChangeEvent<HTMLInputElement>
          );
        }
      },
      [multiline, rest]
    );

    // ── Field box shadow state ─────────────────────────────────────────────

    const fieldStyle: CSSProperties = {
      background: "white",
      boxShadow: isError
        ? "0 0 0 2px var(--md-error), 0 1px 4px rgba(0,0,0,0.08)"
        : focused
        ? "0 0 0 2px var(--md-primary), 0 1px 4px rgba(0,0,0,0.08)"
        : "0 1px 4px rgba(0,0,0,0.08)",
    };

    // ── Styles ────────────────────────────────────────────────────────────

    const fieldBox = clsx(
      "relative flex items-start w-full rounded-2xl overflow-hidden",
      "transition-shadow duration-[200ms] ease-[cubic-bezier(0.2,0,0,1)]",
      disabled && "opacity-[0.38] pointer-events-none select-none"
    );

    const inputBase = clsx(
      "w-full bg-transparent outline-none border-none",
      "text-[--md-on-surface] text-[16px] leading-[24px]",
      "font-['DM_Sans',sans-serif] font-normal",
      "placeholder:text-transparent",
      "caret-[--md-primary]",
      isError && "caret-[--md-error]",
      "pt-[24px] pb-[8px]",
      leadingIcon ? "pl-0" : "pl-[16px]",
      trailingIcon ? "pr-0" : "pr-[16px]"
    );

    const labelBase = clsx(
      "absolute pointer-events-none select-none",
      "origin-top-left",
      "transition-all duration-[150ms] ease-[cubic-bezier(0.2,0,0,1)]",
      leadingIcon ? "left-0" : "left-[16px]",
      // Resting
      !isFloating && "top-1/2 -translate-y-1/2 text-[16px]",
      // Floating
      isFloating && "top-[8px] translate-y-0 text-[12px]",
      // Colors
      !isError && !focused && "text-[--md-on-surface-variant]",
      !isError && focused && "text-[--md-primary]",
      isError && "text-[--md-error]"
    );

    // ── Icons ─────────────────────────────────────────────────────────────

    const leadingIconEl = leadingIcon && (
      <span
        className={clsx(
          "flex items-center justify-center shrink-0",
          "w-6 h-6 mx-3 mt-4",
          isError ? "text-[--md-error]" : focused ? "text-[--md-primary]" : "text-[--md-on-surface-variant]",
          "transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]"
        )}
        aria-hidden="true"
      >
        {leadingIcon}
      </span>
    );

    const trailingIconEl = trailingIcon && (
      <button
        type="button"
        tabIndex={-1}
        onClick={onTrailingIconClick}
        className={clsx(
          "flex items-center justify-center shrink-0",
          "w-6 h-6 mx-3 mt-4",
          isError ? "text-[--md-error]" : "text-[--md-on-surface-variant]",
          "hover:text-[--md-on-surface]",
          onTrailingIconClick ? "cursor-pointer" : "pointer-events-none",
          "transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]"
        )}
        aria-label="trailing action"
      >
        {trailingIcon}
      </button>
    );

    const sharedInputProps = {
      id: inputId,
      disabled,
      required,
      maxLength,
      "aria-describedby": supportText ? helperId : undefined,
      "aria-invalid": isError,
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false),
      onChange: handleChange,
      className: inputBase,
    };

    return (
      <div className={clsx("flex flex-col gap-1 w-full", className)}>
        {/* ── Field ── */}
        <div className={fieldBox} style={fieldStyle}>
          {leadingIconEl}

          <div className="relative flex-1 min-w-0">
            <label htmlFor={inputId} className={labelBase}>
              {label}
              {required && (
                <span className="ml-[2px] text-[--md-error]" aria-hidden="true">
                  *
                </span>
              )}
            </label>

            {multiline ? (
              <textarea
                ref={ref as React.Ref<HTMLTextAreaElement>}
                rows={(props as TextareaTextFieldProps).rows ?? 4}
                {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
                {...sharedInputProps}
                className={clsx(inputBase, "resize-none")}
              />
            ) : (
              <input
                ref={ref as React.Ref<HTMLInputElement>}
                {...(rest as InputHTMLAttributes<HTMLInputElement>)}
                {...sharedInputProps}
              />
            )}
          </div>

          {trailingIconEl}
        </div>

        {/* ── Support line ── */}
        {(supportText || characterCount) && (
          <div className="flex items-start justify-between px-4">
            {supportText ? (
              <p
                id={helperId}
                className={clsx(
                  "text-[12px] leading-4 font-['DM_Sans',sans-serif]",
                  "transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
                  isError ? "text-[--md-error]" : "text-[--md-on-surface-variant]"
                )}
              >
                {isError && (
                  <span className="mr-1" aria-hidden="true">
                    <ErrorIcon />
                  </span>
                )}
                {supportText}
              </p>
            ) : (
              <span />
            )}

            {characterCount && maxLength && (
              <p
                className={clsx(
                  "text-[12px] leading-4 shrink-0 ml-4",
                  "font-['DM_Sans',sans-serif]",
                  charCount > maxLength ? "text-[--md-error]" : "text-[--md-on-surface-variant]"
                )}
                aria-live="polite"
              >
                {charCount} / {maxLength}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

// ─── Helper icons ─────────────────────────────────────────────────────────────

function ErrorIcon() {
  return (
    <svg
      className="inline w-3 h-3 -mt-px"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
    </svg>
  );
}

export default Input;
