import Link from "next/link";
import clsx from "clsx";
import StrategyDashboard from "@/components/StrategyDashboard";
import StrategyExport from "@/components/StrategyExport";
import { PageHeader } from "@/components/ui";
import { contentPerf, events, programming, projectionSeries, regionalMix, rollups, scenarios, signals } from "@/lib/data";

export const metadata = { title: "Strategy Engine · Xsolla EventIQ" };

export default function Page({ searchParams }) {
  const exportView = searchParams?.view === "export";
  const evMap = Object.fromEntries(events.map((e) => [e.event_id, e]));
  const sigs = signals.map((s) => ({
    ...s, activations: evMap[s.event_id].activations.map((a) => ({ name: a.name, type: a.type, cost: a.cost_usd, meetings: a.meetings_booked, cpm: a.cost_per_meeting_usd, color: a.color })),
    date: evMap[s.event_id].date, leads: evMap[s.event_id].leads ?? evMap[s.event_id].forecast_leads, won: evMap[s.event_id].closed_won_count ?? null,
  }));
  const completed = rollups.portfolio.completed;
  const baseline = { pipeline: completed.pipeline_usd, cost: completed.cost_usd, roi: completed.roi_multiple, conv: completed.conversion_rate, leads: completed.leads };
  const upcomingPrograms = programming.filter((p) => p.status !== "delivered").map((p) => ({ event_id: p.event_id, session_title: p.session_title, session_type: p.session_type, topic_category: p.topic_category, rationale: p.rationale }));
  const upcoming = events.filter((e) => e.status === "upcoming").map((e) => ({ event_id: e.event_id, name: e.event_name, region: e.region, focus: e.focus }));
  const tab = (href, label, on) => <Link href={href} className={clsx("rounded-lg border px-4 py-2 font-mono text-[11.5px] uppercase tracking-wider", on ? "border-accent/60 bg-accent/10 text-accent" : "border-line text-ink-400 hover:text-ink-100")}>{label}</Link>;

  return (
    <div className="animate-fade-in">
      <div className="no-print">
        <PageHeader title="Forward Strategy Engine" sub="Investment signals · scenario modeling · strategic roadmap"
          right={<div className="flex gap-2">{tab("/strategy", "Strategy dashboard", !exportView)}{tab("/strategy?view=export", "Export", exportView)}</div>} />
      </div>
      {exportView
        ? <StrategyExport signals={sigs} scenarios={scenarios} regionalMix={regionalMix} summary={rollups.strategy_summary} baseline={baseline} asOf={rollups.as_of} />
        : <StrategyDashboard signals={sigs} scenarios={scenarios} contentPerf={contentPerf} regionalMix={regionalMix} summary={rollups.strategy_summary} baseline={baseline} series={projectionSeries(36)} upcoming={upcoming} upcomingPrograms={upcomingPrograms} />}
    </div>
  );
}
