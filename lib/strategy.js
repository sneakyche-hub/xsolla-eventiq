// Pure helpers for the Strategy Engine (safe to import from client components).
export const SC_KEYS = ["growth_mode", "optimize_focus", "consolidate"];

// Scenario-specific budget recommendation for one activation, driven by the event's signal.
export function recommendActivation(rec, scenario, act) {
  const T = {
    invest_more: {
      growth_mode: { onsite: [1.2, "Scale up: invest behind a proven performer"], offsite: [1.3, "Expand invite list and programming depth"] },
      optimize_focus: { onsite: [1.0, "Maintain current tier, already well-positioned"], offsite: [1.1, "Slight expansion with additional curated invites"] },
      consolidate: { onsite: [0.85, "Trim to essentials, keep the proven core"], offsite: [1.0, "Protect: this is the highest-yield activation"] },
    },
    hold: {
      growth_mode: { onsite: [1.0, "Maintain, test new programming"], offsite: [1.15, "Add an off-site touchpoint to lift meetings"] },
      optimize_focus: { onsite: [0.85, "Trim ~15% and shift budget to the off-site"], offsite: [1.15, "Expand: off-site books more meetings per dollar"] },
      consolidate: { onsite: [0.7, "Reduce footprint by ~30%"], offsite: [1.0, "Maintain as the primary activation"] },
    },
    pull_back: {
      growth_mode: { onsite: [0.5, "Halve presence and redeploy to LATAM roundtables"], offsite: [0.5, "Reduce to a single targeted touchpoint"] },
      optimize_focus: { onsite: [0, "Cut or reduce to minimal presence; redeploy budget to roundtables"], offsite: [0, "Cut; redeploy to higher-yield activations"] },
      consolidate: { onsite: [0, "Cut. Outside the highest-conviction set"], offsite: [0, "Cut. Outside the highest-conviction set"] },
    },
  };
  const [mult, note] = T[rec][scenario][act.type];
  return { newCost: Math.round((act.cost * mult) / 1000) * 1000, note };
}

export const scenarioHeadline = (rec, scenario) => ({
  invest_more: { growth_mode: "Scale this event: it is a top performer", optimize_focus: "Already a top performer: maintain and fine-tune the formula", consolidate: "One of the few events worth keeping at full strength" },
  hold: { growth_mode: "Hold investment, test one new activation", optimize_focus: "Hold the line: shift budget from booth to off-site", consolidate: "Candidate to trim unless it earns a stronger case" },
  pull_back: { growth_mode: "Halve exposure and redeploy to LATAM", optimize_focus: "Cut and redeploy: lowest return in the portfolio", consolidate: "Cut: outside the high-conviction set" },
}[rec][scenario]);

export function heatColor(rate) {
  // 0.05 (red) -> 0.18 (amber) -> 0.34 (green)
  const t = Math.max(0, Math.min(1, (rate - 0.05) / 0.3));
  const hue = Math.round(t * 140); // 0 red .. 140 green
  return { bg: `hsla(${hue}, 70%, 42%, 0.30)`, border: `hsla(${hue}, 70%, 50%, 0.55)`, text: `hsl(${hue}, 80%, 72%)` };
}
