"use client";
import { Fragment, useMemo, useState } from "react";
import clsx from "clsx";
import { ArrowDown, ArrowUp, CheckCircle2, ChevronDown, ChevronRight, X, XCircle } from "lucide-react";
import { Area, Bar, BarChart, CartesianGrid, ComposedChart, Legend, Line, ReferenceArea, ReferenceLine, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import { Badge, Kpi, ProgressSegments, Segmented, chartTheme } from "@/components/ui";
import { FORMAT_COLOR, FORMAT_LABEL, REC_COLOR, REC_LABEL, REGION_COLOR, REGION_LABEL, SCENARIO_COLOR, SCENARIO_LABEL, pct, usd } from "@/lib/format";
import { SC_KEYS, heatColor, recommendActivation, scenarioHeadline } from "@/lib/strategy";

const FORMATS = ["large_conference", "intimate_roundtable", "consumer", "hybrid"];
const REGIONS = ["US", "Canada", "LATAM_Brazil", "LATAM_Mexico_CALA"];
const TOPIC_LABEL = { mobile_monetization: "Mobile Monetization", ua_growth: "UA / Growth", technical_infrastructure: "Tech Infrastructure", indie_publishing: "Indie Publishing", aaa_publishing: "AAA Publishing", general_networking: "General Networking" };

export default function StrategyDashboard({ signals, scenarios, contentPerf, regionalMix, summary, baseline, series, upcoming, upcomingPrograms }) {
  const [scenario, setScenario] = useState("optimize_focus");
  const [horizon, setHorizon] = useState(12);
  const [sel, setSel] = useState(null);
  const [open, setOpen] = useState(null);
  const row = (k, h) => scenarios.find((s) => s.scenario === k && s.horizon_months === h);
  const cur = row(scenario, horizon);
  const completed = signals.filter((s) => !s.is_forecast);
  const counts = signals.reduce((a, s) => ({ ...a, [s.recommendation]: (a[s.recommendation] || 0) + 1 }), {});

  return (
    <div className="space-y-4">
      {/* scenario + horizon */}
      <section className="card card-pad">
        <div className="grid gap-3 md:grid-cols-3">
          {SC_KEYS.map((k) => { const r12 = row(k, 12); const on = scenario === k; const c = SCENARIO_COLOR[k]; return (
            <button key={k} onClick={() => setScenario(k)} className={clsx("rounded-xl border p-4 text-left transition", on ? "bg-raise" : "border-line hover:border-ink-600")} style={on ? { borderColor: c, boxShadow: `0 0 0 1px ${c}55` } : undefined}>
              <div className="flex items-center justify-between"><span className="h-display text-[16px]" style={{ color: c }}>{SCENARIO_LABEL[k]}</span>{k === summary.primary_scenario && <Badge color={c}>Primary</Badge>}</div>
              <p className="mt-1.5 min-h-[34px] text-[12.5px] leading-snug text-ink-400">{r12.headline}</p>
              <div className="mt-3 font-mono text-[11px] text-ink-500">12-mo ROI <b className="text-[15px] text-ink-100">{r12.projected_roi_multiple}x</b> · spend <b className="text-ink-300">{usd(r12.estimated_total_event_spend_usd)}</b></div>
            </button>); })}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3"><span className="label">Horizon</span><Segmented value={horizon} onChange={setHorizon} options={[12, 24, 36].map((h) => ({ value: h, label: `${h} months` }))} /></div>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-6">
          <Kpi label="Events" value={cur.projected_events} color="#38BDF8" />
          <Kpi label="Leads" value={cur.projected_leads} color="#00D4FF" hint="leads" />
          <Kpi label="Pipeline" value={cur.projected_pipeline_value_usd} format={(v) => usd(v)} color="#10B981" />
          <Kpi label="Closed won" value={cur.projected_closed_won_usd} format={(v) => usd(v)} color="#F59E0B" />
          <Kpi label="Event spend" value={cur.estimated_total_event_spend_usd} format={(v) => usd(v)} color="#CBD5E1" />
          <Kpi label="ROI multiple" value={`${cur.projected_roi_multiple}x`} color={SCENARIO_COLOR[scenario]} hint="roi" />
        </div>
        <div className="mt-3 font-mono text-[11px] text-ink-500">Cumulative over the horizon · signals: {counts.invest_more || 0} invest more · {counts.hold || 0} hold · {counts.pull_back || 0} pull back</div>
      </section>

      <Matrix completed={completed} baseline={baseline} onSelect={setSel} />
      <Ranking signals={signals} scenario={scenario} open={open} setOpen={setOpen} onSelect={setSel} />
      <Mix regionalMix={regionalMix} scenario={scenario} horizon={horizon} />
      <Heatmap contentPerf={contentPerf} />
      <ContentRecs contentPerf={contentPerf} upcoming={upcoming} programs={upcomingPrograms} />
      <Projection series={series} horizon={horizon} scenario={scenario} scenarios={scenarios} baseline={baseline} cur={cur} />
      {sel && <Drawer s={sel} onClose={() => setSel(null)} />}
    </div>
  );
}

/* ------------------------------------------------------------ portfolio matrix */
function Matrix({ completed, baseline, onSelect }) {
  const X0 = baseline.roi, Y0 = baseline.conv * 100;
  const maxP = Math.max(...completed.map((s) => s.pipeline_value_generated));
  const data = completed.map((s) => ({ ...s, x: s.roi_multiple, y: +(s.conversion_rate * 100).toFixed(1), z: s.pipeline_value_generated, r: 7 + Math.sqrt(s.pipeline_value_generated / maxP) * 22 }));
  const Shape = ({ cx, cy, payload }) => {
    if (cx == null) return null;
    const c = REGION_COLOR[payload.region], b = REC_COLOR[payload.recommendation];
    return (
      <g style={{ cursor: "pointer" }} onClick={() => onSelect(payload)} role="button" aria-label={payload.event_name}>
        {payload.recommendation === "invest_more" && <circle className="pulse-ring" cx={cx} cy={cy} r={payload.r + 4} fill="none" stroke={b} strokeWidth={1.5} />}
        <circle cx={cx} cy={cy} r={payload.r} fill={c} fillOpacity={0.35} stroke={b} strokeWidth={2} />
        <text x={cx} y={cy - payload.r - 6} textAnchor="middle" fill="#CBD5E1" fontSize={10.5} fontFamily="var(--font-plex-mono)">{payload.short_name}</text>
      </g>
    );
  };
  const quad = (x1, x2, y1, y2, fill, label, pos) => <ReferenceArea x1={x1} x2={x2} y1={y1} y2={y2} fill={fill} fillOpacity={0.07} stroke="none" label={{ value: label, position: pos, fill: "#94A3B8", fontSize: 11, fontFamily: "var(--font-plex-mono)" }} />;
  return (
    <section className="card card-pad">
      <h3 className="h-display text-[20px]">Event Portfolio Matrix</h3>
      <p className="label mt-1">ROI multiple vs. conversion rate · bubble size = pipeline · color = region · border = recommendation · click a bubble</p>
      <div className="mt-4 h-[430px]">
        <ResponsiveContainer>
          <ScatterChart margin={{ top: 24, right: 24, bottom: 24, left: 4 }}>
            <CartesianGrid stroke={chartTheme.grid} strokeOpacity={0.6} />
            {quad(X0, 42, Y0, 20, "#10B981", "DOUBLE DOWN", "insideTopRight")}{quad(0, X0, Y0, 20, "#38BDF8", "OPTIMIZE", "insideTopLeft")}
            {quad(X0, 42, 0, Y0, "#F59E0B", "EVALUATE", "insideBottomRight")}{quad(0, X0, 0, Y0, "#EF4444", "DEPRIORITIZE", "insideBottomLeft")}
            <XAxis type="number" dataKey="x" domain={[0, 42]} tick={chartTheme.tick} stroke={chartTheme.grid} tickFormatter={(v) => v + "x"} label={{ value: "ROI multiple (pipeline ÷ cost)", position: "insideBottom", offset: -12, fill: "#64748B", fontSize: 11 }} />
            <YAxis type="number" dataKey="y" domain={[0, 20]} tick={chartTheme.tick} stroke={chartTheme.grid} tickFormatter={(v) => v + "%"} width={44} label={{ value: "Conversion", angle: -90, position: "insideLeft", fill: "#64748B", fontSize: 11 }} />
            <ZAxis type="number" dataKey="z" range={[60, 600]} />
            <ReferenceLine x={X0} stroke="#475569" strokeDasharray="4 4" /><ReferenceLine y={Y0} stroke="#475569" strokeDasharray="4 4" />
            <Tooltip cursor={false} content={({ active, payload }) => { if (!active || !payload?.length) return null; const p = payload[0].payload; return (
              <div className="rounded-lg border border-line bg-raise p-3 text-[12px]"><div className="font-semibold">{p.event_name}</div><div className="mt-1 font-mono text-ink-400">ROI {p.roi_multiple}x · Conv {pct(p.conversion_rate)}<br />Pipeline {usd(p.pipeline_value_generated)}</div><div className="mt-2"><Badge color={REC_COLOR[p.recommendation]}>{REC_LABEL[p.recommendation]}</Badge></div></div>); }} />
            <Scatter data={data} shape={<Shape />} isAnimationActive={false} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex flex-wrap gap-4 font-mono text-[11px] text-ink-500">
        {REGIONS.map((k) => <span key={k}><i className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: REGION_COLOR[k] }} />{REGION_LABEL[k]}</span>)}
        <span className="text-ink-600">Quadrant lines = portfolio blended ROI ({X0}x) and conversion ({Y0.toFixed(1)}%). Completed events only.</span>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- ranking */
function Ranking({ signals, scenario, open, setOpen, onSelect }) {
  const rows = useMemo(() => [...signals].sort((a, b) => (b.roi_multiple ?? -1) - (a.roi_multiple ?? -1)), [signals]);
  return (
    <section className="card card-pad">
      <h3 className="h-display text-[20px]">Event Investment Ranking</h3>
      <p className="label mt-1">All events sorted by ROI · click a row for activation breakdown + {SCENARIO_LABEL[scenario]} budget recommendation</p>
      <div className="mt-3 overflow-x-auto">
        <table className="tbl w-full min-w-[980px]"><thead><tr><th /><th>Event</th><th>Region</th><th>ROI</th><th>Conv.</th><th>Pipeline</th><th>YoY</th><th>Signal</th><th>Rationale</th></tr></thead>
          <tbody>
            {rows.map((s) => { const isOpen = open === s.event_id; const acts = s.activations.map((a) => ({ ...a, ...recommendActivation(s.recommendation, scenario, a) })); const newTotal = acts.reduce((x, a) => x + a.newCost, 0);
              return (
                <Fragment key={s.event_id}>
                  <tr className="cursor-pointer" onClick={() => setOpen(isOpen ? null : s.event_id)}>
                    <td className="w-6 text-ink-500">{isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}</td>
                    <td><button className="text-left font-medium hover:text-accent" onClick={(e) => { e.stopPropagation(); onSelect(s); }}>{s.event_name}</button>{s.is_forecast && <Badge color="#38BDF8" className="ml-2">forecast</Badge>}</td>
                    <td className="text-[12.5px] text-ink-400">{REGION_LABEL[s.region]}</td>
                    <td className="num text-accent">{s.roi_multiple ? s.roi_multiple + "x" : "n/a"}</td><td className="num">{s.conversion_rate != null ? pct(s.conversion_rate) : "n/a"}</td>
                    <td className="num">{s.pipeline_value_generated ? usd(s.pipeline_value_generated) : "n/a"}</td>
                    <td className="num text-[12px]">{s.yoy_roi_change_pct == null ? "·" : <span className={s.yoy_roi_change_pct >= 0 ? "text-good" : "text-bad"}>{s.yoy_roi_change_pct >= 0 ? <ArrowUp size={11} className="inline" /> : <ArrowDown size={11} className="inline" />}{Math.abs(s.yoy_roi_change_pct)}%</span>}</td>
                    <td><Badge color={REC_COLOR[s.recommendation]}>{REC_LABEL[s.recommendation]}</Badge></td>
                    <td className="max-w-[300px] truncate text-[12.5px] text-ink-400" title={s.recommendation_rationale}>{s.recommendation_rationale}</td>
                  </tr>
                  {isOpen && (
                    <tr><td colSpan={9} className="bg-base/60 p-5">
                      <div className="label">Current activations {s.is_forecast ? "(planned)" : "(historic)"}</div>
                      <div className="mt-2 flex flex-wrap gap-3">{s.activations.map((a) => <div key={a.name} className="rounded-xl border bg-raise px-4 py-3" style={{ borderColor: (a.type === "onsite" ? "#00D4FF" : "#F59E0B") + "66" }}><Badge color={a.type === "onsite" ? "#00D4FF" : "#F59E0B"}>{a.type === "onsite" ? "On-site" : "Off-site"}</Badge><span className="ml-2 font-medium">{a.name}</span><div className="mt-1.5 font-mono text-[12px] text-ink-400">{usd(a.cost)}{a.cpm ? ` · ${a.meetings} meetings · ${usd(a.cpm)}/mtg` : ""}</div></div>)}</div>
                      <div className="mt-5 flex items-end justify-between"><div className="label" style={{ color: SCENARIO_COLOR[scenario] }}>{SCENARIO_LABEL[scenario]} recommendation</div><div className="font-mono text-[12px]">Budget: <b>{usd(s.cost_estimate_usd)}</b> → <b style={{ color: SCENARIO_COLOR[scenario] }}>{usd(newTotal + (s.cost_estimate_usd - s.activations.reduce((x, a) => x + a.cost, 0)))}</b></div></div>
                      <div className="mt-1 text-[15px]" style={{ color: SCENARIO_COLOR[scenario] }}>{scenarioHeadline(s.recommendation, scenario)}</div>
                      <ul className="mt-3 space-y-2">{acts.map((a) => <li key={a.name} className="flex flex-wrap items-center gap-3 text-[13px]"><Badge color={a.type === "onsite" ? "#00D4FF" : "#F59E0B"}>{a.type === "onsite" ? "On-site" : "Off-site"}</Badge><span>{a.name}</span><span className="num text-ink-500">{usd(a.cost)} → {usd(a.newCost)}</span><span className="text-ink-400">{a.note}</span></li>)}</ul>
                    </td></tr>)}
                </Fragment>); })}
          </tbody></table>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- regional mix */
function Mix({ regionalMix, scenario, horizon }) {
  const key = `${scenario}_${horizon}mo`;
  const data = regionalMix.map((r) => { const o = { name: REGION_LABEL[r.region] }; FORMATS.forEach((f) => { o["cur_" + f] = Math.round(r.current_format_split[f] * r.current_event_count * 10) / 10; o["rec_" + f] = Math.round(r[key].format_split[f] * r[key].event_count * 10) / 10; }); return o; });
  const tick = chartTheme.tick;
  return (
    <section className="card card-pad">
      <h3 className="h-display text-[20px]">Regional Event Mix · {SCENARIO_LABEL[scenario]}</h3>
      <p className="label mt-1">Current vs. recommended events by format · {horizon}-month horizon · follows the scenario and horizon selected above</p>
      <div className="mt-4 h-[300px]">
        <ResponsiveContainer><BarChart data={data} barGap={4} barCategoryGap="22%"><CartesianGrid vertical={false} stroke={chartTheme.grid} /><XAxis dataKey="name" tick={tick} stroke={chartTheme.grid} /><YAxis tick={tick} stroke={chartTheme.grid} width={30} allowDecimals={false} /><Tooltip {...chartTheme.tooltip} cursor={{ fill: "#ffffff08" }} formatter={(v, n) => [v + " events", (n.startsWith("cur_") ? "Current · " : "Recommended · ") + FORMAT_LABEL[n.slice(4)]]} />
          {FORMATS.map((f) => <Bar key={"c" + f} dataKey={"cur_" + f} stackId="cur" fill={FORMAT_COLOR[f]} fillOpacity={0.35} />)}
          {FORMATS.map((f) => <Bar key={"r" + f} dataKey={"rec_" + f} stackId="rec" fill={FORMAT_COLOR[f]} />)}</BarChart></ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-4 font-mono text-[11px] text-ink-500">{FORMATS.map((f) => <span key={f}><i className="mr-1.5 inline-block h-2 w-2 rounded-sm align-middle" style={{ background: FORMAT_COLOR[f] }} />{FORMAT_LABEL[f]}</span>)}<span>Left bar = current (faded) · right bar = recommended</span></div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {regionalMix.map((r) => { const x = r[key]; return (
          <div key={r.region} className="rounded-xl border border-line bg-raise p-4">
            <div className="font-semibold">{REGION_LABEL[r.region]}</div>
            <div className="mt-2 grid grid-cols-2 gap-3"><div><div className="label">Current</div><div className="num text-[22px]">{r.current_event_count} <span className="text-[13px] text-ink-500">events</span></div><div className="font-mono text-[11px] text-ink-500">{pct(r.current_pct_of_portfolio, 0)} of portfolio</div></div>
              <div><div className="label" style={{ color: SCENARIO_COLOR[scenario] }}>Recommended</div><div className="num text-[22px]" style={{ color: SCENARIO_COLOR[scenario] }}>{x.event_count} <span className="text-[13px] text-ink-500">events</span></div><div className="font-mono text-[11px] text-ink-500">{pct(x.pct_of_portfolio, 0)} of portfolio</div></div></div>
            <div className="mt-3"><ProgressSegments total={1} height={8} segments={FORMATS.filter((f) => x.format_split[f] > 0).map((f) => ({ value: x.format_split[f], color: FORMAT_COLOR[f], label: FORMAT_LABEL[f], display: pct(x.format_split[f], 0) }))} /></div>
            <div className="mt-1.5 flex flex-wrap gap-x-3 font-mono text-[10.5px] text-ink-500">{FORMATS.filter((f) => x.format_split[f] > 0).map((f) => <span key={f}>{FORMAT_LABEL[f].split(" ")[0]} {pct(x.format_split[f], 0)}</span>)}</div>
            <p className="mt-3 text-[12.5px] text-ink-400">{r.strategic_rationale}</p>
            <p className="mt-2 text-[12.5px] text-accent">{r.headline_insight}</p>
          </div>); })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- heatmap */
function Heatmap({ contentPerf }) {
  const [sort, setSort] = useState({ by: "topic", dir: 1 });
  const [hover, setHover] = useState(null);
  const topics = Object.keys(TOPIC_LABEL);
  const cell = (t, r) => contentPerf.find((c) => c.topic_category === t && c.region === r);
  const rows = [...topics].sort((a, b) => sort.by === "topic" ? (TOPIC_LABEL[a] > TOPIC_LABEL[b] ? 1 : -1) * sort.dir : (cell(a, sort.by).meeting_conversion_rate - cell(b, sort.by).meeting_conversion_rate) * sort.dir * -1);
  const toggle = (by) => setSort((s) => ({ by, dir: s.by === by ? -s.dir : by === "topic" ? 1 : 1 }));
  const arrow = (by) => sort.by === by ? (sort.dir === 1 && by !== "topic" ? " ↓" : sort.dir === 1 ? " ↑" : by === "topic" ? " ↓" : " ↑") : "";
  const h = hover ? cell(hover.t, hover.r) : null;
  return (
    <section className="card card-pad">
      <h3 className="h-display text-[20px]">Content Performance Heatmap</h3>
      <p className="label mt-1">Topic × region · cell = meeting conversion rate · click headers to sort · hover for detail</p>
      <div className="mt-4 overflow-x-auto">
        <div className="grid min-w-[640px] gap-1.5" style={{ gridTemplateColumns: "190px repeat(4, 1fr)" }}>
          <button onClick={() => toggle("topic")} className="label p-2 text-left hover:text-accent">Topic{arrow("topic")}</button>
          {REGIONS.map((r) => <button key={r} onClick={() => toggle(r)} className="label p-2 text-center hover:text-accent">{REGION_LABEL[r]}{arrow(r)}</button>)}
          {rows.map((t) => (
            <Fragment key={t}>
              <div className="flex items-center p-2 text-[13px]">{TOPIC_LABEL[t]}</div>
              {REGIONS.map((r) => { const c = cell(t, r); const col = heatColor(c.meeting_conversion_rate); return (
                <button key={r} onMouseEnter={() => setHover({ t, r })} onFocus={() => setHover({ t, r })} onClick={() => setHover({ t, r })} title={`${c.topic_label} · ${c.region_label}: ${pct(c.meeting_conversion_rate, 0)}`}
                  className="num rounded-lg border py-4 text-center text-[16px] font-semibold transition hover:scale-[1.03]" style={{ background: col.bg, borderColor: col.border, color: col.text }}>{pct(c.meeting_conversion_rate, 0)}</button>); })}
            </Fragment>))}
        </div>
      </div>
      <div className="mt-3 min-h-[58px] rounded-lg border border-line bg-raise p-3 text-[12.5px]">
        {h ? <><div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] text-ink-400"><b className="text-ink-100">{h.topic_label} · {h.region_label}</b><span>{h.avg_post_session_meetings} avg post-session meetings</span><span>{usd(h.pipeline_attributed_usd)} attributed</span><Badge color={{ expand: "#10B981", maintain: "#38BDF8", reposition: "#F59E0B", deprioritize: "#EF4444" }[h.recommendation]}>{h.recommendation}</Badge></div><p className="mt-1.5 text-ink-300">{h.repositioning_note}</p></> : <span className="text-ink-500">Hover or tap a cell to see meetings, attributed pipeline and the repositioning note.</span>}
      </div>
    </section>
  );
}

function ContentRecs({ contentPerf, upcoming, programs }) {
  const conv = (t, r) => contentPerf.find((c) => c.topic_category === t && c.region === r);
  const evs = upcoming.filter((e) => programs.filter((p) => p.event_id === e.event_id).length >= 2);
  return (
    <section className="card card-pad">
      <h3 className="h-display text-[20px]">Content Programming Recommendations for Upcoming Events</h3>
      <p className="label mt-1">Based on the topic × region conversion data above · what to program and what to drop</p>
      <div className="mt-4 space-y-4">
        {evs.map((e) => {
          const ps = programs.filter((p) => p.event_id === e.event_id).sort((a, b) => conv(b.topic_category, e.region).meeting_conversion_rate - conv(a.topic_category, e.region).meeting_conversion_rate);
          const drop = Object.keys(TOPIC_LABEL).map((t) => conv(t, e.region)).filter((c) => c.recommendation === "deprioritize").sort((a, b) => a.meeting_conversion_rate - b.meeting_conversion_rate).slice(0, 2);
          return (
            <div key={e.event_id} className="rounded-xl border border-line bg-raise p-4">
              <div className="flex items-center gap-3"><span className="h-display text-[18px]">{e.name}</span><Badge>{REGION_LABEL[e.region]}</Badge></div>
              <div className="mt-3 grid gap-5 md:grid-cols-[3fr_2fr]">
                <div><div className="label text-good">Recommended topics</div>
                  <ol className="mt-2 space-y-3">{ps.map((p, i) => { const c = conv(p.topic_category, e.region); return <li key={p.session_title} className="flex gap-3"><span className="font-mono text-good">#{i + 1}</span><div><div className="text-[14px]">{p.session_title}</div><div className="mt-1 flex gap-2"><Badge>{TOPIC_LABEL[p.topic_category]}</Badge><Badge>{p.session_type}</Badge></div><p className="mt-1 text-[12.5px] text-ink-400">{pct(c.meeting_conversion_rate, 0)} meeting conversion in {REGION_LABEL[e.region]}. {c.repositioning_note}</p></div></li>; })}</ol></div>
                <div><div className="label text-bad">Deprioritize</div>
                  <ul className="mt-2 space-y-3">{drop.length ? drop.map((c) => <li key={c.topic_category} className="flex gap-2"><XCircle size={15} className="mt-0.5 shrink-0 text-bad" /><div><div className="text-[14px]">{c.topic_label}</div><p className="text-[12.5px] text-ink-400">{pct(c.meeting_conversion_rate, 0)} conversion in {REGION_LABEL[e.region]}. Reallocate that session time.</p></div></li>) : <li className="flex items-center gap-2 text-[13px] text-ink-500"><CheckCircle2 size={14} className="text-good" />No clear drops for this region.</li>}</ul></div>
              </div>
            </div>); })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- projection */
function Projection({ series, horizon, scenario, scenarios, baseline, cur }) {
  const data = useMemo(() => series.slice(0, horizon + 1).map((r) => ({ ...r, band: [Math.round(r[scenario] * 0.85), Math.round(r[scenario] * 1.15)] })), [series, horizon, scenario]);
  const roi = (k) => scenarios.find((s) => s.scenario === k && s.horizon_months === horizon).projected_roi_multiple;
  return (
    <section className="card card-pad">
      <h3 className="h-display text-[20px]">Forward Pipeline Projection</h3>
      <p className="label mt-1">Cumulative projected pipeline by scenario · {horizon}-month horizon · shaded band = ±15% around {SCENARIO_LABEL[scenario]}</p>
      <div className="mt-3 flex flex-wrap gap-4 font-mono text-[11.5px]">{SC_KEYS.map((k) => <span key={k} className="inline-flex items-center gap-2"><i className="inline-block h-[3px] w-5" style={{ background: SCENARIO_COLOR[k] }} />{SCENARIO_LABEL[k]} <b className="text-ink-100">{roi(k)}x</b></span>)}</div>
      <div className="mt-3 h-[380px]">
        <ResponsiveContainer><ComposedChart data={data} margin={{ top: 16, right: 24, bottom: 20, left: 4 }}><CartesianGrid stroke={chartTheme.grid} vertical={false} />
          <XAxis dataKey="month" tick={chartTheme.tick} stroke={chartTheme.grid} interval={horizon > 12 ? 2 : 0} label={{ value: "Month", position: "insideBottom", offset: -10, fill: "#64748B", fontSize: 11 }} />
          <YAxis tickFormatter={(v) => usd(v)} tick={chartTheme.tick} stroke={chartTheme.grid} width={60} />
          <Tooltip {...chartTheme.tooltip} formatter={(v, n) => (Array.isArray(v) ? [`${usd(v[0])} – ${usd(v[1])}`, "±15% band"] : [usd(v), SCENARIO_LABEL[n] || n])} labelFormatter={(m) => `Month ${m}`} />
          <ReferenceLine y={baseline.pipeline} stroke="#94A3B8" strokeDasharray="5 5" label={{ value: `2025 actual, 12 mo: ${usd(baseline.pipeline)}`, position: "insideTopLeft", fill: "#94A3B8", fontSize: 11 }} />
          <Area dataKey="band" stroke="none" fill={SCENARIO_COLOR[scenario]} fillOpacity={0.14} isAnimationActive={false} />
          {SC_KEYS.map((k) => <Line key={k} type="monotone" dataKey={k} stroke={SCENARIO_COLOR[k]} strokeWidth={k === scenario ? 3.5 : 1.8} dot={false} strokeOpacity={k === scenario ? 1 : 0.8} animationDuration={800} />)}
        </ComposedChart></ResponsiveContainer>
      </div>
      <div className="mt-4 rounded-xl border border-line bg-raise p-4">
        <div className="h-display text-[16px]">Key assumptions · {SCENARIO_LABEL[scenario]} · {horizon}mo</div>
        <ul className="mt-3 space-y-2">{cur.key_assumptions.map((a) => <li key={a} className="flex gap-2.5 text-[13.5px] text-ink-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: SCENARIO_COLOR[scenario] }} />{a}</li>)}</ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- drawer */
function Drawer({ s, onClose }) {
  const stat = (l, v, c) => <div className="rounded-xl border border-line bg-raise p-3.5"><div className="label">{l}</div><div className="num mt-1 text-[22px] font-semibold" style={{ color: c }}>{v}</div></div>;
  return (
    <div className="fixed inset-0 z-40 flex justify-end" role="dialog" aria-modal="true" aria-label={s.event_name}>
      <button className="absolute inset-0 bg-black/60" onClick={onClose} aria-label="Close" />
      <aside className="relative h-full w-full max-w-[520px] animate-slide-in overflow-y-auto border-l border-line bg-panel p-6">
        <div className="flex items-start justify-between gap-3"><h3 className="h-display text-[22px] leading-tight">{s.event_name}</h3><button onClick={onClose} className="rounded-lg border border-line p-2 text-ink-400 hover:text-ink-100" aria-label="Close"><X size={16} /></button></div>
        <div className="mt-4 flex items-center gap-3"><Badge color={REC_COLOR[s.recommendation]}>{REC_LABEL[s.recommendation]}</Badge><span className="font-mono text-[12px] text-ink-500">Confidence: {Math.round(s.confidence_score * 100)}%</span>{s.is_forecast && <Badge color="#38BDF8">forecast</Badge>}</div>
        <p className="mt-4 text-[14px] leading-relaxed text-ink-300">{s.recommendation_rationale}</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {stat("ROI multiple", s.roi_multiple ? s.roi_multiple + "x" : "n/a")}{stat("Conversion", s.conversion_rate != null ? pct(s.conversion_rate) : "n/a")}
          {stat("Pipeline", s.pipeline_value_generated ? usd(s.pipeline_value_generated) : "n/a", "#10B981")}{stat("Cost", usd(s.cost_estimate_usd), "#F59E0B")}
          {stat("Engagement", s.avg_content_engagement_score ?? "n/a")}{stat("Growth trajectory", s.regional_growth_trajectory)}
        </div>
        <div className="label mt-6">Competitive context</div>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-400">{s.competitive_context}</p>
      </aside>
    </div>
  );
}
