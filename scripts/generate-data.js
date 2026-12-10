/* eslint-disable */
// Build-time data generator for Xsolla EventIQ.
// "AI at build time, not runtime": every number, rationale and recommendation in /data is produced
// here (deterministically, seeded) and committed as JSON. The app makes zero runtime AI calls.
// Re-run with:  npm run generate
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "data");
fs.mkdirSync(OUT, { recursive: true });

const AS_OF = "2026-04-12";
let seed = 20260412;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const ri = (a, b) => Math.floor(a + rnd() * (b - a + 1));
const r1 = (n) => Math.round(n * 10) / 10;
const r2 = (n) => Math.round(n * 100) / 100;
const addDays = (iso, d) => new Date(new Date(iso).getTime() + d * 864e5).toISOString().slice(0, 10);
const write = (f, d) => fs.writeFileSync(path.join(OUT, f), JSON.stringify(d, null, 2) + "\n");

const REGIONS = { US: "US", Canada: "Canada", LATAM_Brazil: "LATAM Brazil", LATAM_Mexico_CALA: "Mexico / CALA" };

/* ------------------------------------------------------------------ EVENTS */
// act: [type, name, cost, meetings, leads, programming]
const E = (o) => o;
const EVENT_SPECS = [
  E({ id: "dice_2025", name: "DICE Summit 2025", short: "DICE", city: "Las Vegas", country: "US", sub: "US-West", region: "US", format: "intimate_roundtable", focus: "pc_console", type: "industry_B2B", date: "2025-02-10", size: "mid", status: "completed", overhead: 0, budget: 92000, won: 4, pipeline: 3360000, eng: 9.1, spk: 4.8, growth: "stable", rec: "invest_more", conf: 0.91, invited: 48, attended: 41, prior: { cost: 84000, leads: 28, won: 3, pipeline: 1900000, meetings: 9 },
    acts: [["onsite", "Executive Sponsorship", 58000, 7, 14, "Fireside chat + private meeting suite"], ["offsite", "CEO Dinner", 32000, 5, 18, "Curated 14-seat executive dinner"]] }),
  E({ id: "gdc_2025", name: "Game Developers Conference 2025", short: "GDC", city: "San Francisco", country: "US", sub: "US-West", region: "US", format: "large_conference", focus: "general", type: "industry_B2B", date: "2025-03-16", size: "large", status: "completed", overhead: 11000, budget: 380000, won: 9, pipeline: 4233000, eng: 8.7, spk: 4.4, growth: "stable", rec: "hold", conf: 0.85, invited: 120, attended: 96, prior: { cost: 331000, leads: 80, won: 7, pipeline: 3600000, meetings: 26 },
    acts: [["onsite", "Moscone Booth", 214000, 14, 48, "Booth demos + 2 stage talks"], ["offsite", "Xsolla Clubhouse", 138000, 19, 38, "3-day clubhouse with partner programming"]] }),
  E({ id: "mau_2025", name: "MAU Vegas 2025", short: "MAU Vegas", city: "Las Vegas", country: "US", sub: "US-West", region: "US", format: "large_conference", focus: "mobile", type: "industry_B2B", date: "2025-04-14", size: "large", status: "completed", overhead: 0, budget: 165000, won: 3, pipeline: 3939000, eng: 8.86, spk: 4.64, growth: "growing", rec: "invest_more", conf: 0.89, invited: 60, attended: 57, newContacts: 18, prior: { cost: 134000, leads: 41, won: 2, pipeline: 380000, meetings: 17 },
    acts: [["onsite", "Show Floor Booth", 92000, 12, 29, "Booth demos plus mobile UA content", [20, 12, 7, 4]], ["offsite", "Top Golf Client Night", 48000, 5, 15, "Client entertainment evening", [8, 5, 3, 1]], ["offsite", "UA Executive Breakfast", 18400, 5, 13, "Executive breakfast for UA leaders", [7, 5, 2, 3]]] }),
  E({ id: "pax_east_2025", name: "PAX East 2025", short: "PAX East", city: "Boston", country: "US", sub: "US-East", region: "US", format: "consumer", focus: "pc_console", type: "consumer", date: "2025-05-07", size: "large", status: "completed", overhead: 22000, budget: 150000, won: 5, pipeline: 787000, eng: 6.2, spk: 3.6, growth: "declining", rec: "pull_back", conf: 0.8, invited: 30, attended: 17, prior: { cost: 135000, leads: 38, won: 3, pipeline: 540000, meetings: 3 },
    acts: [["onsite", "Consumer Showfloor Booth", 118000, 3, 42, "Consumer-facing booth, B2B signal is thin"]] }),
  E({ id: "pgc_toronto_2025", name: "Pocket Gamer Connects Toronto 2025", short: "PGC Toronto", city: "Toronto", country: "Canada", sub: "Canada", region: "Canada", format: "hybrid", focus: "mobile", type: "industry_B2B", date: "2025-05-19", size: "mid", status: "completed", overhead: 2000, budget: 50000, won: 5, pipeline: 555000, eng: 8.4, spk: 4.6, growth: "growing", rec: "invest_more", conf: 0.83, invited: 26, attended: 21, prior: { cost: 40000, leads: 21, won: 2, pipeline: 380000, meetings: 8 },
    acts: [["onsite", "Speaking Slot + Table", 20000, 6, 18, "Monetization talk + meeting table"], ["offsite", "Publisher Roundtable", 24000, 9, 11, "Publisher roundtable, Ubisoft/EA/Gameloft ecosystem"]] }),
  E({ id: "gamescom_latam_2025", name: "Gamescom LATAM 2025", short: "Gamescom LATAM '25", city: "Sao Paulo", country: "Brazil", sub: "LATAM-Brazil", region: "LATAM_Brazil", format: "large_conference", focus: "mobile", type: "industry_B2B", date: "2025-04-30", size: "large", status: "completed", overhead: 9000, won: 12, pipeline: 2900000, eng: 8.8, spk: 4.5, growth: "growing", rec: "invest_more", conf: 0.84, invited: 40, attended: 29, prior: { cost: 102000, leads: 55, won: 7, pipeline: 1600000 },
    acts: [["onsite", "Booth + Monetization Workshop", 74000, 8, 52, "Booth plus mobile monetization workshop"], ["offsite", "Brazil Mobile Roundtable", 32000, 11, 24, "Closed-door roundtable with 12 studios"]] }),
  E({ id: "gamesbeat_2025", name: "GamesBeat Summit 2025", short: "GamesBeat", city: "Los Angeles", country: "US", sub: "US-West", region: "US", format: "hybrid", focus: "general", type: "hybrid", date: "2025-05-21", size: "mid", status: "completed", overhead: 5000, won: 5, pipeline: 1500000, eng: 7.6, spk: 4.1, growth: "stable", rec: "hold", conf: 0.72, invited: 36, attended: 27, prior: null,
    acts: [["onsite", "Sponsored Panel + Lounge", 54000, 8, 31, "AI-in-game-dev panel and sponsor lounge"], ["offsite", "Founders Dinner", 26000, 6, 14, "Studio founders dinner"]] }),
  E({ id: "big_festival_2025", name: "BIG Festival 2025", short: "BIG '25", city: "Sao Paulo", country: "Brazil", sub: "LATAM-Brazil", region: "LATAM_Brazil", format: "hybrid", focus: "indie", type: "hybrid", date: "2025-07-16", size: "mid", status: "completed", overhead: 4000, won: 6, pipeline: 1100000, eng: 8.1, spk: 4.3, growth: "growing", rec: "hold", conf: 0.74, invited: 22, attended: 16, prior: null,
    acts: [["onsite", "Indie Pavilion Presence", 22000, 4, 28, "Pavilion table + indie funding talk"], ["offsite", "Indie Publisher Brunch", 17000, 6, 16, "Publisher-founder brunch"]] }),
  E({ id: "pax_west_2025", name: "PAX West 2025", short: "PAX West", city: "Seattle", country: "US", sub: "US-West", region: "US", format: "consumer", focus: "general", type: "consumer", date: "2025-08-29", size: "large", status: "completed", overhead: 22000, won: 4, pipeline: 480000, eng: 5.9, spk: 3.4, growth: "declining", rec: "pull_back", conf: 0.82, invited: 24, attended: 12, prior: null,
    acts: [["onsite", "Consumer Showfloor Booth", 118000, 2, 61, "Consumer-facing booth, B2B signal is thin"]] }),
  E({ id: "mexico_gs_2025", name: "Mexico Game Show 2025", short: "Mexico GS", city: "Mexico City", country: "Mexico", sub: "LATAM-Mexico", region: "LATAM_Mexico_CALA", format: "consumer", focus: "general", type: "consumer", date: "2025-10-17", size: "mid", status: "completed", overhead: 8000, won: 2, pipeline: 280000, eng: 5.4, spk: 3.3, growth: "growing", rec: "pull_back", conf: 0.7, invited: 14, attended: 7, prior: null,
    acts: [["onsite", "Consumer Showfloor Booth", 52000, 3, 40, "Consumer-facing booth"]] }),
  E({ id: "argentina_gs_2025", name: "Argentina Game Show 2025", short: "Argentina GS", city: "Buenos Aires", country: "Argentina", sub: "LATAM-Argentina", region: "LATAM_Mexico_CALA", format: "consumer", focus: "general", type: "consumer", date: "2025-10-04", size: "mid", status: "completed", overhead: 5000, won: 1, pipeline: 170000, eng: 5.1, spk: 3.2, growth: "stable", rec: "pull_back", conf: 0.76, invited: 12, attended: 5, prior: null,
    acts: [["onsite", "Consumer Showfloor Booth", 38000, 2, 33, "Consumer-facing booth"]] }),
  E({ id: "migs_2025", name: "Montreal International Game Summit 2025", short: "MIGS", city: "Montreal", country: "Canada", sub: "Canada", region: "Canada", format: "large_conference", focus: "pc_console", type: "industry_B2B", date: "2025-11-18", size: "mid", status: "completed", overhead: 5000, won: 2, pipeline: 620000, eng: 7.2, spk: 3.9, growth: "stable", rec: "hold", conf: 0.71, invited: 20, attended: 13, prior: null,
    acts: [["onsite", "Booth", 41000, 4, 22, "Booth + hallway meetings"], ["offsite", "Studio Mixer", 18000, 3, 11, "Local studio mixer"]] }),
  // ---- upcoming (2026). acts carry planned cost; spent = spend to date
  E({ id: "gamescom_latam_2026", name: "Gamescom LATAM 2026", short: "Gamescom LATAM '26", city: "Sao Paulo", country: "Brazil", sub: "LATAM-Brazil", region: "LATAM_Brazil", format: "large_conference", focus: "mobile", type: "industry_B2B", date: "2026-06-24", size: "large", status: "upcoming", overhead: 9000, spent: 42000, rec: "invest_more", conf: 0.88, growth: "growing", forecastFactor: 1.18, forecastCostFactor: 1.22, prior: "gamescom_latam_2025",
    acts: [["onsite", "Booth + Monetization Workshop", 78000, 0, 0, "Booth plus 'Hybrid Monetization Playbooks' workshop"], ["offsite", "Brazil Mobile Roundtable", 36000, 0, 0, "Closed-door roundtable, 12 studios, mobile monetization"], ["offsite", "Payments Infrastructure Breakfast", 18000, 0, 0, "Pix-to-global-commerce breakfast briefing"]] }),
  E({ id: "big_festival_2026", name: "BIG Festival 2026", short: "BIG '26", city: "Rio de Janeiro", country: "Brazil", sub: "LATAM-Brazil", region: "LATAM_Brazil", format: "hybrid", focus: "indie", type: "hybrid", date: "2026-06-23", size: "mid", status: "upcoming", overhead: 4000, spent: 8000, rec: "hold", conf: 0.76, growth: "growing", forecastFactor: 1.15, forecastCostFactor: 1.07, prior: "big_festival_2025",
    acts: [["onsite", "Indie Pavilion Presence", 24000, 0, 0, "Pavilion + 'Publisher Deal Math' workshop"], ["offsite", "Indie Publisher Brunch", 18000, 0, 0, "Publisher-founder brunch"]] }),
  E({ id: "wig_panel_2026", name: "Women in Games x Xsolla Industry Panel 2026", short: "WIG Panel", city: "Los Angeles", country: "US", sub: "US-West", region: "US", format: "hybrid", focus: "general", type: "hybrid", date: "2026-06-17", size: "small", status: "upcoming", overhead: 2000, spent: 3000, rec: "hold", conf: 0.5, growth: "stable", forecastFactor: 0, forecastCostFactor: 1, prior: null, newFormat: true,
    acts: [["onsite", "Association Panel Hosting", 12000, 0, 0, "Co-hosted panel with Women in Games, no sales pitch, mindshare play"]] }),
  E({ id: "pax_west_2026", name: "PAX West 2026", short: "PAX West '26", city: "Seattle", country: "US", sub: "US-West", region: "US", format: "consumer", focus: "general", type: "consumer", date: "2026-09-03", size: "large", status: "upcoming", overhead: 22000, spent: 15000, rec: "pull_back", conf: 0.84, growth: "declining", forecastFactor: 0.9, forecastCostFactor: 1.04, prior: "pax_west_2025",
    acts: [["onsite", "Consumer Showfloor Booth", 120000, 0, 0, "Consumer-facing booth (flagged for cut)"]] }),
  E({ id: "casual_connect_2026", name: "Casual Connect Americas 2026", short: "Casual Connect", city: "Austin", country: "US", sub: "US-South", region: "US", format: "large_conference", focus: "mobile", type: "industry_B2B", date: "2026-09-14", size: "mid", status: "upcoming", overhead: 6000, spent: 12000, rec: "hold", conf: 0.5, growth: "stable", forecastFactor: 0, forecastCostFactor: 1, prior: null,
    acts: [["onsite", "Booth + Monetization Talk", 70000, 0, 0, "Booth plus casual-game monetization talk"], ["offsite", "Casual Games Mixer", 24000, 0, 0, "Evening mixer for casual and hybrid-casual studios"]] }),
  E({ id: "devgamm_2026", name: "DevGAMM Monterrey 2026", short: "DevGAMM", city: "Monterrey", country: "Mexico", sub: "LATAM-Mexico", region: "LATAM_Mexico_CALA", format: "intimate_roundtable", focus: "mobile", type: "industry_B2B", date: "2026-10-06", size: "small", status: "upcoming", overhead: 8000, spent: 6000, rec: "invest_more", conf: 0.62, growth: "growing", forecastFactor: 0, forecastCostFactor: 1, prior: null,
    acts: [["offsite", "Mobile Studio Roundtable", 40000, 0, 0, "Mobile-focused roundtable, lowest-cost Mexico market entry"]] }),
  E({ id: "nordic_toronto_2026", name: "Nordic Game x Toronto 2026", short: "Nordic Game x Toronto", city: "Toronto", country: "Canada", sub: "Canada", region: "Canada", format: "hybrid", focus: "general", type: "hybrid", date: "2026-11-09", size: "mid", status: "upcoming", noData: true, overhead: 5000, spent: 0, rec: "hold", conf: 0.45, growth: "stable", forecastFactor: 0, forecastCostFactor: 1, prior: null,
    acts: [["onsite", "Booth", 40000, 0, 0, "Booth and meeting table (planning stage)"], ["offsite", "Studio Dinner", 25000, 0, 0, "Small studio dinner (planning stage)"]] }),
  E({ id: "argentina_gs_2026", name: "Argentina Game Show 2026", short: "Argentina GS '26", city: "Buenos Aires", country: "Argentina", sub: "LATAM-Argentina", region: "LATAM_Mexico_CALA", format: "consumer", focus: "general", type: "consumer", date: "2026-11-19", size: "mid", status: "upcoming", noData: true, overhead: 4000, spent: 0, rec: "pull_back", conf: 0.76, growth: "stable", forecastFactor: 0.9, forecastCostFactor: 0.6, prior: "argentina_gs_2025",
    acts: [["onsite", "Minimal Presence", 20000, 0, 0, "Scaled-down presence (reduced from 2025 booth)"]] }),
];

