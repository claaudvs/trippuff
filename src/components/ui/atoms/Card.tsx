"use client";

import clsx from "clsx";
import { forwardRef, HTMLAttributes, ReactNode } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type CardVariant = "elevated" | "filled" | "outlined";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  /** Adds hover/focus/press state layers and cursor-pointer */
  interactive?: boolean;
  children: ReactNode;
}

// ─── M3 Shadow Tokens ─────────────────────────────────────────────────────────

const shadow1 =
  "shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_1px_rgba(0,0,0,0.15)]";
const shadow2 =
  "shadow-[0_1px_2px_rgba(0,0,0,0.3),0_2px_6px_2px_rgba(0,0,0,0.15)]";

// ─── Variant Styles ───────────────────────────────────────────────────────────

const variantBase: Record<CardVariant, string> = {
  elevated: clsx("bg-(--md-surface-container-low)", shadow1),
  filled: "bg-(--md-surface-container-highest)",
  outlined: "bg-(--md-surface) border border-(--md-outline-variant)",
};

const variantHover: Record<CardVariant, string> = {
  elevated: shadow2,
  filled: shadow1,
  outlined: shadow1,
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * M3 Card — generic container component.
 *
 * Variants: elevated · filled · outlined
 * Motion:   Emphasized decelerate enter (500ms), Standard easing interactions
 *
 * Usage:
 *   <Card>
 *     <p>Content</p>
 *   </Card>
 *
 *   <Card variant="outlined" interactive onClick={...}>
 *     <p>Clickable card</p>
 *   </Card>
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { variant = "elevated", interactive = false, className, children, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        tabIndex={interactive ? 0 : undefined}
        role={interactive ? "button" : undefined}
        className={clsx(
          // Shape — M3 card: 12dp corner radius
          "rounded-xl overflow-hidden",

          // Enter animation — Emphasized decelerate, Long2 (500ms)
          "animate-[card-enter_500ms_cubic-bezier(0.05,0.7,0.1,1.0)_both]",

          // Base variant styles
          variantBase[variant],

          // Interactive states
          interactive && [
            "relative cursor-pointer select-none",
            // Transition — Standard easing, Medium2 (300ms)
            "transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1.0)]",
            `hover:${variantHover[variant]}`,
            "hover:scale-[1.01]",
            "active:scale-[0.99]",
            // M3 state layer via ::before
            "before:absolute before:inset-0 before:pointer-events-none",
            "before:bg-(--md-on-surface)",
            "before:opacity-0 before:transition-opacity before:duration-300",
            "hover:before:opacity-[0.08]",
            "focus-visible:before:opacity-[0.12] focus-visible:outline-none",
            "active:before:opacity-[0.12]",
          ],

          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
