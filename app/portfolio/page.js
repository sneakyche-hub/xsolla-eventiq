import PortfolioAnalytics from "@/components/PortfolioAnalytics";
import { completedEvents, rollups } from "@/lib/data";

export const metadata = { title: "Portfolio Analytics · Xsolla EventIQ" };

export default function Page() {
  const evs = completedEvents.map((e) => ({
    event_id: e.event_id, name: e.event_name, short: e.short_name, region: e.region, format: e.format, cost: e.cost_estimate_usd, leads: e.leads, won: e.closed_won_count,
    pipeline: e.pipeline_value_usd, conv: e.conversion_rate, roi: e.roi_multiple, cps: e.cost_per_closed_won_usd, prior: e.prior_year,
    acts: e.activations.map((a) => ({ type: a.type, cost: a.cost_usd, meetings: a.meetings_booked, leads: a.leads_captured })),
  }));
  const { by_region, by_focus, by_format, onsite_vs_offsite, rep_leaderboard, monthly_cadence, portfolio } = rollups;
  return <PortfolioAnalytics events={evs} byRegion={by_region} byFocus={by_focus} byFormat={by_format} onOff={onsite_vs_offsite} reps={rep_leaderboard} cadence={monthly_cadence} totals={portfolio.completed} />;
}