const ACT_COLORS = ["#00D4FF", "#F59E0B", "#A78BFA", "#34D399", "#F472B6"];
const events = EVENT_SPECS.map((s) => {
  const completed = s.status === "completed";
  const activations = s.acts.map((a, i) => ({
    activation_id: `${s.id}_a${i + 1}`, type: a[0], name: a[1], cost_usd: a[2],
    meetings_booked: a[3], leads_captured: a[4], programming: a[5], color: ACT_COLORS[i % ACT_COLORS.length],
    cost_per_meeting_usd: completed && a[3] ? Math.round(a[2] / a[3]) : null,
  }));
  const actCost = activations.reduce((x, a) => x + a.cost_usd, 0);
  const cost = actCost + s.overhead;
  const o = {
    event_id: s.id, event_name: s.name, short_name: s.short, event_type: s.type, format: s.format, focus: s.focus,
    region: s.region, sub_region: s.sub, country: s.country, city: s.city, date: s.date, size_tier: s.size,
    status: s.status, xsolla_attended: completed, programming_owner: "Regional Marketing Manager, Americas",
    activations, overhead_usd: s.overhead, cost_estimate_usd: cost,
  };
  if (completed) {
    const leads = activations.reduce((x, a) => x + a.leads_captured, 0);
    const meetings = activations.reduce((x, a) => x + a.meetings_booked, 0);
    Object.assign(o, {
      spent_usd: cost, leads, meetings_booked: meetings, closed_won_count: s.won,
      conversion_rate: r2(s.won / leads), pipeline_value_usd: s.pipeline,
      roi_multiple: r1(s.pipeline / cost), cost_per_lead_usd: Math.round(cost / leads),
      cost_per_closed_won_usd: Math.round(cost / s.won),
      crm_contacts_invited: s.invited, crm_contacts_attended: s.attended,
      avg_engagement_score: Math.round(s.eng * 100) / 10, avg_speaker_rating: s.spk, budget_usd: s.budget || cost, new_contacts_captured: s.newContacts ?? null,
      prior_year: s.prior ? { year: 2024, cost_usd: s.prior.cost, meetings_booked: s.prior.meetings ?? null, leads: s.prior.leads, closed_won_count: s.prior.won, pipeline_value_usd: s.prior.pipeline, conversion_rate: r2(s.prior.won / s.prior.leads), roi_multiple: r1(s.prior.pipeline / s.prior.cost) } : null,
    });
  } else {
    o.spent_usd = s.spent; o.budget_usd = cost; o.no_data = !!s.noData; o.forecast_remaining_usd = cost - s.spent;
    o.prior_event_id = s.prior;
  }
  return { ...o, _spec: s };
});
const byId = Object.fromEntries(events.map((e) => [e.event_id, e]));
// forecasts for upcoming
events.forEach((e) => {
  if (e.status !== "upcoming") return;
  const p = e._spec.prior && byId[e._spec.prior];
  if (p) {
    e.forecast_leads = Math.round(p.leads * e._spec.forecastFactor);
    e.forecast_pipeline_usd = Math.round((p.pipeline_value_usd * e._spec.forecastFactor) / 1000) * 1000;
    e.forecast_conversion_rate = p.conversion_rate;
  } else {
    e.forecast_leads = 18; e.forecast_pipeline_usd = 0; e.forecast_conversion_rate = null;
  }
  e.roi_multiple = e.forecast_pipeline_usd ? r1(e.forecast_pipeline_usd / e.cost_estimate_usd) : null;
});

