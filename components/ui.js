"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Info } from "lucide-react";
import { GLOSSARY } from "@/lib/format";

export function CountUp({ value, format = (v) => Math.round(v).toLocaleString("en-US"), duration = 900 }) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    let raf; const start = performance.now(); const a = from.current; const b = value;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration); const eased = 1 - Math.pow(1 - p, 3);
      setV(a + (b - a) * eased);
      if (p < 1) raf = requestAnimationFrame(tick); else from.current = b;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <span className="num">{format(v)}</span>;
}

export function Badge({ children, color = "#64748B", className, style }) {
  return (
    <span className={clsx("inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider", className)}
      style={{ color, borderColor: color + "55", background: color + "18", ...style }}>
      {children}
    </span>
  );
}

export const STATUS_COLOR = { upcoming: "#38BDF8", completed: "#10B981", in_progress: "#F59E0B", needs_attention: "#EF4444" };
export const StatusBadge = ({ status }) => <Badge color={STATUS_COLOR[status] || "#64748B"}>{status.replace("_", " ")}</Badge>;

export function Hint({ term }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex align-middle" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-label={`What does ${term} mean?`} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} className="ml-1 text-ink-500 hover:text-accent"><Info size={12} /></button>
      {open && <span className="absolute left-1/2 top-5 z-30 w-64 -translate-x-1/2 rounded-lg border border-line bg-raise p-3 text-left text-[12px] normal-case leading-snug tracking-normal text-ink-300 shadow-xl">{GLOSSARY[term]}</span>}
    </span>
  );
}

export function Kpi({ label, value, format, sub, color = "#00D4FF", onClick, active, hint }) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag onClick={onClick} className={clsx("card card-pad w-full text-left transition", onClick && "hover:border-accent/50", active && "border-accent ring-1 ring-accent/40")}>
      <div className="label">{label}{hint && <Hint term={hint} />}</div>
      <div className="mt-2 text-[28px] font-semibold leading-none" style={{ color }}>
        {typeof value === "number" ? <CountUp value={value} format={format} /> : <span className="num">{value}</span>}
      </div>
      {sub && <div className="mt-2 font-mono text-[11px] text-ink-500">{sub}</div>}
    </Tag>
  );
}

export function PageHeader({ title, sub, right }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="h-display text-[28px] leading-tight">{title}</h1>
        {sub && <p className="label mt-1.5">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

export function Segmented({ options, value, onChange, small }) {
  return (
    <div className="inline-flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)}
          className={clsx("rounded-lg border font-mono uppercase tracking-wider transition", small ? "px-2.5 py-1 text-[10.5px]" : "px-4 py-2 text-[11.5px]", value === o.value ? "border-accent/60 bg-accent/10 text-accent" : "border-line text-ink-400 hover:text-ink-100")}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function ProgressSegments({ segments, total, height = 10 }) {
  return (
    <div className="flex w-full overflow-hidden rounded-full bg-line/60" style={{ height }}>
      {segments.map((s, i) => (
        <div key={i} title={`${s.label}: ${s.display ?? s.value}`} className="origin-left animate-grow" style={{ width: `${(s.value / total) * 100}%`, background: s.color, opacity: s.opacity ?? 1 }} />
      ))}
    </div>
  );
}

export const chartTheme = {
  grid: "#242434", axis: "#94A3B8",
  tooltip: { contentStyle: { background: "#171722", border: "1px solid #242434", borderRadius: 10, fontSize: 12, color: "#F1F5F9" }, labelStyle: { color: "#94A3B8" }, itemStyle: { color: "#F1F5F9" } },
  tick: { fill: "#94A3B8", fontSize: 11, fontFamily: "var(--font-plex-mono)" },
};
