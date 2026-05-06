"use client";

import clsx from "clsx";

interface BudgetCardProps {
  /** Amount already spent */
  current: number;
  /** Total budget */
  total: number;
  /** Currency symbol shown after the number */
  currency?: string;
  /** Label displayed on the left */
  label?: string;
  className?: string;
}

export function BudgetCard({
  current,
  total,
  currency = "$",
  label = "PRESUPUESTO",
  className,
}: BudgetCardProps) {
  const pct = Math.min(100, Math.max(0, (current / total) * 100));

  return (
    <div
      className={clsx(
        "w-full rounded-2xl px-4 py-6",
        "bg-black/55 backdrop-blur-md",
        "flex flex-col gap-2",
        className
      )}
    >
      {/* Label + amounts row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-widest text-white uppercase">
          {label}
        </span>
        <span className="text-xs font-medium text-white">
          {current}&nbsp;{currency}&nbsp;
          <span className="text-white/60">de</span>
          &nbsp;{total}&nbsp;{currency}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-[cubic-bezier(0.2,0,0,1)]"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={label}
        />
      </div>
    </div>
  );
}

export default BudgetCard;
