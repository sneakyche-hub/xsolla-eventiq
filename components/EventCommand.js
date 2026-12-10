"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Search, ArrowUpRight } from "lucide-react";
import { Badge, Kpi, PageHeader, ProgressSegments, Segmented, StatusBadge } from "@/components/ui";
import { FOCUS_LABEL, FORMAT_COLOR, FORMAT_LABEL, REGION_COLOR, REGION_LABEL, fmtDate, pct, usd } from "@/lib/format";

const CARD_FILTER = { all: () => true, attended: (e) => e.status === "completed", upcoming: (e) => e.status === "upcoming" };

export default function EventCommand({ events, portfolio }) {
  const [view, setView] = useState("all"); // KPI-driven filter
  const [region, setRegion] = useState("all");
  const [format, setFormat] = useState("all");
  const [focus, setFocus] = useState("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => events
    .filter(CARD_FILTER[view])
    .filter((e) => (region === "all" || e.region === region) && (format === "all" || e.format === format) && (focus === "all" || e.focus === focus))
    .filter((e) => !q || (e.event_name + e.city).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.date.localeCompare(b.date)), [events, view, region, format, focus, q]);

  const done = events.filter((e) => e.status === "completed");
  const up = events.filter((e) => e.status === "upcoming");
  const spentDone = done.reduce((x, e) => x + e.spent, 0);
  const spentUp = up.reduce((x, e) => x + e.spent, 0);
  const forecastUp = up.reduce((x, e) => x + (e.cost - e.spent), 0);
  const totalBudget = spentDone + spentUp + forecastUp;
  const leads = done.reduce((x, e) => x + e.leads, 0);
  const pipe = done.reduce((x, e) => x + e.pipeline, 0);
  const won = done.reduce((x, e) => x + e.won, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Event Command Center" sub={`${events.length} events across US · Canada · LATAM · data as of ${fmtDate(portfolio.as_of)}`} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Total events" value={events.length} onClick={() => setView("all")} active={view === "all"} sub="click to show all" />
        <Kpi label="Events attended" value={done.length} color="#10B981" onClick={() => setView("attended")} active={view === "attended"} sub={`${usd(spentDone)} spent`} />
        <Kpi label="Upcoming" value={up.length} color="#38BDF8" onClick={() => setView("upcoming")} active={view === "upcoming"} sub={`${usd(spentUp + forecastUp)} budgeted`} />
        <Kpi label="Leads (net-new)" value={leads} hint="leads" sub="from attended events" />
        <Kpi label="Pipeline influenced" value={pipe} format={(v) => usd(v)} color="#10B981" hint="roi" sub={`${pct(won / leads)} lead → closed won`} />
      </div>

      <section className="card card-pad mt-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="label">Total event budget</div>
            <div className="mt-1 text-[26px] font-semibold"><span className="num">{usd(totalBudget)}</span> <span className="label">spent + forecast</span></div>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-[11.5px]">
            <button onClick={() => setView("attended")} className="text-left hover:text-accent"><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-good" />Completed spend <b className="ml-1 text-ink-100">{usd(spentDone)}</b></button>
            <button onClick={() => setView("upcoming")} className="text-left hover:text-accent"><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent" />Upcoming spent to date <b className="ml-1 text-ink-100">{usd(spentUp)}</b></button>
            <button onClick={() => setView("upcoming")} className="text-left hover:text-accent"><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-amber" />Forecast remaining <b className="ml-1 text-ink-100">{usd(forecastUp)}</b></button>
          </div>
        </div>
        <div className="mt-4">
          <ProgressSegments total={totalBudget} height={14} segments={[
            { value: spentDone, color: "#10B981", label: "Completed spend", display: usd(spentDone) },
            { value: spentUp, color: "#00D4FF", label: "Upcoming spent", display: usd(spentUp) },
            { value: forecastUp, color: "#F59E0B", label: "Forecast remaining", display: usd(forecastUp), opacity: 0.8 },
          ]} />
        </div>
        <p className="mt-3 text-[12px] text-ink-500">Click a legend item or KPI to filter the events below. Budget bars on each event are split by activation.</p>
      </section>

      <section className="card card-pad mt-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1 md:max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search event or city" className="w-full rounded-lg border border-line bg-base py-2 pl-9 pr-3 text-[13px] outline-none focus:border-accent/60" />
          </div>
          <Select value={region} onChange={setRegion} label="Region" options={[["all", "All regions"], ...Object.entries(REGION_LABEL)]} />
          <Select value={format} onChange={setFormat} label="Format" options={[["all", "All formats"], ...Object.entries(FORMAT_LABEL)]} />
          <Select value={focus} onChange={setFocus} label="Focus" options={[["all", "All focus"], ...["mobile", "pc_console", "indie", "general"].map((k) => [k, FOCUS_LABEL[k]])]} />
          <div className="ml-auto"><Segmented small value={view} onChange={setView} options={[{ value: "all", label: "All" }, { value: "attended", label: "Attended" }, { value: "upcoming", label: "Upcoming" }]} /></div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="tbl w-full min-w-[980px]">
            <thead><tr><th>Event</th><th>Status</th><th>Region · format</th><th>Activations</th><th style={{ minWidth: 200 }}>Budget by activation</th><th>Leads</th><th>Pipeline</th><th>ROI</th><th /></tr></thead>
            <tbody>
              {filtered.map((e) => {
                const on = e.activations.filter((a) => a.type === "onsite").length, off = e.activations.length - on;
                const href = e.status === "completed" ? `/roi?event=${e.event_id}` : `/prep?event=${e.event_id}`;
                return (
                  <tr key={e.event_id}>
                    <td><Link href={href} className="font-medium hover:text-accent">{e.event_name}</Link><div className="font-mono text-[11px] text-ink-500">{e.city} · {fmtDate(e.date)}</div></td>
                    <td><StatusBadge status={e.status} /></td>
                    <td><div className="flex items-center gap-1.5 text-[12.5px]"><span className="h-2 w-2 rounded-full" style={{ background: REGION_COLOR[e.region] }} />{REGION_LABEL[e.region]}</div><div className="mt-1"><Badge color={FORMAT_COLOR[e.format]}>{FORMAT_LABEL[e.format]}</Badge></div></td>
                    <td className="font-mono text-[12px]"><span className="text-accent">{on} on-site</span><br /><span className="text-amber">{off} off-site</span></td>
                    <td>
                      <div className="mb-1 flex justify-between font-mono text-[11px]"><b className="text-ink-100">{usd(e.cost)}</b><span className="text-ink-500">{e.status === "completed" ? "actual" : `${usd(e.spent)} spent`}</span></div>
                      <ProgressSegments total={e.cost} height={8} segments={[...e.activations.map((a) => ({ value: a.cost, color: a.color, label: `${a.type === "onsite" ? "On-site" : "Off-site"}: ${a.name}`, display: usd(a.cost) })), { value: e.overhead, color: "#475569", label: "Overhead", display: usd(e.overhead) }]} />
                    </td>
                    <td className="num">{e.leads}{e.isForecastLeads && <span className="ml-1 text-[10px] text-ink-500">est.</span>}</td>
                    <td className="num">{e.pipeline ? usd(e.pipeline) : "n/a"}{e.isForecastLeads && e.pipeline > 0 && <span className="ml-1 text-[10px] text-ink-500">fcst</span>}</td>
                    <td className="num text-accent">{e.roi ? e.roi + "x" : "n/a"}</td>
                    <td><Link href={href} className="text-ink-500 hover:text-accent" aria-label={`Open ${e.event_name}`}><ArrowUpRight size={16} /></Link></td>
                  </tr>
                );
              })}
              {!filtered.length && <tr><td colSpan={9} className="py-10 text-center text-ink-500">No events match these filters.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap gap-4 font-mono text-[11px] text-ink-500">
          <span>Showing {filtered.length} of {events.length}</span>
          <span>Completed events open the ROI view · upcoming events open Smart Prep</span>
        </div>
      </section>
    </div>
  );
}

function Select({ value, onChange, options, label }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={clsx("rounded-lg border border-line bg-base px-3 py-2 text-[13px] outline-none focus:border-accent/60", value !== "all" && "border-accent/50 text-accent")}>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );
}
