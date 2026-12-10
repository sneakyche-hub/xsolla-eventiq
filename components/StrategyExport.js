"use client";
import { useState } from "react";
import { Check, Copy, Printer } from "lucide-react";
import { REC_LABEL, REGION_LABEL, SCENARIO_LABEL, fmtDate, pct, usd } from "@/lib/format";
import { SC_KEYS } from "@/lib/strategy";

const REC_INK = { invest_more: "#047857", hold: "#475569", pull_back: "#B91C1C" };

export default function StrategyExport({ signals, scenarios, regionalMix, summary, baseline, asOf }) {
  const [copied, setCopied] = useState(false);
  const primary = summary.primary_scenario;
  const rows = [...signals].filter((s) => s.roi_multiple).sort((a, b) => b.roi_multiple - a.roi_multiple);
  const p36 = SC_KEYS.map((k) => scenarios.find((s) => s.scenario === k && s.horizon_months === 36));
  const text = `XSOLLA EVENTIQ · STRATEGY SNAPSHOT (data as of ${fmtDate(asOf)})\n\nEXECUTIVE SUMMARY\n${summary.executive_summary}\n\nTOP 3 PRIORITIES\n${summary.top_3_priorities.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\n36-MONTH PIPELINE (${SCENARIO_LABEL[primary]} primary)\n${p36.map((s) => `- ${SCENARIO_LABEL[s.scenario]}: ${usd(s.projected_pipeline_value_usd)} pipeline on ${usd(s.estimated_total_event_spend_usd)} spend (${s.projected_roi_multiple}x)`).join("\n")}`;
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { window.prompt("Copy the summary:", text); } };

  return (
    <div>
      <div className="no-print mb-4 flex flex-wrap gap-3">
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-accent/60 bg-accent/10 px-4 py-2 font-mono text-[11.5px] uppercase tracking-wider text-accent hover:bg-accent/20"><Printer size={14} />Print / Save as PDF</button>
        <button onClick={copy} className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 font-mono text-[11.5px] uppercase tracking-wider text-ink-300 hover:text-ink-100">{copied ? <><Check size={14} className="text-good" />Copied</> : <><Copy size={14} />Copy summary to clipboard</>}</button>
      </div>
      <article className="export-sheet mx-auto max-w-[900px] rounded-xl p-10 text-[13px] leading-relaxed shadow-2xl">
        <header className="flex items-end justify-between border-b-2 border-slate-900 pb-3">
          <div className="h-display text-[24px] text-slate-900">Xsolla <span className="text-sky-600">EventIQ</span></div>
          <div className="font-mono text-[11px] text-slate-500">Strategy snapshot · {fmtDate(asOf)}</div>
        </header>

        <H>1. Executive summary</H>
        <p className="text-slate-800">{summary.executive_summary}</p>

        <H>2. Top 3 strategic priorities · next 12 months</H>
        <ol className="list-decimal space-y-1.5 pl-5 text-slate-800">{summary.top_3_priorities.map((p) => <li key={p}>{p}</li>)}</ol>

        <H>3. Event investment recommendations</H>
        <table className="w-full border-collapse text-[11.5px]"><thead><tr className="border-b border-slate-300 text-left font-mono text-[10px] uppercase tracking-wider text-slate-500"><th className="py-1.5 pr-2">Event</th><th className="pr-2">ROI</th><th className="pr-2">Recommendation</th><th>Rationale</th></tr></thead>
          <tbody>{rows.map((s) => <tr key={s.event_id} className="border-b border-slate-200 align-top"><td className="py-1.5 pr-2 font-medium text-slate-900">{s.event_name}{s.is_forecast && <span className="text-slate-400"> (fcst)</span>}</td><td className="pr-2 font-mono">{s.roi_multiple}x</td><td className="whitespace-nowrap pr-2 font-semibold" style={{ color: REC_INK[s.recommendation] }}>{REC_LABEL[s.recommendation]}</td><td className="py-1.5 text-slate-600">{s.recommendation_rationale.split(". ")[0].replace(/\.$/, "")}.</td></tr>)}</tbody></table>

        <H>4. Regional mix · current vs. recommended ({SCENARIO_LABEL[primary]}, 24 months)</H>
        <table className="w-full border-collapse text-[11.5px]"><thead><tr className="border-b border-slate-300 text-left font-mono text-[10px] uppercase tracking-wider text-slate-500"><th className="py-1.5">Region</th><th>Current</th><th>Recommended</th><th>Change</th></tr></thead>
          <tbody>{regionalMix.map((r) => { const x = r[`${primary}_24mo`]; return <tr key={r.region} className="border-b border-slate-200"><td className="py-1.5 font-medium text-slate-900">{REGION_LABEL[r.region]}</td><td className="font-mono">{r.current_event_count} events · {pct(r.current_pct_of_portfolio, 0)}</td><td className="font-mono">{x.event_count} events · {pct(x.pct_of_portfolio, 0)}</td><td className="text-slate-600">{x.net_change_summary}</td></tr>; })}</tbody></table>

        <H>5. 36-month pipeline projection</H>
        <table className="w-full border-collapse text-[11.5px]"><thead><tr className="border-b border-slate-300 text-left font-mono text-[10px] uppercase tracking-wider text-slate-500"><th className="py-1.5">Scenario</th><th>Pipeline</th><th>Closed won</th><th>Spend</th><th>ROI</th></tr></thead>
          <tbody>{p36.map((s) => <tr key={s.scenario} className={`border-b border-slate-200 ${s.scenario === primary ? "bg-sky-50 font-semibold" : ""}`}><td className="py-1.5 text-slate-900">{SCENARIO_LABEL[s.scenario]}{s.scenario === primary && " (primary)"}</td><td className="font-mono">{usd(s.projected_pipeline_value_usd)}</td><td className="font-mono">{usd(s.projected_closed_won_usd)}</td><td className="font-mono">{usd(s.estimated_total_event_spend_usd)}</td><td className="font-mono">{s.projected_roi_multiple}x</td></tr>)}</tbody></table>
        <p className="mt-2 text-[10.5px] text-slate-500">Baseline: 2025 actual {usd(baseline.pipeline)} pipeline on {usd(baseline.cost)} spend ({baseline.roi}x). Pipeline is influenced pipeline, not recognized revenue.</p>

        <footer className="mt-8 border-t border-slate-300 pt-3 font-mono text-[10px] text-slate-500">Generated by Xsolla EventIQ · Data as of {fmtDate(asOf)} · All projections based on historical event performance data · Sample data, replace with CRM actuals before decisions</footer>
      </article>
    </div>
  );
}

const H = ({ children }) => <h2 className="mb-2 mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700">{children}</h2>;
