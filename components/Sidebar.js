"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { LayoutDashboard, ClipboardList, Activity, TrendingUp, BarChart3, Compass } from "lucide-react";

const NAV = [
  { href: "/", label: "Event Command Center", m: "M1", icon: LayoutDashboard },
  { href: "/prep", label: "Smart Prep", m: "M2", icon: ClipboardList },
  { href: "/activity", label: "Activity Tracker", m: "M3", icon: Activity },
  { href: "/roi", label: "Post-Event ROI", m: "M4", icon: TrendingUp },
  { href: "/portfolio", label: "Portfolio Analytics", m: "M5", icon: BarChart3 },
  { href: "/strategy", label: "Strategy Engine", m: "M6", icon: Compass },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[232px] flex-col border-r border-line bg-panel/80 backdrop-blur md:flex">
        <div className="px-5 pb-5 pt-6">
          <div className="h-display text-[20px] leading-none"><span className="text-accent">Xsolla</span> EventIQ</div>
          <div className="label mt-2">Americas · Data Intelligence</div>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={clsx("group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition", active ? "bg-accent/10 text-accent" : "text-ink-400 hover:bg-raise hover:text-ink-100")}>
                <n.icon size={16} />
                <span className="flex-1">{n.label}</span>
                <span className="font-mono text-[10px] text-ink-500">{n.m}</span>
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-line p-4">
          <div className="label">Zero runtime AI</div>
          <p className="mt-1.5 text-[11.5px] leading-snug text-ink-500">Every insight was generated at build time and committed as JSON. Sample data only.</p>
        </div>
      </aside>
      <nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-line bg-panel/95 px-1 py-1.5 backdrop-blur md:hidden">
        {NAV.map((n) => {
          const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={clsx("flex flex-1 flex-col items-center gap-0.5 rounded-md py-1.5 text-[9.5px]", active ? "text-accent" : "text-ink-500")}>
              <n.icon size={17} /><span className="font-mono">{n.m}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
