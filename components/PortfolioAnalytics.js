"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge, Kpi, PageHeader, Segmented, chartTheme } from "@/components/ui";
import { FOCUS_LABEL, FORMAT_COLOR, FORMAT_LABEL, REGION_COLOR, REGION_LABEL, pct, usd } from "@/lib/format";

const METRICS = {
  pipeline: { label: "Pipeline", get: (e) => e.pipeline, fmt: usd },
  leads: { label: "Lead volume", get: (e) => e.leads, fmt: (v) => v },
  conv: { label: "Conversion", get: (e) => e.conv, fmt: (v) => pct(v) },
  roi: { label: "ROI multiple", get: (e) => e.roi, fmt: (v) => v + "x" },
  efficiency: { label: "Cost per sale", get: (e) => e.cps, fmt: usd, asc: true },
};
const tipFmt = { ...chartTheme.tooltip, cursor: { fill: "#ffffff08" } };

export default function PortfolioAnalytics({ events, byRegion, byFocus, byFormat, onOff, reps, cadence, totals }) {
  const [metric, setMetric] = useState("roi");
  const m = METRICS[metric];
  const ranked = useMemo(() => [...events].sort((a, b) => (m.asc ? m.get(a) - m.get(b) : m.get(b) - m.get(a))), [events, m]);
  const max = Math.max(...events.map(m.get));
  const [on, off] = [onOff.find((x) => x.type === "onsite"), onOff.find((x) => x.type === "offsite")];
  const yoy = events.filter((e) => e.prior);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Portfolio Analytics" sub={`Cross-event performance · ${totals.events} completed events · ${usd(totals.cost_usd)} invested`} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Total invested" value={usd(totals.cost_usd)} />
        <Kpi label="Leads" value={totals.leads} hint="leads" />
        <Kpi label="Pipeline" value={usd(totals.pipeline_usd)} color="#10B981" />
        <Kpi label="Blended ROI" value={`${totals.roi_multiple}x`} hint="roi" />
        <Kpi label="Cost per sale" value={usd(totals.cost_per_closed_won_usd)} color="#F59E0B" hint="costPerSale" />
      </div>

      <section className="card card-pad mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h3 className="h-display text-[17px]">Event rankings</h3><p className="label mt-1">Click an event to open its ROI view</p></div>
          <Segmented small value={metric} onChange={setMetric} options={Object.entries(METRICS).map(([v, o]) => ({ value: v, label: o.label }))} />
        </div>
        <ol className="mt-4 space-y-1.5">
          {ranked.map((e, i) => (
            <li key={e.event_id} className="grid grid-cols-[22px_minmax(130px,230px)_1fr_80px] items-center gap-3 text-[13px]">
              <span className="font-mono text-[11px] text-ink-500">{i + 1}</span>
              <Link href={`/roi?event=${e.event_id}`} className="truncate hover:text-accent">{e.short}</Link>
              <div className="h-2.5 rounded-full bg-line/60"><div className="h-full origin-left animate-grow rounded-full" style={{ width: `${Math.max(3, (m.get(e) / max) * 100)}%`, background: REGION_COLOR[e.region] }} /></div>
              <span className="num text-right">{m.fmt(m.get(e))}</span>
            </li>))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-4 font-mono text-[11px] text-ink-500">{Object.entries(REGION_LABEL).map(([k, l]) => <span key={k}><i className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: REGION_COLOR[k] }} />{l}</span>)}</div>
      </section>

      <section className="card card-pad mt-4">
        <h3 className="h-display text-[17px]">On-site vs. off-site activations</h3>
        <p className="label mt-1">Are floor booths or social / clubhouse activations producing better results?</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[[on, "On-site (booth, panel, sponsorship)", "#00D4FF"], [off, "Off-site (dinners, happy hours, clubhouse)", "#F59E0B"]].map(([o, l, c]) => (
            <div key={o.type} className="rounded-xl border border-line bg-raise p-4" style={{ borderTop: `3px solid ${c}` }}>
              <div className="font-medium" style={{ color: c }}>{l}</div>
              <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-[12px]">
                <div><div className="text-ink-500">Spend</div><div className="text-[18px] text-ink-100">{usd(o.cost_usd)}</div></div>
                <div><div className="text-ink-500">Cost / meeting</div><div className="text-[18px] text-ink-100">{usd(o.cost_per_meeting_usd)}</div></div>
                <div><div className="text-ink-500">Meetings / $100K</div><div className="text-[18px] text-good">{o.meetings_per_100k}</div></div>
                <div><div className="text-ink-500">Leads / $100K</div><div className="text-[18px] text-ink-100">{o.leads_per_100k}</div></div>
              </div>
            </div>))}
        </div>
        <p className="mt-4 rounded-lg border border-line bg-raise p-3 text-[13px] text-ink-300">{(() => { const mr = off.meetings_per_100k / on.meetings_per_100k, lr = off.leads_per_100k / on.leads_per_100k; const hi = mr >= 1 ? off : on; const lo = mr >= 1 ? on : off; return <>Per $100K, <b className="text-good">{hi.type === "offsite" ? "off-site" : "on-site"}</b> activations book <b className="text-good">{(Math.max(mr, 1 / mr)).toFixed(1)}x</b> more meetings than {lo.type === "offsite" ? "off-site" : "on-site"}, and {lr >= 1 ? "off-site also captures" : "on-site captures"} <b>{Math.max(lr, 1 / lr).toFixed(1)}x</b> more leads. Association panels (for example with Women in Games) will be tracked as a separate activation type once data exists.</>; })()}</p>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Chart title="Regional breakdown" sub="Pipeline and cost by region">
          <BarChart data={byRegion.map((r) => ({ ...r, label: r.label }))}><CartesianGrid vertical={false} stroke={chartTheme.grid} /><XAxis dataKey="label" tick={chartTheme.tick} stroke={chartTheme.grid} /><YAxis tickFormatter={usd} tick={chartTheme.tick} width={52} stroke={chartTheme.grid} /><Tooltip {...tipFmt} formatter={(v) => usd(v)} /><Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="cost_usd" name="Cost" fill="#475569" radius={[4, 4, 0, 0]} /><Bar dataKey="pipeline_usd" name="Pipeline" fill="#00D4FF" radius={[4, 4, 0, 0]} /></BarChart>
        </Chart>
        <Chart title="Event format performance" sub="ROI multiple by format">
          <BarChart data={byFormat.map((f) => ({ name: FORMAT_LABEL[f.key], roi: f.roi_multiple, key: f.key }))}><CartesianGrid vertical={false} stroke={chartTheme.grid} /><XAxis dataKey="name" tick={{ ...chartTheme.tick, fontSize: 10 }} stroke={chartTheme.grid} /><YAxis tick={chartTheme.tick} width={36} stroke={chartTheme.grid} unit="x" /><Tooltip {...tipFmt} formatter={(v) => v + "x"} />
            <Bar dataKey="roi" name="ROI" radius={[4, 4, 0, 0]}>{byFormat.map((f) => <Cell key={f.key} fill={FORMAT_COLOR[f.key]} />)}</Bar></BarChart>
        </Chart>
        <Chart title="Gaming focus performance" sub="Pipeline by focus area">
          <BarChart data={byFocus.map((f) => ({ name: FOCUS_LABEL[f.key] || f.key, pipeline: f.pipeline_usd, conv: f.conversion_rate }))}><CartesianGrid vertical={false} stroke={chartTheme.grid} /><XAxis dataKey="name" tick={chartTheme.tick} stroke={chartTheme.grid} /><YAxis tickFormatter={usd} tick={chartTheme.tick} width={52} stroke={chartTheme.grid} /><Tooltip {...tipFmt} formatter={(v, n) => (n === "Conversion" ? pct(v) : usd(v))} />
            <Bar dataKey="pipeline" name="Pipeline" fill="#10B981" radius={[4, 4, 0, 0]} /></BarChart>
        </Chart>
        <Chart title="Monthly event cadence" sub="Events per month, completed vs. upcoming">
          <BarChart data={cadence.map((c) => ({ ...c, month: c.month.slice(2) }))}><CartesianGrid vertical={false} stroke={chartTheme.grid} /><XAxis dataKey="month" tick={{ ...chartTheme.tick, fontSize: 9.5 }} stroke={chartTheme.grid} interval={0} angle={-40} textAnchor="end" height={46} /><YAxis allowDecimals={false} tick={chartTheme.tick} width={24} stroke={chartTheme.grid} /><Tooltip {...tipFmt} /><Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="completed" stackId="a" name="Completed" fill="#10B981" /><Bar dataKey="upcoming" stackId="a" name="Upcoming" fill="#38BDF8" radius={[4, 4, 0, 0]} /></BarChart>
        </Chart>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card card-pad">
          <h3 className="h-display text-[17px]">Year-over-year trend</h3>
          <p className="label mt-1">Events with 2024 data: costs, outputs and direction</p>
          <table className="tbl mt-3 w-full"><thead><tr><th>Event</th><th>Cost</th><th>Pipeline</th><th>ROI</th><th>Trend</th></tr></thead><tbody>
            {yoy.map((e) => { const d = e.roi - e.prior.roi_multiple; return (
              <tr key={e.event_id}><td><Link href={`/roi?event=${e.event_id}`} className="hover:text-accent">{e.short}</Link></td>
                <td className="num text-[12px]">{usd(e.prior.cost_usd)} → {usd(e.cost)}</td><td className="num text-[12px]">{usd(e.prior.pipeline_value_usd)} → {usd(e.pipeline)}</td>
                <td className="num text-[12px]">{e.prior.roi_multiple}x → <b className="text-accent">{e.roi}x</b></td><td><Badge color={d >= 0 ? "#10B981" : "#EF4444"}>{d >= 0 ? "Better" : "Worse"}</Badge></td></tr>); })}</tbody></table>
        </section>
        <section className="card card-pad">
          <h3 className="h-display text-[17px]">Rep leaderboard</h3>
          <p className="label mt-1">Conversations and meetings logged (from CRM)</p>
          <table className="tbl mt-3 w-full"><thead><tr><th>Rep</th><th>Conversations</th><th>Meetings</th><th>Demos</th></tr></thead><tbody>
            {reps.map((r, i) => <tr key={r.rep}><td><span className="mr-2 font-mono text-[11px] text-ink-500">{i + 1}</span>{r.rep}</td><td className="num">{r.conversations}</td><td className="num text-good">{r.meetings_booked}</td><td className="num">{r.demos}</td></tr>)}</tbody></table>
        </section>
      </div>
    </div>
  );
}

function Chart({ title, sub, children }) {
  return (
    <section className="card card-pad"><h3 className="h-display text-[17px]">{title}</h3><p className="label mt-1">{sub}</p>
      <div className="mt-3 h-[250px]"><ResponsiveContainer>{children}</ResponsiveContainer></div></section>
  );
}
