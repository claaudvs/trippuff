"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";

const DAYS = [
  { day: "SAB", date: 9 },
  { day: "DOM", date: 10 },
  { day: "LUN", date: 11 },
  { day: "MAR", date: 12 },
  { day: "MIÉ", date: 13 },
  { day: "JUE", date: 14 },
  { day: "VIE", date: 15 },
];

const ACTIVITIES = [
  {
    time: "07:30",
    type: "TRANSPORTE",
    colorClass: "text-(--md-secondary)",
    dotClass: "bg-(--md-secondary)",
    title: "Vuelo Viru Viru → Ezeiza",
    cost: "US$ 320",
  },
  {
    time: "11:00",
    type: "HOSPEDAJE",
    colorClass: "text-(--md-tertiary)",
    dotClass: "bg-(--md-tertiary)",
    title: "Check-in hotel Palermo",
    cost: "",
  },
  {
    time: "14:00",
    type: "ACTIVIDAD",
    colorClass: "text-(--md-primary)",
    dotClass: "bg-(--md-primary)",
    title: "Visita al Obelisco",
    cost: "US$ 0",
  },
  {
    time: "19:30",
    type: "RESTAURANTE",
    colorClass: "text-(--md-error)",
    dotClass: "bg-(--md-error)",
    title: "Cena en La Cabrera",
    cost: "US$ 45",
  },
];

function ProgressRing({ pct }: { pct: number }) {
  const r = 26;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);
  return (
    <div className="relative w-16 h-16 shrink-0">
      <svg width="64" height="64" viewBox="0 0 64 64" className="-rotate-90 absolute inset-0">
        <circle
          cx="32" cy="32" r={r}
          fill="none"
          stroke="var(--md-outline-variant)"
          strokeWidth="5"
        />
        <circle
          cx="32" cy="32" r={r}
          fill="none"
          stroke="var(--md-primary)"
          strokeWidth="5"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-(--md-on-surface)">
        {pct}%
      </span>
    </div>
  );
}

export default function TravelDetailPage() {
  const [activeDay, setActiveDay] = useState(0);
  const spent = 500;
  const total = 1200;
  const pct = Math.round((spent / total) * 100);
  const remaining = total - spent;

  return (
    <div className="animate-[page-enter_450ms_cubic-bezier(0.05,0.7,0.1,1.0)_both] flex flex-col gap-4 pb-6">

      {/* Hero image */}
      <div className="relative h-68 sm:h-88 mx-3 sm:mx-4 rounded-3xl overflow-hidden shadow-2xl">
        <Image
          src="https://images.unsplash.com/photo-1589909202802-8f4aadce1849?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Buenos Aires"
          fill
          sizes="(max-width: 640px) 100vw, 640px"
          className="object-cover"
          priority
        />
        <div
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 55%, transparent 100%)",
          }}
          className="absolute inset-0"
        />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 flex flex-col gap-1.5">
          <span className="text-[11px] font-bold tracking-[0.18em] text-(--md-tertiary) uppercase">
            Mayo 2026
          </span>
          <h1 className="font-[Georgia] text-5xl sm:text-6xl leading-none tracking-tight text-white">
            Buenos Aires
          </h1>
          <p className="text-sm text-white/65 font-medium mt-0.5">
            9 — 15 May · 7 días · Argentina
          </p>
        </div>
      </div>

      {/* Budget & stats card */}
      <div className="mx-3 sm:mx-4 rounded-2xl bg-(--md-surface-container) p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <span className="text-[10px] font-bold tracking-[0.14em] text-(--md-on-surface-variant) uppercase">
              Gastado / Presupuesto
            </span>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-2xl font-bold text-(--md-on-surface)">US$ {spent}</span>
              <span className="text-sm text-(--md-on-surface-variant)">/ US$ {total.toLocaleString()}</span>
            </div>
          </div>
          <ProgressRing pct={pct} />
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 pt-3 border-t border-(--md-outline-variant)">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-bold tracking-[0.12em] text-(--md-on-surface-variant) uppercase">
              Días
            </span>
            <span className="text-xl font-bold text-(--md-on-surface)">7</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-bold tracking-[0.12em] text-(--md-on-surface-variant) uppercase">
              Actividades
            </span>
            <span className="text-xl font-bold text-(--md-on-surface)">5</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-bold tracking-[0.12em] text-(--md-on-surface-variant) uppercase">
              Restante
            </span>
            <span className="text-xl font-bold text-(--md-tertiary)">
              US$ {remaining.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Itinerary section */}
      <div className="mx-3 sm:mx-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-(--md-on-surface)">Itinerario</h2>
          <span className="text-sm text-(--md-on-surface-variant)">Sábado, 9 de Mayo</span>
        </div>

        {/* Day tabs — horizontal scroll */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-1 px-1 pb-1">
          {DAYS.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              className={clsx(
                "flex flex-col items-center gap-0.5 min-w-13 py-2.5 px-3 rounded-xl",
                "transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] cursor-pointer",
                i === activeDay
                  ? "bg-(--md-tertiary) text-(--md-on-tertiary) shadow-md"
                  : "bg-(--md-surface-container) text-(--md-on-surface-variant) hover:bg-(--md-surface-container-high)",
              )}
            >
              <span className="text-[10px] font-bold tracking-wider uppercase">{d.day}</span>
              <span className="text-xl font-bold leading-tight">{d.date}</span>
            </button>
          ))}
        </div>

        {/* Activity list */}
        <div className="flex flex-col gap-2.5">
          {ACTIVITIES.map((a, i) => (
            <div
              key={i}
              className="flex gap-4 items-start bg-(--md-surface-container) rounded-2xl px-4 py-4"
            >
              <span className="text-sm font-mono font-medium text-(--md-on-surface-variant) min-w-11 mt-0.5">
                {a.time}
              </span>
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={clsx("w-1.5 h-1.5 rounded-full shrink-0", a.dotClass)} />
                  <span className={clsx("text-[10px] font-bold tracking-[0.12em] uppercase", a.colorClass)}>
                    {a.type}
                  </span>
                </div>
                <span className="text-sm font-semibold text-(--md-on-surface) leading-snug">
                  {a.title}
                </span>
                {a.cost && (
                  <span className="text-xs text-(--md-on-surface-variant)">{a.cost}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
