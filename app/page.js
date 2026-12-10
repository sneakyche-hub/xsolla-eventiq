import EventCommand from "@/components/EventCommand";
import { events, rollups } from "@/lib/data";

export default function Page() {
  const list = events.map((e) => ({
    event_id: e.event_id, event_name: e.event_name, short_name: e.short_name, region: e.region, format: e.format, focus: e.focus, event_type: e.event_type,
    city: e.city, country: e.country, date: e.date, status: e.status, cost: e.cost_estimate_usd, spent: e.spent_usd, leads: e.leads ?? e.forecast_leads, isForecastLeads: e.status !== "completed",
    pipeline: e.pipeline_value_usd ?? e.forecast_pipeline_usd, roi: e.roi_multiple, conv: e.conversion_rate ?? e.forecast_conversion_rate, won: e.closed_won_count ?? null,
    activations: e.activations.map((a) => ({ name: a.name, type: a.type, cost: a.cost_usd, color: a.color })), overhead: e.overhead_usd,
  }));
  return <EventCommand events={list} portfolio={rollups.portfolio} />;
}