// Smart Prep readiness (what data still needs to be supplied)
const READINESS = {
  gamescom_latam_2026: [["Attendee list from organizer", "have", "Received (40 attendees)"], ["CRM export (LATAM region)", "have", "Synced from CRM"], ["Speaker confirmations", "partial", "1 of 3 sessions confirmed"], ["Roundtable guest list (12 studios)", "partial", "7 of 12 invited"], ["Booth + hospitality contracts", "have", "Signed"]],
  big_festival_2026: [["Attendee list from organizer", "have", "Received (35 attendees)"], ["CRM export (LATAM indie)", "have", "Synced from CRM"], ["Workshop speaker", "partial", "Speaker archetype defined, no name"], ["Brunch guest list", "missing", "Needs publisher invite list"], ["Pavilion booking", "have", "Confirmed"]],
  pax_west_2026: [["Go / no-go decision", "missing", "Pending Director review. Strategy Engine recommends Pull Back"], ["Booth contract", "partial", "Deposit paid, cancellation terms to check"], ["Attendee list", "missing", "Consumer show, no B2B list"]],
  casual_connect_2026: [["Attendee list from organizer", "missing", "Needed from organizer, typically released ~3 weeks out"], ["CRM export (US-South)", "have", "Synced from CRM"], ["Speaker confirmations", "missing", "Monetization talk speaker not confirmed"], ["Mixer venue + guest list", "missing", "Venue shortlist only"]],
  devgamm_2026: [["Attendee list from organizer", "missing", "Needed from DevGAMM organizer"], ["CRM export (Mexico)", "partial", "Few existing contacts. Net-new market"], ["Roundtable guest list", "missing", "Target 10 mobile studios"], ["Venue + hospitality", "missing", "Pending date lock"]],
  nordic_toronto_2026: [["Attendee list from organizer", "missing", "Needed from organizer"], ["Event scope + activations", "missing", "Not yet planned"], ["Budget approval", "missing", "Awaiting Director sign-off"]],
  argentina_gs_2026: [["Go / reduce decision", "missing", "Strategy Engine recommends minimal presence"], ["Attendee list from organizer", "missing", "Needed from organizer"], ["Booth contract", "missing", "Not yet signed"]],
  wig_panel_2026: [["Association agreement (Women in Games)", "partial", "Draft under legal review"], ["Panelist roster", "missing", "Need 3 panelists, 1 Xsolla"], ["Attendee list", "missing", "Association registration export needed"], ["Venue + AV", "missing", "Pending date lock"], ["Success criteria (mindshare KPIs)", "missing", "Agree non-pipeline KPIs with Director of Events"]],
};
events.forEach((e) => {
  if (e.status === "upcoming") e.readiness = (READINESS[e.event_id] || []).map(([item, status, note]) => ({ item, status, note }));
});

