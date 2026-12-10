import events from "@/data/events.json";
import crm from "@/data/crm_contacts.json";
import attendees from "@/data/event_attendees.json";
import crmMatches from "@/data/event_crm_matches.json";
import activity from "@/data/event_activity.json";
import pipeline from "@/data/pipeline_tracking.json";
import programming from "@/data/content_programming.json";
import rollups from "@/data/analytics_rollups.json";
import signals from "@/data/strategy_signals.json";
import scenarios from "@/data/scenario_projections.json";
import contentPerf from "@/data/content_performance.json";
import regionalMix from "@/data/regional_mix_recommendations.json";
import meta from "@/data/meta.json";

export * from "@/lib/format";
import { SCENARIO_LABEL, STAGE_LABEL } from "@/lib/format";
export { events, crm, attendees, crmMatches, activity, pipeline, programming, rollups, signals, scenarios, contentPerf, regionalMix, meta };

export const eventById = (id) => events.find((e) => e.event_id === id);
export const completedEvents = events.filter((e) => e.status === "completed");
export const upcomingEvents = events.filter((e) => e.status === "upcoming");

/* ---------- derived helpers ---------- */
export const eventPipeline = (id) => pipeline.filter((p) => p.event_id === id);
export const eventActivity = (id) => activity.filter((a) => a.event_id === id);
export const eventPrograms = (id) => programming.filter((p) => p.event_id === id);
export const signalFor = (id) => signals.find((s) => s.event_id === id);
export const closedWonUsd = (id) => eventPipeline(id).filter((p) => p.outcome === "won").reduce((x, p) => x + p.deal_value_usd, 0);

export function funnelFor(id) {
  const e = eventById(id);
  const recs = eventPipeline(id);
  const count = (...st) => recs.filter((r) => st.includes(r.pipeline_stage)).length;
  const won = count("closed_won");
  const neg = won + count("negotiation");
  const prop = neg + count("proposal");
  const mtgFollow = Math.max(e.meetings_booked, prop + Math.ceil(prop * 0.3));
  return [
    { stage: "Leads", count: e.leads },
    { stage: "Meetings", count: Math.min(mtgFollow, e.leads) },
    { stage: "Proposals", count: prop },
    { stage: "Negotiations", count: neg },
    { stage: "Closed won", count: won },
  ];
}
export function valueByStage(id) {
  const recs = eventPipeline(id);
  return ["awareness", "meeting_scheduled", "proposal", "negotiation", "closed_won"].map((s) => ({
    stage: STAGE_LABEL[s], value: recs.filter((r) => r.pipeline_stage === s).reduce((x, r) => x + r.deal_value_usd, 0), key: s,
  }));
}
export const scenarioRow = (key, h) => scenarios.find((s) => s.scenario === key && s.horizon_months === h);

// monthly cumulative pipeline for a scenario across a horizon (seasonality-weighted)
const SEASON = [0.05, 0.05, 0.12, 0.09, 0.11, 0.1, 0.08, 0.08, 0.09, 0.08, 0.08, 0.07];
export function projectionSeries(horizon) {
  const rows = [];
  const cum = {};
  Object.keys(SCENARIO_LABEL).forEach((k) => {
    const yrs = [12, 24, 36].filter((h) => h <= horizon).map((h) => scenarioRow(k, h).projected_pipeline_value_usd);
    const perYear = yrs.map((v, i) => v - (i ? yrs[i - 1] : 0));
    const series = [0];
    perYear.forEach((yv) => SEASON.forEach((w) => series.push(series[series.length - 1] + yv * w)));
    cum[k] = series;
  });
  for (let m = 0; m <= horizon; m++) {
    const row = { month: m };
    Object.keys(cum).forEach((k) => { row[k] = Math.round(cum[k][m]); });
    rows.push(row);
  }
  return rows;
}
