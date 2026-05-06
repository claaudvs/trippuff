"use client";

import clsx from "clsx";
import Image from "next/image";
import { ReactNode } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * "standard" — image on top, content (title + description + actions) below
 *              on a solid surface. Mirrors the left card in the design.
 *
 * "overlay"  — image fills the entire card; a gradient scrim at the bottom
 *              surfaces the content on top of the image. Mirrors the right card.
 */
type MediaCardVariant = "standard" | "overlay";

interface MediaCardProps {
  /** Absolute or relative URL for the card image */
  image: string;
  /** Alt text for accessibility */
  imageAlt?: string;
  /** Card headline — displayed below image (standard) or on the scrim (overlay) */
  title?: string;
  /** Body text below the title */
  description?: string;
  /** Action area — typically one or more <Button> elements */
  actions?: ReactNode;
  /** Layout/visual variant */
  variant?: MediaCardVariant;
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * M3 MediaCard — image card with two layout variants.
 *
 * Motion:
 *   • Enter: Emphasized decelerate, Long2 (500ms) — scale + fade in
 *   • Hover: Standard easing, Medium2 (300ms) — elevation lift + scale
 *   • Image: Emphasized easing on scale (300ms)
 *
 * Usage:
 *   <MediaCard
 *     image="/city.jpg"
 *     title="Lorem Ipsum"
 *     description="Product Designer who focuses on simplicity & usability."
 *     actions={<Button variant="filled">Sign in</Button>}
 *   />
 *
 *   <MediaCard
 *     image="/city.jpg"
 *     variant="overlay"
 *     title="Lorem Ipsum"
 *     description="Product Designer who focuses on simplicity & usability."
 *     actions={<Button variant="filled">Sign in</Button>}
 *   />
 */
export function MediaCard({
  image,
  imageAlt = "",
  title,
  description,
  actions,
  variant = "standard",
  className,
}: MediaCardProps) {
  return (
    <div
      className={clsx(
        // Shape — M3 card: 12dp corner radius
        "rounded-3xl overflow-hidden",
        // Enter animation — Emphasized decelerate, Long2 (500ms)
        "animate-[card-enter_500ms_cubic-bezier(0.05,0.7,0.1,1.0)_both]",
        // Hover interaction — Standard easing, Medium2 (300ms)
        "group relative cursor-pointer select-none",
        "transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1.0)]",
        "hover:scale-[1.015]",
        "active:scale-[0.99]",

        variant === "standard" && [
          // M3 Elevated card surface
          "bg-(--md-on-primary)",
          "shadow-xl",
          "hover:shadow-2xl",
        ],
        variant === "overlay" && [
          "shadow-lg",
          "hover:shadow-2xl",
        ],

        className
      )}
    >
      {variant === "standard" ? (
        <StandardLayout
          image={image}
          imageAlt={imageAlt}
          title={title}
          description={description}
          actions={actions}
        />
      ) : (
        <OverlayLayout
          image={image}
          imageAlt={imageAlt}
          title={title}
          description={description}
          actions={actions}
        />
      )}
    </div>
  );
}


function StandardLayout({
  image,
  imageAlt,
  title,
  description,
  actions,
}: Omit<MediaCardProps, "variant" | "className">) {
  return (
    <>
      {/* Image — top portion, clip-path keeps rounded corners on the card */}
      <div className="relative w-full aspect-4/3 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          sizes="(max-width: 640px) 100vw, 360px"
          className={clsx(
            "object-cover",
            // Image zoom on hover — Emphasized easing, Medium2 (300ms)
            "transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1.0)]",
            "group-hover:scale-[1.04]"
          )}
        />
      </div>

      {/* Content area */}
      <div className="px-4 pt-4 pb-4 flex flex-col gap-2">
        {title && (
          <h3
            className="text-[22px] font-semibold leading-tight tracking-[0.0015em] text-(--md-on-surface)"
          >
            {title}
          </h3>
        )}

        {description && (
          <p className="text-sm leading-[1.45] text-(--md-on-surface-variant)">
            {description}
          </p>
        )}

        {actions && (
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            {actions}
          </div>
        )}
      </div>
    </>
  );
}

// ─── Overlay Layout ───────────────────────────────────────────────────────────

function OverlayLayout({
  image,
  imageAlt,
  title,
  description,
  actions,
}: Omit<MediaCardProps, "variant" | "className">) {
  return (
    // Outer fixed-height container so the gradient scrim stays anchored
    <div className="relative w-full aspect-[3/4] overflow-hidden">
      {/* Full-bleed image */}
      <Image
        src={image}
        alt={imageAlt ?? ""}
        fill
        sizes="(max-width: 640px) 100vw, 300px"
        className={clsx(
          "object-cover",
          "transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1.0)]",
          "group-hover:scale-[1.04]"
        )}
      />

      {/* Gradient scrim — transparent → opaque dark, anchored to the bottom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 45%, transparent 75%)",
        }}
      />

      {/* Content — sits on the scrim */}
      <div className="absolute inset-x-0 bottom-0 px-4 pb-4 flex flex-col gap-2">
        {title && (
          <h3
            className="text-[22px] font-semibold leading-tight tracking-[0.0015em] text-white"
          >
            {title}
          </h3>
        )}

        {description && (
          <p className="text-sm leading-[1.45] text-white/80">
            {description}
          </p>
        )}

        {actions && (
          <div className="mt-2 flex items-center gap-2 flex-wrap">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

export default MediaCard;