/* --------------------------------------------------------------------- CRM */
const FIRST = ["Marco", "Lucia", "Diego", "Camila", "Rafael", "Ana", "Mateo", "Sofia", "Joao", "Valentina", "Carlos", "Isabella", "Pedro", "Mariana", "Gabriel", "Daniela", "Andres", "Fernanda", "Thiago", "Paula", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Avery", "Priya", "Kenji", "Hannah", "Ethan", "Olivia", "Noah", "Maya", "Liam", "Chloe", "Owen", "Zoe", "Dylan", "Nina", "Felix", "Amelie", "Jules", "Simon", "Elise", "Marc", "Claire", "Samir", "Leila", "Tariq", "Grace"];
const LAST = ["Silva", "Santos", "Oliveira", "Costa", "Pereira", "Rodriguez", "Hernandez", "Lopez", "Martinez", "Gonzalez", "Fernandez", "Alvarez", "Moreno", "Ramirez", "Torres", "Nakamura", "Patel", "Brooks", "Kim", "Nguyen", "Carter", "Reed", "Foster", "Bennett", "Hayes", "Murphy", "Tremblay", "Gagnon", "Roy", "Lavoie", "Bouchard", "Campbell", "Walsh", "Sullivan", "Park", "Cohen", "Ibrahim", "Duarte", "Medina", "Navarro"];
const CO_A = ["Pixel", "Nova", "Quantum", "Lumen", "Ember", "Tidal", "Vertex", "Cobalt", "Juniper", "Atlas", "Mosaic", "Fable", "Rift", "Orbit", "Sable", "Zenith", "Kinetic", "Harbor", "Parallax", "Echo"];
const CO_B = ["Forge", "Works", "Labs", "Interactive", "Games", "Studios", "Play", "Digital", "Entertainment", "Collective"];
const TITLES = {
  mobile: ["Head of User Acquisition", "Mobile Growth Lead", "Head of Monetization", "Growth Marketing Manager", "VP Business Development"],
  pc_console: ["Game Producer", "Studio Head", "CTO", "Publishing Manager", "Director of Partnerships"],
  indie: ["Indie Studio Founder", "Creative Director & Co-Founder", "Game Producer", "Studio Head"],
  aaa: ["VP Business Development", "Publishing Manager", "Director of Partnerships", "Head of Live Ops"],
  infrastructure: ["CTO", "Head of Platform", "VP Business Development", "Payments Product Lead"],
  agency: ["Growth Marketing Manager", "Head of User Acquisition", "Agency Partner", "Business Development Director"],
  publisher: ["Publishing Manager", "VP Business Development", "Head of Acquisitions", "Director of Partnerships"],
};
const REGION_MIX = [["US-West", "US", 27], ["US-East", "US", 17], ["US-South", "US", 8], ["Canada", "Canada", 22], ["LATAM-Brazil", "LATAM_Brazil", 30], ["LATAM-Mexico", "LATAM_Mexico_CALA", 20], ["LATAM-Argentina", "LATAM_Mexico_CALA", 14], ["LATAM-Other", "LATAM_Mexico_CALA", 12]];
const FOCI = ["mobile", "mobile", "mobile", "pc_console", "indie", "indie", "aaa", "infrastructure", "agency", "publisher"];
const strip = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
const used = new Set();
const CO_C = ["North", "South", "Prime", "Next", "One", "Hub"];
const mkCompany = () => { let n, tries = 0; do { n = pick(CO_A) + pick(CO_B); if (++tries > 40) n = pick(CO_C) + n; } while (used.has(n) && tries < 400); used.add(n); return n; };
const companies = {};
const mkPerson = (region) => {
  const first = pick(FIRST), last = pick(LAST);
  const sub = region;
  companies[sub] = companies[sub] || [];
  let company;
  if (companies[sub].length && rnd() < 0.35) company = pick(companies[sub]); else { company = mkCompany(); companies[sub].push(company); }
  return { first, last, company };
};
const STAGES = [null, "awareness", "meeting_scheduled", "proposal", "negotiation", "closed_won", "closed_lost"];
let cid = 1;
const crm = [];
REGION_MIX.forEach(([sub, reg, n]) => {
  for (let i = 0; i < n; i++) {
    const p = mkPerson(sub);
    const focus = pick(FOCI);
    const ctype = pick(["existing_client", "existing_client", "prospect", "prospect", "prospect", "partner", "lapsed"]);
    const stage = ctype === "existing_client" ? pick(["closed_won", "closed_won", "negotiation", "proposal"]) : ctype === "lapsed" ? pick(["closed_lost", null, "awareness"]) : ctype === "partner" ? pick([null, "meeting_scheduled", "closed_won"]) : pick(["awareness", "awareness", "meeting_scheduled", "proposal", null]);
    const email = `${strip(p.first)}.${strip(p.last)}@${strip(p.company)}.com`;
    crm.push({
      contact_id: `c${String(cid++).padStart(3, "0")}`, full_name: `${p.first} ${p.last}`, email, company: p.company,
      title: pick(TITLES[focus]), region: sub, region_group: reg, industry_focus: focus, contact_type: ctype,
      last_contact_date: addDays(AS_OF, -ri(3, 420)), pipeline_stage: stage,
      deal_value_usd: stage === "closed_won" ? ri(40, 320) * 1000 : stage && stage !== "closed_lost" ? ri(20, 250) * 1000 : 0,
      source_event: pick(["dice_2025", "gdc_2025", "mau_2025", "gamescom_latam_2025", "pgc_toronto_2025", "big_festival_2025", "migs_2025"]),
    });
  }
});
const crmById = Object.fromEntries(crm.map((c) => [c.contact_id, c]));

/* -------------------------------------------------- ATTENDEES + CRM MATCH */
const attendeeLists = [];
const matches = {};
const W_TYPE = { existing_client: 10, prospect: 7, partner: 5, lapsed: 3 };
const W_STAGE = { negotiation: 10, proposal: 8, meeting_scheduled: 6, awareness: 4, null: 1 };
const recency = (d) => { const days = (new Date(AS_OF) - new Date(d)) / 864e5; return days < 30 ? 10 : days < 90 ? 7 : days < 180 ? 4 : 1; };
const priority = (c) => (W_TYPE[c.contact_type] || 1) * 40 + (W_STAGE[c.pipeline_stage] || W_STAGE.null) * 35 + recency(c.last_contact_date) * 25;

function buildAttendees(eventId, total, matchTarget, pool, fuzzyN) {
  const chosen = [...pool].sort(() => rnd() - 0.5).slice(0, matchTarget);
  const list = [];
  let n = 1;
  chosen.forEach((c, i) => {
    const fuzzy = i < fuzzyN;
    list.push({
      attendee_id: `${eventId}_att${String(n++).padStart(3, "0")}`, event_id: eventId, full_name: fuzzy ? c.full_name.split(" ")[0] + " " + c.full_name.split(" ")[1] : c.full_name,
      email: fuzzy ? `${strip(c.full_name.split(" ")[0])}@${strip(c.company)}.io` : c.email, company: fuzzy ? c.company + " Inc." : c.company, title: c.title, region: c.region, industry_focus: c.industry_focus,
      _crm: c.contact_id, _method: fuzzy ? "name_company_fuzzy" : "email_exact",
    });
  });
  const subs = [...new Set(pool.map((c) => c.region))];
  while (list.length < total) {
    const sub = pick(subs); const p = mkPerson(sub); const focus = pick(FOCI);
    list.push({ attendee_id: `${eventId}_att${String(n++).padStart(3, "0")}`, event_id: eventId, full_name: `${p.first} ${p.last}`, email: `${strip(p.first)}.${strip(p.last)}@${strip(p.company)}.com`, company: p.company, title: pick(TITLES[focus]), region: sub, industry_focus: focus, _crm: null, _method: null });
  }
  return list.sort(() => rnd() - 0.5);
}
function matchEvent(eventId, attendees, gapRegions) {
  const rows = attendees.map((a) => {
    const c = a._crm ? crmById[a._crm] : null;
    return { attendee_id: a.attendee_id, full_name: a.full_name, email: a.email, company: a.company, title: a.title, region: a.region, crm_match: !!c, match_method: a._method, crm_contact_id: c ? c.contact_id : null, contact_type: c ? c.contact_type : null, pipeline_stage: c ? c.pipeline_stage : null, last_contact_date: c ? c.last_contact_date : null, on_invite_list: !!c && rnd() < 0.8, attended: !!c };
  });
  const inCrm = new Set(rows.filter((r) => r.crm_contact_id).map((r) => r.crm_contact_id));
  const gaps = crm.filter((c) => gapRegions.includes(c.region) && !inCrm.has(c.contact_id)).map((c) => ({
    contact_id: c.contact_id, full_name: c.full_name, company: c.company, title: c.title, region: c.region, industry_focus: c.industry_focus, contact_type: c.contact_type, pipeline_stage: c.pipeline_stage, last_contact_date: c.last_contact_date, priority_score: priority(c),
  })).sort((a, b) => b.priority_score - a.priority_score);
  return { event_id: eventId, attendee_count: rows.length, crm_overlap_count: rows.filter((r) => r.crm_match).length, net_new_count: rows.filter((r) => !r.crm_match).length, matches: rows, outreach_gaps: gaps };
}
const brPool = crm.filter((c) => ["LATAM-Brazil", "LATAM-Mexico"].includes(c.region));
const gl = buildAttendees("gamescom_latam_2026", 40, 15, brPool, 2);
const mauPool = crm.filter((c) => c.region_group === "US");
const mau = buildAttendees("mau_2025", 60, Math.min(35, mauPool.length), mauPool, 2);
const big = buildAttendees("big_festival_2026", 35, 12, crm.filter((c) => c.region === "LATAM-Brazil"), 1);
const crmMatches = [matchEvent("gamescom_latam_2026", gl, ["LATAM-Brazil", "LATAM-Mexico", "LATAM-Argentina", "LATAM-Other"]), matchEvent("big_festival_2026", big, ["LATAM-Brazil"]), matchEvent("mau_2025", mau, ["US-West", "US-East", "US-South"])];
crmMatches.forEach((m) => { m.outreach_gaps = m.outreach_gaps.slice(0, m.event_id === "big_festival_2026" ? 25 : 60); });
const stripPriv = (a) => { const { _crm, _method, ...rest } = a; return rest; };
write("event_attendees.json", [...gl, ...big, ...mau].map(stripPriv));
write("event_crm_matches.json", crmMatches);
write("crm_contacts.json", crm);

/* --------------------------------------------------------------- ACTIVITY */
const REPS = ["Marcus Hale", "Priya Nair", "Diego Fontana", "Hannah Cole", "Tomas Reyes", "Jordan Blake"];
const NOTES = { conversation: ["Discussed payment flows for web shop", "Interested in D2C storefront migration", "Asked about LATAM payment methods (Pix, OXXO)", "Evaluating alternatives to platform fees", "Wants case study on mobile web shops"], meeting_booked: ["Booked follow-up demo for next week", "Intro to CFO scheduled", "Technical deep-dive on SDK scheduled", "Pricing call booked"], demo_given: ["Live demo of Web Shop builder", "Walked through Pay Station checkout", "Showed LiveOps offer tooling"], intro_only: ["Brief intro at booth", "Badge scan, no follow-up yet", "Handed off card"] };
const CAPTURE = { conversation: ["email_captured", "badge_scan"], meeting_booked: ["appointment_booked"], demo_given: ["email_captured", "appointment_booked"], intro_only: ["badge_scan", "email_captured"] };
const activity = [];
const pipeline = [];
let aid = 1, lid = 1;
const poolFor = (e) => crm.filter((c) => c.region_group === e.region);
events.filter((e) => e.status === "completed").forEach((e) => {
  const pool = poolFor(e);
  const recs = [];
  e.activations.forEach((a) => {
    const mix = [];
    const ov = e._spec.acts[e.activations.indexOf(a)][6];
    if (ov) {
      for (let i = 0; i < ov[0]; i++) mix.push("conversation");
      for (let i = 0; i < ov[1]; i++) mix.push("meeting_booked");
      for (let i = 0; i < ov[2]; i++) mix.push("demo_given");
      for (let i = 0; i < ov[3]; i++) mix.push("intro_only");
    } else {
      const demos = Math.round(a.leads_captured * 0.15), intro = Math.round(a.leads_captured * 0.25);
      for (let i = 0; i < a.meetings_booked; i++) mix.push("meeting_booked");
      for (let i = 0; i < demos; i++) mix.push("demo_given");
      for (let i = 0; i < intro; i++) mix.push("intro_only");
      while (mix.length < a.leads_captured) mix.push("conversation");
    }
    mix.slice(0, ov ? mix.length : a.leads_captured).forEach((t) => {
      const known = rnd() < 0.38 && pool.length;
      let who;
      if (known) { const c = pick(pool); who = { contact_id: c.contact_id, contact_name: c.full_name, company: c.company, is_new_contact: false }; }
      else { const p = mkPerson(e.sub_region); who = { contact_id: null, contact_name: `${p.first} ${p.last}`, company: p.company, is_new_contact: true }; }
      const rec = { activity_id: `act${String(aid++).padStart(5, "0")}`, event_id: e.event_id, activation_id: a.activation_id, activation_type: a.type, ...who, interaction_type: t, capture_method: pick(CAPTURE[t]), xsolla_rep: pick(REPS), notes: pick(NOTES[t]), timestamp: addDays(e.date, ri(0, 2)) + `T${String(ri(9, 21)).padStart(2, "0")}:${pick(["00", "15", "30", "45"])}:00` };
      recs.push(rec); activity.push(rec);
    });
  });
  if (e._spec.newContacts != null) {
    const want = e._spec.newContacts; let n = recs.filter((r) => r.is_new_contact).length;
    recs.forEach((r) => {
      if (n < want && !r.is_new_contact) { const p = mkPerson(e.sub_region); Object.assign(r, { contact_id: null, contact_name: `${p.first} ${p.last}`, company: p.company, is_new_contact: true }); n++; }
      else if (n > want && r.is_new_contact && pool.length) { const c = pick(pool); Object.assign(r, { contact_id: c.contact_id, contact_name: c.full_name, company: c.company, is_new_contact: false }); n--; }
    });
  }
  // pipeline lifecycle records
  const W = e.closed_won_count;
  const counts = { closed_won: W, closed_lost: Math.ceil(W * 0.8), negotiation: Math.ceil(W * 0.6), proposal: Math.ceil(W * 0.9) + 1, meeting_scheduled: Math.ceil(W * 0.7), awareness: Math.ceil(W * 0.5) };
  const mult = { closed_won: 0.9, negotiation: 1.3, proposal: 1.0, meeting_scheduled: 0.7, awareness: 0.5, closed_lost: 0.8 };
  const leadsPool = recs.filter((r) => r.interaction_type !== "intro_only").sort(() => rnd() - 0.5);
  const recsOut = [];
  Object.entries(counts).forEach(([stage, n]) => { for (let i = 0; i < n; i++) { const src = leadsPool[(recsOut.length) % leadsPool.length]; recsOut.push({ lead_id: `lead${String(lid++).padStart(4, "0")}`, event_id: e.event_id, activation_id: src.activation_id, contact_id: src.contact_id, contact_name: src.contact_name, company: src.company, pipeline_stage: stage, outcome: stage === "closed_won" ? "won" : stage === "closed_lost" ? "lost" : "open", _w: (0.6 + rnd() * 0.9) * mult[stage], stage_updated_date: addDays(e.date, ri(10, 160)) }); } });
  const live = recsOut.filter((r) => r.pipeline_stage !== "closed_lost");
  const wSum = live.reduce((x, r) => x + r._w, 0);
  recsOut.forEach((r) => { const base = r.pipeline_stage === "closed_lost" ? (e.pipeline_value_usd / wSum) * r._w : (e.pipeline_value_usd / wSum) * r._w; r.deal_value_usd = Math.round(base / 1000) * 1000; delete r._w; });
  pipeline.push(...recsOut);
});
write("event_activity.json", activity);
write("pipeline_tracking.json", pipeline);

/* --------------------------------------------------------------- CONTENT */
const TOPIC_LABEL = { mobile_monetization: "Mobile Monetization", ua_growth: "UA / Growth", technical_infrastructure: "Tech Infrastructure", indie_publishing: "Indie Publishing", aaa_publishing: "AAA Publishing", general_networking: "General Networking" };
const TOPICS = Object.keys(TOPIC_LABEL);
// conversion matrix (meeting conversion rate): rows topics, cols US, Canada, Brazil, Mexico/CALA
const CONV = { mobile_monetization: [0.22, 0.24, 0.34, 0.29], ua_growth: [0.31, 0.22, 0.18, 0.14], technical_infrastructure: [0.2, 0.19, 0.25, 0.21], indie_publishing: [0.17, 0.21, 0.3, 0.19], aaa_publishing: [0.21, 0.18, 0.1, 0.08], general_networking: [0.09, 0.08, 0.13, 0.07] };
const REG_KEYS = ["US", "Canada", "LATAM_Brazil", "LATAM_Mexico_CALA"];
const PIPE_MULT = { mobile_monetization: 1.0, ua_growth: 0.85, technical_infrastructure: 1.7, indie_publishing: 0.6, aaa_publishing: 1.1, general_networking: 0.4 };
const contentPerf = [];
const recFor = (c) => (c >= 0.28 ? "expand" : c >= 0.2 ? "maintain" : c >= 0.15 ? "reposition" : "deprioritize");
const NOTE = {
  expand: (t, r, c) => `Highest-converting ${TOPIC_LABEL[t]} pairing in ${REGIONS[r]} (${Math.round(c * 100)}%). Lead programming with this and give it the prime session slot.`,
  maintain: (t, r, c) => `Solid ${Math.round(c * 100)}% conversion for ${TOPIC_LABEL[t]} in ${REGIONS[r]}. Keep as supporting programming.`,
  reposition: (t, r, c) => `${TOPIC_LABEL[t]} converts at ${Math.round(c * 100)}% in ${REGIONS[r]}. Reframe around local pain points before adding more sessions.`,
  deprioritize: (t, r, c) => `Only ${Math.round(c * 100)}% conversion for ${TOPIC_LABEL[t]} in ${REGIONS[r]}. Reallocate session time to higher-converting topics.`,
};
TOPICS.forEach((t) => REG_KEYS.forEach((r, ri_) => {
  const c = CONV[t][ri_];
  const tracked = ri_ === 0 ? 5 : ri_ === 1 ? 3 : ri_ === 2 ? 4 : 2;
  const sessions = tracked * (t === "general_networking" ? 3 : 2);
  const mtgs = r1(1.2 + c * 8);
  const recm = recFor(c);
  contentPerf.push({ topic_category: t, topic_label: TOPIC_LABEL[t], region: r, region_label: REGIONS[r], events_tracked: tracked, total_sessions_delivered: sessions, avg_post_session_meetings: mtgs, meeting_conversion_rate: c, pipeline_attributed_usd: Math.round((sessions * mtgs * 9000 * PIPE_MULT[t] * (r === "US" ? 1.3 : r === "LATAM_Brazil" ? 1.0 : 0.8)) / 1000) * 1000, recommendation: recm, repositioning_note: NOTE[recm](t, r, c) });
}));
write("content_performance.json", contentPerf);
const cp = (t, r) => contentPerf.find((x) => x.topic_category === t && x.region === r);

// programming
const SESSION_PLAN = {
  gamescom_latam_2026: [["Hybrid Monetization Playbooks for LATAM Studios", "mobile_monetization", "workshop", ["Head of Monetization at a Brazilian mobile studio", "Xsolla Web Shop product lead"]], ["Closing the LATAM Payments Gap: From Pix to Global Commerce", "technical_infrastructure", "keynote", ["Payments infrastructure CTO", "Brazil fintech partner"]], ["From Self-Fund to Publisher: The Brazilian Indie Deal Playbook", "indie_publishing", "panel", ["Indie studio founder", "Regional publishing manager"]]],
  big_festival_2026: [["Publisher Deal Math: What Brazilian Indies Need to Know in 2026", "indie_publishing", "workshop", ["Publishing manager", "Indie studio founder"]], ["Indie Monetization: Beyond Premium Pricing", "mobile_monetization", "panel", ["Head of Monetization", "Indie founder with F2P pivot"]]],
  casual_connect_2026: [["Hybrid-Casual Monetization: Ads, IAP and Web Offers", "mobile_monetization", "panel", ["Head of Monetization", "Casual studio founder"]], ["Payments and Compliance for Casual Studios Going Global", "technical_infrastructure", "workshop", ["Platform CTO", "Payments product lead"]]],
  devgamm_2026: [["Mobile Monetization for Mexico's 68M Gamers", "mobile_monetization", "roundtable", ["Head of Monetization", "Mexican mobile studio founder"]], ["Local Payments in Mexico: OXXO, SPEI and Cards", "technical_infrastructure", "roundtable", ["Payments product lead", "Studio CTO"]]],
  wig_panel_2026: [["Building Sustainable Studios: Leadership and Funding", "general_networking", "panel", ["Women in Games board member", "Studio head", "Xsolla leader"]]],
  pax_west_2026: [["Consumer Showfloor Presence (under review)", "general_networking", "panel", ["Xsolla community lead"]]],
};
const programming = [];
let pid = 1;
Object.entries(SESSION_PLAN).forEach(([eid, sess]) => {
  const e = byId[eid];
  sess.forEach(([title, topic, st, arche], i) => {
    const c = cp(topic, e.region);
    const spk = crm.filter((x) => x.region_group === e.region && x.contact_type !== "lapsed").slice(i * 2, i * 2 + 2).map((x) => ({ contact_id: x.contact_id, name: x.full_name, company: x.company, title: x.title }));
    programming.push({ program_id: `prog${String(pid++).padStart(3, "0")}`, event_id: eid, session_title: title, session_type: st, topic_category: topic, topic_tags: [TOPIC_LABEL[topic].toLowerCase()], activation_id: e.activations[0].activation_id, status: eid === "gamescom_latam_2026" && i === 0 ? "confirmed" : "suggested", rationale: `${Math.round(c.meeting_conversion_rate * 100)}% meeting conversion for ${TOPIC_LABEL[topic]} in ${REGIONS[e.region]} across ${c.events_tracked} tracked events. ${c.recommendation === "expand" ? "Top-performing pairing, so lead with it." : c.recommendation === "maintain" ? "Reliable supporting session." : "Treat as a test slot and measure follow-up meetings."}`, speaker_archetypes: arche, suggested_speakers: spk, confirmed_speakers: [], ai_generated: true, trend_sources: [], research_status: "pending_web_research", expected_conversion_rate: c.meeting_conversion_rate });
  });
});
// delivered sessions for completed events (feeds engagement + speaker rating)
const DELIVERED = {
  dice_2025: [["Executive Fireside: The Future of Game Payments", "keynote", "technical_infrastructure"], ["Invite-Only: Platform Fees and Direct-to-Consumer", "roundtable", "mobile_monetization"], ["CEO Dinner Table Talks", "roundtable", "general_networking"]],
  gdc_2025: [["Web Shops and the New Rules of Game Commerce", "panel", "mobile_monetization"], ["Payments Infrastructure for Global Launches", "workshop", "technical_infrastructure"], ["Clubhouse: Publisher Open Mic", "roundtable", "indie_publishing"], ["Clubhouse: UA Playbooks", "panel", "ua_growth"]],
  mau_2025: [["Post-IDFA User Acquisition: What Actually Works in 2025", "panel", "ua_growth", 92, 4.8], ["Hybrid Monetization: Building a Stack That Earns 146% ROAS", "keynote", "mobile_monetization", 88, 4.6], ["The Rise of Web Shops & Direct-to-Player Commerce", "panel", "mobile_monetization", 95, 4.9], ["Retention-First Game Design in a UA-Cost Environment", "workshop", "ua_growth", 82, 4.4], ["LATAM as a Soft-Launch Market: A Data Deep-Dive", "panel", "mobile_monetization", 86, 4.5]],
  gamescom_latam_2025: [["Monetization Workshop for LATAM Mobile", "workshop", "mobile_monetization"], ["Brazil Mobile Roundtable", "roundtable", "mobile_monetization"], ["Local Payments: Pix and Beyond", "panel", "technical_infrastructure"]],
  pgc_toronto_2025: [["Monetization at Scale for Canadian Studios", "panel", "mobile_monetization"], ["Publisher Roundtable", "roundtable", "indie_publishing"]],
  big_festival_2025: [["Funding Paths for Brazilian Indies", "workshop", "indie_publishing"], ["Publisher Brunch Conversations", "roundtable", "indie_publishing"]],
  gamesbeat_2025: [["AI in Game Development: Hype vs. ROI", "panel", "general_networking"], ["Founders Dinner", "roundtable", "indie_publishing"]],
  pax_east_2025: [["Community Stage Talk", "panel", "general_networking"]],
  pax_west_2025: [["Community Stage Talk", "panel", "general_networking"]],
  migs_2025: [["Studio Mixer Talks", "roundtable", "general_networking"], ["Console Commerce Panel", "panel", "aaa_publishing"]],
  mexico_gs_2025: [["Consumer Stage Talk", "panel", "general_networking"]],
  argentina_gs_2025: [["Consumer Stage Talk", "panel", "general_networking"]],
};
Object.entries(DELIVERED).forEach(([eid, sess]) => {
  const e = byId[eid];
  sess.forEach(([title, st, topic, fixedEng, fixedSpk], i) => {
    const eng = fixedEng != null ? fixedEng : Math.max(35, Math.min(98, Math.round(e.avg_engagement_score + (rnd() - 0.5) * 12)));
    const cap = st === "keynote" ? 300 : st === "panel" ? 150 : st === "workshop" ? 60 : 24;
    const att = Math.round(cap * (0.55 + (eng / 100) * 0.4));
    programming.push({ program_id: `prog${String(pid++).padStart(3, "0")}`, event_id: eid, session_title: title, session_type: st, topic_category: topic, topic_tags: [TOPIC_LABEL[topic].toLowerCase()], activation_id: e.activations[Math.min(i, e.activations.length - 1)].activation_id, status: "delivered", rationale: "Delivered session. Scores below are defined in the KPI glossary.", speaker_archetypes: [], suggested_speakers: [], confirmed_speakers: [REPS[i % REPS.length]], ai_generated: false, trend_sources: [], capacity: cap, attendance: att, engagement_score: eng, speaker_rating: fixedSpk != null ? fixedSpk : r1(Math.max(3, Math.min(5, e.avg_speaker_rating + (rnd() - 0.5) * 0.5))), post_session_meetings: Math.max(0, Math.round((eng / 10 - 4) * (st === "roundtable" ? 1.6 : st === "workshop" ? 1.2 : 0.8))) });
  });
});
write("content_programming.json", programming);

/* ---------------------------------------------------- STRATEGY: SIGNALS */
const RATIONALE = {
  dice_2025: (e) => `Highest ROI multiple in the portfolio (${e.roi_multiple}x). Invitation-only format yields executive-level meetings at $${(e.cost_estimate_usd / 1000).toFixed(0)}K total cost. Already optimal, so protect the formula and expand the CEO Dinner invite list.`,
  gdc_2025: (e) => `Largest absolute pipeline generator ($${(e.pipeline_value_usd / 1e6).toFixed(1)}M) but highest absolute cost ($${(e.cost_estimate_usd / 1000).toFixed(0)}K). The Xsolla Clubhouse offsite delivered 2.1x more meetings per dollar than the Moscone booth, so shift budget from booth to clubhouse.`,
  mau_2025: (e) => `Highest mobile-focused pipeline in the portfolio ($${(e.pipeline_value_usd / 1e6).toFixed(1)}M, ${Math.round(e.conversion_rate * 1000) / 10}% conversion). Repeat attendance from LATAM mobile studios signals growing regional relevance. Invest more.`,
  gamescom_latam_2025: (e) => `Fastest-growing region with ${e.roi_multiple}x ROI. The Brazil Mobile Roundtable booked 11 meetings off 24 leads, a far better yield than the booth. Mobile monetization content converts at 34% here.`,
  pax_east_2025: (e) => `Only ${e.roi_multiple}x ROI against ${byId.dice_2025.roi_multiple}x for DICE. Consumer attendees rarely carry B2B budget: ${e.meetings_booked} meetings from ${e.leads} leads at $${(e.cost_estimate_usd / 1000).toFixed(0)}K. The gap is explained by format, not region. Pull back.`,
  pax_west_2025: (e) => `${e.roi_multiple}x ROI, lowest conversion of any US event (${Math.round(e.conversion_rate * 1000) / 10}%). Consumer format again. Recommend cutting and redeploying budget to US roundtables.`,
  gamesbeat_2025: (e) => `Respectable ${e.roi_multiple}x ROI for a mid-size hybrid. AI-in-game-dev panel content drew attention but only 5 closed-won. Hold at current level and watch whether content converts better in year two.`,
  pgc_toronto_2025: (e) => `Highest conversion in the portfolio (${Math.round(e.conversion_rate * 1000) / 10}%) at $${(e.cost_estimate_usd / 1000).toFixed(1)}K total cost. The Publisher Roundtable generated 9 meetings from 12 leads. Every additional Canadian roundtable starts from this baseline.`,
  migs_2025: (e) => `Mid-pack ${e.roi_multiple}x ROI with a PC/console skew that is off-focus for Xsolla's mobile and D2C strength. Hold, but do not expand without a mobile track.`,
  big_festival_2025: (e) => `Strong ${e.roi_multiple}x ROI and 30% indie-publishing conversion in Brazil. Small absolute pipeline keeps this at Hold, with room to grow via a publisher-led workshop.`,
  mexico_gs_2025: (e) => `Consumer format in a market with large gamer volume but near-zero B2B pipeline for Xsolla. Pull the booth and replace with a $48K mobile-focused roundtable for market entry.`,
  argentina_gs_2025: (e) => `Lowest ROI in the portfolio (${e.roi_multiple}x). Consumer booth, one closed-won deal. Reduce to minimal presence or cut.`,
  gamescom_latam_2026: () => `Year-two forecast tracks +18% pipeline on a proven mobile-monetization formula. Add the Payments Infrastructure Breakfast, since payments is the top gap in Brazilian game dev.`,
  casual_connect_2026: () => `New to the portfolio, so there is no performance history. Casual and hybrid-casual studios overlap with the D2C web-shop pitch. Hold at a modest ~$100K and review after the first event.`,
  wig_panel_2026: () => `New association-panel format with no pipeline history. Treat as a low-cost ($14K) mindshare experiment and agree non-pipeline KPIs up front.`,
  big_festival_2026: () => `Year-two forecast of +15% pipeline. Anchor programming on Publisher Deal Math, the top-converting indie topic in LATAM Brazil.`,
  pax_west_2026: () => `Prior-year ROI of 3.4x does not justify a $142K booth. Only $15K spent so far, so cancelling now caps exposure. Strategy Engine recommends Pull Back.`,
  devgamm_2026: () => `Mexico has a very large gamer base but Xsolla has near-zero B2B pipeline there. A ~$48K mobile-focused roundtable is the cheapest market entry in the portfolio. Invest.`,
  nordic_toronto_2026: () => `Not yet planned: no attendee list, scope or budget approval. Hold until prep data exists, then decide using the Canadian roundtable results as the baseline.`,
  argentina_gs_2026: () => `Prior-year consumer booth produced one closed-won deal and the lowest ROI in the portfolio. Reduce to minimal presence and redeploy budget to roundtables.`,
};
const COMPETITIVE = {
  US: "Illustrative, pending web-research refresh: satellite events and private meeting suites are increasingly displacing booth footprints at the large US conferences.",
  Canada: "Illustrative, pending web-research refresh: Canadian mobile studios cluster around Toronto and Montreal, making small publisher-roundtables an efficient format.",
  LATAM_Brazil: "Illustrative, pending web-research refresh: Brazil is the largest LATAM games market and payments localization (Pix) is a recurring pain point for studios.",
  LATAM_Mexico_CALA: "Illustrative, pending web-research refresh: Mexico has a large player base but limited B2B pipeline for Xsolla today, so a targeted roundtable is a cheaper entry than a consumer show.",
};
const signals = events.map((e) => {
  const comp = e.status === "completed";
  const cost = e.cost_estimate_usd;
  const pipe = comp ? e.pipeline_value_usd : e.forecast_pipeline_usd;
  const delivered = programming.filter((p) => p.event_id === e.event_id && p.status === "delivered");
  const eng = comp ? e.avg_engagement_score : e._spec.prior ? byId[e._spec.prior].avg_engagement_score : null;
  const roi = pipe ? r1(pipe / cost) : null;
  e.strategy_roi_multiple = roi;
  return {
    event_id: e.event_id, event_name: e.event_name, short_name: e.short_name, region: e.region, format: e.format, focus: e.focus, status: e.status,
    is_forecast: !comp, roi_multiple: roi, conversion_rate: comp ? e.conversion_rate : e.forecast_conversion_rate, avg_content_engagement_score: eng,
    regional_growth_trajectory: e._spec.growth, cost_estimate_usd: cost, pipeline_value_generated: pipe, recommendation: e._spec.rec,
    recommendation_rationale: RATIONALE[e.event_id](e), confidence_score: e._spec.conf, competitive_context: COMPETITIVE[e.region],
    yoy_roi_change_pct: comp && e.prior_year ? Math.round(((e.roi_multiple - e.prior_year.roi_multiple) / e.prior_year.roi_multiple) * 100) : null,
    cost_per_closed_won_usd: comp ? e.cost_per_closed_won_usd : null,
  };
});
write("strategy_signals.json", signals);

/* ------------------------------------------------------ STRATEGY: SCENARIOS */
const completed = events.filter((e) => e.status === "completed");
const base = { cost: completed.reduce((x, e) => x + e.cost_estimate_usd, 0), pipe: completed.reduce((x, e) => x + e.pipeline_value_usd, 0), leads: completed.reduce((x, e) => x + e.leads, 0), won: completed.reduce((x, e) => x + e.closed_won_count, 0) };
const baseRoi = base.pipe / base.cost;
// annual counts by region per scenario/horizon (annual run-rate at that horizon)
const MIX_COUNTS = {
  optimize_focus: { 12: [6, 2, 3, 2], 24: [5, 3, 5, 3], 36: [5, 3, 6, 4] },
  growth_mode: { 12: [6, 3, 5, 4], 24: [6, 3, 6, 5], 36: [6, 4, 7, 5] },
  consolidate: { 12: [4, 2, 2, 1], 24: [4, 2, 3, 1], 36: [4, 2, 3, 2] },
};
const SC = {
  growth_mode: { label: "Growth Mode", spend12: 1.27, roi12: 1.0 * (baseRoi * 1.14), spendMul: [1, 2.1, 3.2], pipeMul: [1, 2.2, 3.5], wonRate: 0.19, leadK: 1.32, headline: "Front-load LATAM expansion: more events, more pipeline, higher execution risk.",
    assumptions: ["Increase event investment ~27% over the 12-month baseline", "Front-load LATAM: add 3 Brazil and 2 Mexico/CALA events", "Hire 1 additional field marketer to cover event load", "New-market friction trims ROI vs. Track B"] },
  optimize_focus: { label: "Optimize & Focus", spend12: 1.0, roi12: baseRoi * 1.25, spendMul: [1, 2.0, 3.0], pipeMul: [1, 2.2, 3.5], wonRate: 0.21, leadK: 1.1, headline: "Same budget, smarter allocation: concentrate on proven performers and cut the tail.",
    assumptions: ["Hold budget flat and maintain full investment in DICE, GDC, MAU and Gamescom LATAM", "Cut PAX West and reduce Argentina Game Show to minimal presence", "Add 2 LATAM intimate roundtables at ~$35K each", "Shift 20% of booth budgets to off-site activations across all events"] },
  consolidate: { label: "Consolidate", spend12: 0.87, roi12: baseRoi * 1.31, spendMul: [1, 1.95, 2.9], pipeMul: [1, 2.1, 3.4], wonRate: 0.22, leadK: 0.88, headline: "Fewer, deeper events: highest ROI multiple, lowest lead volume.",
    assumptions: ["Reduce event investment ~13% versus baseline", "Keep only the highest-conviction events (DICE, MAU, GDC clubhouse, PGC, Gamescom LATAM)", "Eliminate all consumer-format events", "Lower lead volume offset by deeper per-event engagement"] },
};
const scenarioProjections = [];
Object.entries(SC).forEach(([key, s]) => [12, 24, 36].forEach((h, hi) => {
  const spend12 = base.cost * s.spend12;
  const pipe12 = spend12 * s.roi12;
  const spend = Math.round((spend12 * s.spendMul[hi]) / 1000) * 1000;
  const pipeline = Math.round((pipe12 * s.pipeMul[hi]) / 1000) * 1000;
  const evts = [12, 24, 36].slice(0, hi + 1).reduce((x, hh) => x + MIX_COUNTS[key][hh].reduce((a, b) => a + b, 0), 0);
  const leads = Math.round(base.leads * s.leadK * s.pipeMul[hi]);
  scenarioProjections.push({ scenario: key, scenario_label: s.label, horizon_months: h, projected_events: evts, projected_leads: leads, projected_pipeline_value_usd: pipeline, projected_closed_won_usd: Math.round((pipeline * s.wonRate) / 1000) * 1000, estimated_total_event_spend_usd: spend, projected_roi_multiple: r1(pipeline / spend), key_assumptions: s.assumptions, headline: s.headline, annual_pipeline_by_year: null });
}));
write("scenario_projections.json", scenarioProjections);
const sp = (k, h) => scenarioProjections.find((x) => x.scenario === k && x.horizon_months === h);

/* ------------------------------------------------ STRATEGY: REGIONAL MIX */
const FORMATS = ["large_conference", "intimate_roundtable", "consumer", "hybrid"];
const curSplit = (reg) => { const es = completed.filter((e) => e.region === reg); const s = Object.fromEntries(FORMATS.map((f) => [f, 0])); es.forEach((e) => { s[e.format] += 1; }); FORMATS.forEach((f) => (s[f] = r2(s[f] / es.length))); return s; };
const TARGET = {
  optimize_focus: { US: { large_conference: 0.4, intimate_roundtable: 0.4, consumer: 0, hybrid: 0.2 }, Canada: { large_conference: 0, intimate_roundtable: 0.67, consumer: 0, hybrid: 0.33 }, LATAM_Brazil: { large_conference: 0.2, intimate_roundtable: 0.6, consumer: 0, hybrid: 0.2 }, LATAM_Mexico_CALA: { large_conference: 0, intimate_roundtable: 0.67, consumer: 0, hybrid: 0.33 } },
  growth_mode: { US: { large_conference: 0.45, intimate_roundtable: 0.3, consumer: 0.05, hybrid: 0.2 }, Canada: { large_conference: 0.2, intimate_roundtable: 0.5, consumer: 0, hybrid: 0.3 }, LATAM_Brazil: { large_conference: 0.3, intimate_roundtable: 0.5, consumer: 0, hybrid: 0.2 }, LATAM_Mexico_CALA: { large_conference: 0.15, intimate_roundtable: 0.55, consumer: 0.1, hybrid: 0.2 } },
  consolidate: { US: { large_conference: 0.5, intimate_roundtable: 0.35, consumer: 0, hybrid: 0.15 }, Canada: { large_conference: 0, intimate_roundtable: 0.5, consumer: 0, hybrid: 0.5 }, LATAM_Brazil: { large_conference: 0.5, intimate_roundtable: 0.5, consumer: 0, hybrid: 0 }, LATAM_Mexico_CALA: { large_conference: 0, intimate_roundtable: 1, consumer: 0, hybrid: 0 } },
};
const lerpSplit = (a, b, t) => { const o = {}; let sum = 0; FORMATS.forEach((f) => { o[f] = a[f] + (b[f] - a[f]) * t; sum += o[f]; }); FORMATS.forEach((f) => (o[f] = r2(o[f] / sum))); return o; };
const pct1 = (n) => (Math.round(n * 1000) / 10).toFixed(1).replace(/\.0$/, "") + "%";
const HEAD = {
  US: `PAX East generated $${byId.pax_east_2025.roi_multiple} of pipeline per dollar spent vs. DICE Summit at $${byId.dice_2025.roi_multiple}. The ${r1(byId.dice_2025.roi_multiple / byId.pax_east_2025.roi_multiple)}x gap is explained by event format, not region.`,
  Canada: `PGC Toronto converts at ${pct1(byId.pgc_toronto_2025.conversion_rate)}, the highest in the portfolio, at $${(byId.pgc_toronto_2025.cost_estimate_usd / 1000).toFixed(0)}K total cost. Every additional Canadian roundtable starts from this baseline.`,
  LATAM_Brazil: "Mobile monetization content converts at 34% in LATAM Brazil vs. 13% for general networking, making topic selection the single biggest lever for LATAM event ROI.",
  LATAM_Mexico_CALA: "Mexico has a very large gamer base but Xsolla has near-zero B2B pipeline there today. A ~$48K DevGAMM Monterrey roundtable is the cheapest market entry in the portfolio.",
};
const RATION = {
  US: "Roundtable and invitation-only formats prove out. Expand to two and let the GDC Clubhouse model replace the booth as primary activation. Cut consumer shows.",
  Canada: "Small, high-conversion hybrid and roundtable formats outperform. Add a Montreal publisher roundtable targeting the Ubisoft/EA/Gameloft ecosystem.",
  LATAM_Brazil: "Pipeline quality is disproportionately high relative to investment. Roundtables book ~2x the meetings per dollar of the booth. Add one more focused on payments infrastructure.",
  LATAM_Mexico_CALA: "Consumer shows produce volume without B2B pipeline. Replace with a mobile-focused DevGAMM Monterrey roundtable and keep Argentina to minimal presence.",
};
const regional = REG_KEYS.map((reg, ri_) => {
  const es = completed.filter((e) => e.region === reg);
  const cur = curSplit(reg);
  const o = { region: reg, region_label: REGIONS[reg], current_event_count: es.length, current_pct_of_portfolio: r2(es.length / completed.length), current_format_split: cur, strategic_rationale: RATION[reg], headline_insight: HEAD[reg] };
  Object.keys(MIX_COUNTS).forEach((sc) => [12, 24, 36].forEach((h) => {
    const n = MIX_COUNTS[sc][h][ri_]; const tot = MIX_COUNTS[sc][h].reduce((a, b) => a + b, 0);
    const t = h === 12 ? 0.5 : 1;
    o[`${sc}_${h}mo`] = { event_count: n, pct_of_portfolio: r2(n / tot), format_split: lerpSplit(cur, TARGET[sc][reg], t), net_change_summary: `${n - es.length >= 0 ? "+" : ""}${n - es.length} events vs. current (${es.length} to ${n})` };
  }));
  return o;
});
write("regional_mix_recommendations.json", regional);

/* ---------------------------------------------------------- ROLLUPS */
const sumBy = (arr, f) => arr.reduce((x, y) => x + f(y), 0);
const group = (arr, key) => { const m = {}; arr.forEach((e) => { (m[key(e)] = m[key(e)] || []).push(e); }); return m; };
const agg = (es) => { const cost = sumBy(es, (e) => e.cost_estimate_usd), pipe = sumBy(es, (e) => e.pipeline_value_usd), leads = sumBy(es, (e) => e.leads), won = sumBy(es, (e) => e.closed_won_count), mtg = sumBy(es, (e) => e.meetings_booked); return { events: es.length, cost_usd: cost, leads, meetings: mtg, closed_won: won, pipeline_usd: pipe, conversion_rate: r2(won / leads), roi_multiple: r1(pipe / cost), cost_per_lead_usd: Math.round(cost / leads), cost_per_closed_won_usd: Math.round(cost / won) }; };
const perEvent = completed.map((e) => ({ event_id: e.event_id, ...agg([e]) }));
const wonVal = {}; pipeline.forEach((p) => { if (p.outcome === "won") wonVal[p.event_id] = (wonVal[p.event_id] || 0) + p.deal_value_usd; });
perEvent.forEach((p) => { p.closed_won_usd = wonVal[p.event_id] || 0; });
const onoff = ["onsite", "offsite"].map((t) => { const acts = completed.flatMap((e) => e.activations.filter((a) => a.type === t)); const cost = sumBy(acts, (a) => a.cost_usd), m = sumBy(acts, (a) => a.meetings_booked), l = sumBy(acts, (a) => a.leads_captured); return { type: t, activations: acts.length, cost_usd: cost, meetings: m, leads: l, cost_per_meeting_usd: Math.round(cost / m), meetings_per_100k: r1((m / cost) * 100000), leads_per_100k: r1((l / cost) * 100000) }; });
const repBoard = REPS.map((r) => { const a = activity.filter((x) => x.xsolla_rep === r); return { rep: r, interactions: a.length, conversations: a.filter((x) => x.interaction_type === "conversation").length, meetings_booked: a.filter((x) => x.interaction_type === "meeting_booked").length, demos: a.filter((x) => x.interaction_type === "demo_given").length }; }).sort((a, b) => b.meetings_booked - a.meetings_booked);
const cadence = {}; events.forEach((e) => { const m = e.date.slice(0, 7); cadence[m] = cadence[m] || { month: m, completed: 0, upcoming: 0 }; cadence[m][e.status === "completed" ? "completed" : "upcoming"]++; });
const portfolioSummary = { as_of: AS_OF, total_events: events.length, completed_events: completed.length, upcoming_events: events.length - completed.length, completed: agg(completed), spent_completed_usd: sumBy(completed, (e) => e.spent_usd), upcoming_budget_usd: sumBy(events.filter((e) => e.status === "upcoming"), (e) => e.budget_usd), upcoming_spent_usd: sumBy(events.filter((e) => e.status === "upcoming"), (e) => e.spent_usd), upcoming_forecast_pipeline_usd: sumBy(events.filter((e) => e.status === "upcoming"), (e) => e.forecast_pipeline_usd) };
const summary = {
  executive_summary: `The 2025 Americas portfolio spent $${(base.cost / 1e6).toFixed(2)}M across ${completed.length} events and generated $${(base.pipe / 1e6).toFixed(1)}M in pipeline, a ${r1(baseRoi)}x blended ROI. Returns are concentrated: invitation-only and roundtable formats deliver multiples of what consumer shows do, and LATAM mobile monetization content converts at 34%. The primary recommendation (Optimize & Focus) holds budget flat, cuts consumer events, and reallocates toward roundtables and off-site activations. That lifts 12-month pipeline to $${(sp("optimize_focus", 12).projected_pipeline_value_usd / 1e6).toFixed(1)}M at a ${sp("optimize_focus", 12).projected_roi_multiple}x ROI.`,
  top_3_priorities: ["Cut PAX West and reduce Argentina Game Show to minimal presence; redeploy the budget to roundtables", "Add two LATAM intimate roundtables (Brazil payments, DevGAMM Monterrey mobile) at ~$35-48K each", "Shift ~20% of booth budgets to off-site activations (clubhouse, dinners, happy hours) across all events"],
  primary_scenario: "optimize_focus", generated_date: AS_OF, data_confidence: "medium", next_review_date: "2026-07-01",
  confidence_note: "Sample data generated at build time; replace with CRM-synced actuals before using for decisions.",
};
const rollups = {
  as_of: AS_OF, portfolio: portfolioSummary, per_event: perEvent,
  by_region: Object.entries(group(completed, (e) => e.region)).map(([k, es]) => ({ key: k, label: REGIONS[k], ...agg(es) })),
  by_focus: Object.entries(group(completed, (e) => e.focus)).map(([k, es]) => ({ key: k, ...agg(es) })),
  by_format: Object.entries(group(completed, (e) => e.format)).map(([k, es]) => ({ key: k, ...agg(es) })),
  by_event_type: Object.entries(group(completed, (e) => e.event_type)).map(([k, es]) => ({ key: k, ...agg(es) })),
  onsite_vs_offsite: onoff, rep_leaderboard: repBoard, monthly_cadence: Object.values(cadence).sort((a, b) => a.month.localeCompare(b.month)),
  strategy_summary: summary,
};
write("analytics_rollups.json", rollups);

/* ------------------------------------------------------------- EVENTS OUT */
write("events.json", events.map(({ _spec, ...e }) => e));
write("meta.json", { as_of: AS_OF, regions: REGIONS, reps: REPS, scenario_labels: Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.label])), topic_labels: TOPIC_LABEL, note: "All data is simulated sample data generated by scripts/generate-data.js. Web-research fields (trend_sources, competitive_context) are placeholders pending a research refresh." });
console.log(`events=${events.length} crm=${crm.length} activity=${activity.length} pipeline=${pipeline.length} programming=${programming.length}`);
console.log(`baseline: cost=$${base.cost} pipeline=$${base.pipe} roi=${r1(baseRoi)}x leads=${base.leads}`);
scenarioProjections.forEach((s) => console.log(s.scenario, s.horizon_months, "spend", s.estimated_total_event_spend_usd, "pipe", s.projected_pipeline_value_usd, "roi", s.projected_roi_multiple, "evts", s.projected_events));
console.log("gamescom overlap", crmMatches[0].crm_overlap_count, "gaps", crmMatches[0].outreach_gaps.length, "| mau overlap", crmMatches[1].crm_overlap_count);
