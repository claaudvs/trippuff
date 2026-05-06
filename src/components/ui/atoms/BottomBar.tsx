"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

function PersonIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M4 20c0-4 3.582-7 8-7s8 3 8 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WalletIcon({ className }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="5" width="20" height="15" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M2 10h20" stroke="currentColor" strokeWidth="2" />
      <rect x="14" y="13" width="5" height="3" rx="1.5" fill="currentColor" />
    </svg>
  );
}

const NAV_ITEMS = [
  { label: "Perfil", href: "/profile", Icon: PersonIcon, desktopHidden: false },
  // Wallet sólo en tablet y abajo
  { label: "Wallet", href: "/wallet", Icon: WalletIcon, desktopHidden: true },
] as const;

export function BottomBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className={clsx(
        // Floating card — detached from edges
        "fixed bottom-3 left-3 right-3 z-50 h-20 sm:bottom-4 sm:left-4 sm:right-4",
        "flex items-start justify-around pt-3 px-6",
        // Card surface + M3 elevation level 2
        "bg-(--md-surface-container-low) rounded-2xl",
        "shadow-2xl",
      )}
    >
      {NAV_ITEMS.map(({ label, href, Icon, desktopHidden }) => {
        const isActive = pathname === href || pathname.startsWith(href + "/");

        return (
          <Link
            key={href}
            href={href}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
            className={clsx(
              "flex flex-col items-center gap-1 min-w-16",
              "transition-colors duration-[200ms] ease-[cubic-bezier(0.2,0,0,1)]",
              // Wallet sólo hasta lg (tablet y abajo)
              desktopHidden && "lg:hidden",
            )}
          >
            {/* M3 navigation indicator pill */}
            <span
              className={clsx(
                "flex items-center justify-center",
                "w-16 h-8 rounded-full",
                "transition-all duration-[300ms] ease-[cubic-bezier(0.2,0,0,1)]",
                isActive
                  ? "bg-(--md-secondary-container)"
                  : "hover:bg-(--md-on-surface)/[0.08] active:bg-(--md-on-surface)/[0.12]",
              )}
            >
              <Icon
                className={clsx(
                  "w-6 h-6 transition-colors duration-[200ms]",
                  isActive
                    ? "text-(--md-on-secondary-container)"
                    : "text-(--md-on-surface-variant)",
                )}
              />
            </span>

            {/* Nav label */}
            <span
              className={clsx(
                "text-[11px] tracking-[0.01em] transition-colors duration-[200ms]",
                isActive
                  ? "font-semibold text-(--md-on-secondary-container)"
                  : "font-medium text-(--md-on-surface-variant)",
              )}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
