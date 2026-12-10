/* eslint-disable */
// Referential-integrity check on /data, run automatically before `next build`.
const fs = require("fs");
const path = require("path");
const D = path.join(__dirname, "..", "data");
const load = (f) => JSON.parse(fs.readFileSync(path.join(D, f), "utf8"));
const errs = [];
const need = (c, m) => { if (!c) errs.push(m); };

const events = load("events.json");
const ids = new Set(events.map((e) => e.event_id));
need(ids.size === events.length, "duplicate event_id in events.json");
const crmIds = new Set(load("crm_contacts.json").map((c) => c.contact_id));

for (const f of ["event_activity.json", "pipeline_tracking.json", "content_programming.json", "strategy_signals.json", "event_attendees.json"]) {
  load(f).forEach((r) => need(ids.has(r.event_id), `${f}: unknown event_id ${r.event_id}`));
}
load("event_crm_matches.json").forEach((m) => {
  need(ids.has(m.event_id), `matches: unknown event ${m.event_id}`);
  m.matches.forEach((r) => need(!r.crm_contact_id || crmIds.has(r.crm_contact_id), `matches: unknown contact ${r.crm_contact_id}`));
});
const sig = load("strategy_signals.json");
need(sig.length === events.length, `strategy_signals has ${sig.length} records, expected ${events.length}`);
need(load("scenario_projections.json").length === 9, "scenario_projections must have 9 records");
need(load("content_performance.json").length === 24, "content_performance must have 24 records");
need(load("regional_mix_recommendations.json").length === 4, "regional_mix_recommendations must have 4 records");
events.filter((e) => e.status === "completed").forEach((e) => {
  const sum = e.activations.reduce((x, a) => x + a.cost_usd, 0) + e.overhead_usd;
  need(sum === e.cost_estimate_usd, `${e.event_id}: activation costs + overhead != cost_estimate_usd`);
  const s = sig.find((x) => x.event_id === e.event_id);
  need(s && s.roi_multiple === e.roi_multiple, `${e.event_id}: roi_multiple mismatch with strategy_signals`);
});

if (errs.length) { console.error("Data validation failed:\n - " + errs.join("\n - ")); process.exit(1); }
console.log(`Data OK: ${events.length} events, ${crmIds.size} CRM contacts.`);
