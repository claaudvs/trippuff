"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";

function SunIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

// 4-pointed star — brand mark for Trippuff
function AppLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5 14.5 9.5 22.5 12 14.5 14.5 12 22.5 9.5 14.5 1.5 12 9.5 9.5Z" />
    </svg>
  );
}

const iconBtnClass = clsx(
  "relative w-10 h-10 rounded-full overflow-hidden",
  "flex items-center justify-center",
  "text-(--md-on-surface-variant)",
  "cursor-pointer select-none",
  "before:absolute before:inset-0 before:rounded-full before:pointer-events-none",
  "before:bg-(--md-on-surface) before:opacity-0",
  "before:transition-opacity before:duration-[200ms] before:ease-[cubic-bezier(0.2,0,0,1)]",
  "hover:before:opacity-[0.08]",
  "active:before:opacity-[0.12]",
  "active:scale-95",
  "transition-transform duration-[200ms] ease-[cubic-bezier(0.2,0,0,1)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--md-primary)",
);

export function TopBar() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isDetailPage = pathname?.startsWith("/travel/");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr) {
      setIsDark(attr === "dark");
    } else {
      setIsDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <header
      className={clsx(
        "fixed top-3 left-3 right-3 z-50 h-18 sm:left-4 sm:right-4 sm:top-4",
        "flex items-center justify-between px-4 sm:px-5",
        "bg-(--md-surface-container-low) rounded-2xl",
        "shadow-2xl",
      )}
    >
      {isDetailPage ? (
        /* Back button — shown on travel detail pages */
        <button
          onClick={() => router.back()}
          aria-label="Volver"
          className={iconBtnClass}
        >
          <BackIcon />
        </button>
      ) : (
        /* Brand identity — shown on all other pages */
        <div className="flex items-center gap-2.5 select-none">
          <span className="text-(--md-primary)">
            <AppLogo />
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-(--md-on-surface)">
            Trippuff
          </span>
        </div>
      )}

      {/* Dark / light toggle — M3 icon button */}
      <button
        onClick={toggle}
        aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        disabled={!mounted}
        className={clsx(
          iconBtnClass,
          "disabled:pointer-events-none disabled:opacity-0",
        )}
      >
        {mounted && (
          <span key={isDark ? "sun" : "moon"} className="relative z-10 icon-pop">
            {isDark ? <SunIcon /> : <MoonIcon />}
          </span>
        )}
      </button>
    </header>
  );
}
