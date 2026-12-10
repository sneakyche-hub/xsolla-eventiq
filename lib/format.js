/* ---------- formatting ---------- */
export const usd = (n, compact = true) => {
  if (n == null || Number.isNaN(n)) return "n/a";
  const a = Math.abs(n);
  if (!compact) return "$" + Math.round(n).toLocaleString("en-US");
  if (a >= 1e6) return "$" + (n / 1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/(\.\d)0$/, "$1") + "M";
  if (a >= 1e3) return "$" + (n / 1e3).toFixed(a >= 1e5 ? 0 : 1).replace(/\.0$/, "") + "K";
  return "$" + Math.round(n);
};
export const pct = (n, d = 1) => (n == null ? "n/a" : (n * 100).toFixed(d).replace(/\.0$/, "") + "%");
export const fmtDate = (iso) => new Date(iso + (iso.length === 10 ? "T12:00:00" : "")).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export const REGION_LABEL = { US: "US", Canada: "Canada", LATAM_Brazil: "LATAM Brazil", LATAM_Mexico_CALA: "Mexico / CALA" };
export const REGION_COLOR = { US: "#38BDF8", Canada: "#2DD4BF", LATAM_Brazil: "#F59E0B", LATAM_Mexico_CALA: "#FB923C" };
export const FORMAT_LABEL = { large_conference: "Large conference", intimate_roundtable: "Intimate roundtable", consumer: "Consumer", hybrid: "Hybrid" };
export const FORMAT_COLOR = { large_conference: "#00D4FF", intimate_roundtable: "#10B981", consumer: "#EF4444", hybrid: "#F59E0B" };
export const FOCUS_LABEL = { mobile: "Mobile", pc_console: "PC / Console", indie: "Indie", aaa: "AAA", general: "General", infrastructure: "Infrastructure" };
export const SCENARIO_LABEL = { growth_mode: "Growth Mode", optimize_focus: "Optimize & Focus", consolidate: "Consolidate" };
export const SCENARIO_COLOR = { growth_mode: "#10B981", optimize_focus: "#00D4FF", consolidate: "#F59E0B" };
export const REC_LABEL = { invest_more: "Invest more", hold: "Hold", pull_back: "Pull back" };
export const REC_COLOR = { invest_more: "#10B981", hold: "#64748B", pull_back: "#EF4444" };
export const STAGE_LABEL = { awareness: "Awareness", meeting_scheduled: "Meeting scheduled", proposal: "Proposal", negotiation: "Negotiation", closed_won: "Closed won", closed_lost: "Closed lost" };

/* ---------- glossary (answers the "what does Leads / Engagement mean" feedback) ---------- */
export const GLOSSARY = {
  leads: "Leads = net-new contacts Xsolla captured at the event itself (an email captured, a badge scan, or an appointment booked). It does not include people who were already in the CRM.",
  meetings: "Meetings booked at the event, counted per activation. Follow-up meetings that happen after the event show up in the pipeline funnel.",
  engagement: "Engagement score (1-10) blends session fill rate (40%), follow-up meetings per session (40%) and Q&A / poll participation (20%). It measures whether content turned into conversations.",
  speaker: "Speaker rating (1-5) is the average attendee rating for Xsolla-hosted sessions. It is tied to ROI through post-session meetings: a high rating that does not produce meetings is a mindshare signal, not a pipeline signal.",
  roi: "ROI multiple = pipeline value generated divided by total event cost (activations + overhead). Pipeline is influenced pipeline, not recognized revenue.",
  costPerSale: "Cost per sale = total event cost divided by closed-won deals sourced from the event.",
};

