"use client";
import { useRouter } from "next/navigation";
import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge, Hint, Kpi, PageHeader, ProgressSegments, chartTheme } from "@/components/ui";
import { FORMAT_LABEL, REGION_LABEL, fmtDate, pct, usd } from "@/lib/format";

const STAGE_COLORS = ["#475569", "#38BDF8", "#00D4FF", "#F59E0B", "#10B981"];

export default function PostEventRoi({ options, event: e, funnel, stageValue, closedWonUsd, programs }) {
  const router = useRouter();
  const p = e.prior_year;
  const delta = (cur, prev, inverse) => { if (prev == null) return null; const d = ((cur - prev) / prev) * 100; const good = inverse ? d < 0 : d > 0; return <span className={good ? "text-good" : "text-bad"}>{d > 0 ? "▲" : "▼"} {Math.abs(d).toFixed(0)}%</span>; };
  const why = () => {
    if (!p) return null;
    const costD = (e.cost_estimate_usd - p.cost_usd) / p.cost_usd, pipeD = (e.pipeline_value_usd - p.pipeline_value_usd) / p.pipeline_value_usd, roiD = e.roi_multiple - p.roi_multiple;
    const t = roiD >= 0 ? "Trending better" : "Trending worse";
    return `${t}: cost ${costD >= 0 ? "up" : "down"} ${Math.abs(costD * 100).toFixed(0)}% while pipeline ${pipeD >= 0 ? "grew" : "fell"} ${Math.abs(pipeD * 100).toFixed(0)}%. ${pipeD > costD ? "Pipeline is growing faster than spend, so each dollar is working harder." : "Spend is growing faster than pipeline. Review which activation is absorbing the increase."}`;
  };
  const sessions = programs.length;
  const avgEng = sessions ? programs.reduce((x, s) => x + s.engagement_score, 0) / sessions : null;

  return (
    <div className="animate-fade-in">
      <PageHeader title="Post-Event ROI" sub="Completed-event performance · funnel · year-over-year · content recap"
        right={<select aria-label="Select event" value={e.event_id} onChange={(ev) => router.push(`/roi?event=${ev.target.value}`)} className="rounded-lg border border-accent/50 bg-base px-3 py-2 text-[13px] text-accent outline-none">{options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select>} />

      <section className="card card-pad">
        <h2 className="h-display text-[22px]">{e.event_name}</h2>
        <div className="mt-1 font-mono text-[12px] text-ink-500">{e.city}, {e.country} · {fmtDate(e.date)} · {REGION_LABEL[e.region]} · {FORMAT_LABEL[e.format]}</div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-6">
          <Kpi label="Total event cost" value={usd(e.cost_estimate_usd)} sub={`${e.activations.length} activation${e.activations.length > 1 ? "s" : ""} + overhead`} />
          <Kpi label="Leads" value={e.leads} hint="leads" sub={`${usd(e.cost_per_lead_usd)} per lead`} />
          <Kpi label="Meetings booked" value={e.meetings_booked} color="#10B981" hint="meetings" sub={`${usd(e.cost_estimate_usd / e.meetings_booked)} per meeting`} />
          <Kpi label="Pipeline" value={usd(e.pipeline_value_usd)} color="#10B981" sub={`${usd(closedWonUsd)} closed won`} />
          <Kpi label="ROI multiple" value={`${e.roi_multiple}x`} hint="roi" sub={`${pct(e.conversion_rate)} lead → won`} />
          <Kpi label="Cost per sale" value={usd(e.cost_per_closed_won_usd)} color="#F59E0B" hint="costPerSale" sub={`${e.closed_won_count} closed-won deals`} />
        </div>
        <div className="mt-5">
          <div className="label mb-2">Budget by activation</div>
          <ProgressSegments total={e.cost_estimate_usd} height={12} segments={[...e.activations.map((a) => ({ value: a.cost_usd, color: a.color, label: a.name, display: usd(a.cost_usd) })), { value: e.overhead_usd, color: "#475569", label: "Overhead", display: usd(e.overhead_usd) }]} />
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card card-pad">
          <h3 className="h-display text-[17px]">Activation comparison</h3>
          <p className="label mt-1">On-site vs. off-site: what each activation delivered per dollar</p>
          <div className="mt-4 space-y-3">
            {e.activations.map((a) => (
              <div key={a.activation_id} className="rounded-xl border border-line bg-raise p-3.5" style={{ borderLeft: `3px solid ${a.color}` }}>
                <div className="flex flex-wrap items-center gap-2"><Badge color={a.type === "onsite" ? "#00D4FF" : "#F59E0B"}>{a.type === "onsite" ? "On-site" : "Off-site"}</Badge><span className="font-medium">{a.name}</span><span className="num ml-auto">{usd(a.cost_usd)}</span></div>
                <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[11.5px]"><span><b className="text-ink-100">{a.leads_captured}</b> leads</span><span><b className="text-ink-100">{a.meetings_booked}</b> meetings</span><span><b className="text-accent">{usd(a.cost_per_meeting_usd)}</b>/meeting</span></div>
              </div>))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-[11.5px] text-ink-400">
            <div className="rounded-lg border border-line p-3">CRM contacts invited <b className="block text-[18px] text-ink-100">{e.crm_contacts_invited}</b></div>
            <div className="rounded-lg border border-line p-3">Attended <b className="block text-[18px] text-good">{e.crm_contacts_attended}</b><span>{pct(e.crm_contacts_attended / e.crm_contacts_invited, 0)} show rate</span></div>
          </div>
        </section>

        <section className="card card-pad">
          <h3 className="h-display text-[17px]">Pipeline funnel</h3>
          <p className="label mt-1">Leads → meetings → proposals → negotiation → closed won</p>
          <div className="mt-3 h-[260px]">
            <ResponsiveContainer><BarChart data={funnel} layout="vertical" margin={{ left: 10, right: 40 }}>
              <CartesianGrid horizontal={false} stroke={chartTheme.grid} /><XAxis type="number" tick={chartTheme.tick} stroke={chartTheme.grid} /><YAxis type="category" dataKey="stage" tick={chartTheme.tick} width={92} stroke={chartTheme.grid} />
              <Tooltip {...chartTheme.tooltip} cursor={{ fill: "#ffffff08" }} />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} animationDuration={900}>{funnel.map((_, i) => <Cell key={i} fill={STAGE_COLORS[i]} />)}<LabelList dataKey="count" position="right" fill="#CBD5E1" fontSize={11} /></Bar>
            </BarChart></ResponsiveContainer>
          </div>
          <div className="label mt-2">Pipeline value by stage</div>
          <div className="mt-2 h-[170px]">
            <ResponsiveContainer><BarChart data={stageValue} margin={{ left: 0, right: 10 }}>
              <CartesianGrid vertical={false} stroke={chartTheme.grid} /><XAxis dataKey="stage" tick={{ ...chartTheme.tick, fontSize: 9.5 }} stroke={chartTheme.grid} interval={0} /><YAxis tickFormatter={(v) => usd(v)} tick={chartTheme.tick} width={50} stroke={chartTheme.grid} />
              <Tooltip {...chartTheme.tooltip} formatter={(v) => usd(v)} cursor={{ fill: "#ffffff08" }} />
              <Bar dataKey="value" radius={[5, 5, 0, 0]} animationDuration={900}>{stageValue.map((s, i) => <Cell key={s.key} fill={STAGE_COLORS[i]} />)}</Bar>
            </BarChart></ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="card card-pad mt-4">
        <h3 className="h-display text-[17px]">Year-over-year</h3>
        {p ? (
          <>
            <p className="label mt-1">{e.event_name.replace(/\d{4}/, "")} {p.year} vs. {new Date(e.date).getFullYear()}. Prior years for other events sit on the Portfolio page.</p>
            <table className="tbl mt-3 w-full max-w-3xl"><thead><tr><th>Metric</th><th>{p.year}</th><th>{new Date(e.date).getFullYear()}</th><th>Change</th></tr></thead><tbody>
              <tr><td>Total cost</td><td className="num">{usd(p.cost_usd)}</td><td className="num">{usd(e.cost_estimate_usd)}</td><td className="num">{delta(e.cost_estimate_usd, p.cost_usd, true)}</td></tr>
              <tr><td>Leads</td><td className="num">{p.leads}</td><td className="num">{e.leads}</td><td className="num">{delta(e.leads, p.leads)}</td></tr>
              <tr><td>Closed won</td><td className="num">{p.closed_won_count}</td><td className="num">{e.closed_won_count}</td><td className="num">{delta(e.closed_won_count, p.closed_won_count)}</td></tr>
              <tr><td>Pipeline</td><td className="num">{usd(p.pipeline_value_usd)}</td><td className="num">{usd(e.pipeline_value_usd)}</td><td className="num">{delta(e.pipeline_value_usd, p.pipeline_value_usd)}</td></tr>
              <tr><td>ROI multiple</td><td className="num">{p.roi_multiple}x</td><td className="num text-accent">{e.roi_multiple}x</td><td className="num">{delta(e.roi_multiple, p.roi_multiple)}</td></tr>
              <tr><td>Cost per closed won</td><td className="num">{usd(p.cost_usd / p.closed_won_count)}</td><td className="num">{usd(e.cost_per_closed_won_usd)}</td><td className="num">{delta(e.cost_per_closed_won_usd, p.cost_usd / p.closed_won_count, true)}</td></tr>
            </tbody></table>
            <p className="mt-3 max-w-3xl rounded-lg border border-line bg-raise p-3 text-[13px] text-ink-300">{why()}</p>
          </>
        ) : <p className="mt-2 text-[13px] text-ink-500">No prior-year data for this event: it is a first-year entry in the portfolio.</p>}
      </section>

      <section className="card card-pad mt-4">
        <h3 className="h-display text-[17px]">Content programming recap</h3>
        <p className="label mt-1">Did the content turn into follow-up meetings? <Hint term="engagement" /> <Hint term="speaker" /></p>
        <div className="mt-3 overflow-x-auto">
          <table className="tbl w-full min-w-[760px]"><thead><tr><th>Session</th><th>Type</th><th>Topic</th><th>Fill</th><th>Engagement</th><th>Speaker rating</th><th>Post-session meetings</th></tr></thead><tbody>
            {programs.map((s) => (
              <tr key={s.program_id}><td>{s.session_title}</td><td><Badge>{s.session_type}</Badge></td><td className="text-[12px] text-ink-400">{s.topic_category.replace(/_/g, " ")}</td>
                <td className="num">{pct(s.attendance / s.capacity, 0)}</td><td className="num text-accent">{s.engagement_score}</td><td className="num">{s.speaker_rating}/5</td><td className="num text-good">{s.post_session_meetings}</td></tr>))}
          </tbody></table>
        </div>
        {avgEng && <p className="mt-3 font-mono text-[11.5px] text-ink-500">{sessions} sessions · avg engagement {avgEng.toFixed(1)} · {programs.reduce((x, s) => x + s.post_session_meetings, 0)} post-session meetings</p>}
      </section>
    </div>
  );
}
