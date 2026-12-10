"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Check, CircleDashed, AlertTriangle, Send, Plus } from "lucide-react";
import { Badge, Kpi, PageHeader, ProgressSegments, Segmented } from "@/components/ui";
import { FORMAT_LABEL, REC_COLOR, REC_LABEL, REGION_LABEL, STAGE_LABEL, fmtDate, pct, usd } from "@/lib/format";

const READY = { have: ["#10B981", "Have", Check], partial: ["#F59E0B", "Partial", CircleDashed], missing: ["#EF4444", "Needed", AlertTriangle] };
const TYPE_COLOR = { existing_client: "#10B981", prospect: "#38BDF8", partner: "#A78BFA", lapsed: "#64748B" };

export default function SmartPrep({ options, event, match, programs, signal }) {
  const router = useRouter();
  const [tab, setTab] = useState("overlap");
  const [invited, setInvited] = useState({});
  const [status, setStatus] = useState(() => Object.fromEntries(programs.map((p) => [p.program_id, p.status])));
  const missing = event.readiness.filter((r) => r.status !== "have");

  return (
    <div className="animate-fade-in">
      <PageHeader title="Smart Prep" sub="Pre-event planner · CRM overlap · outreach gaps · content programming"
        right={<select aria-label="Select event" value={event.event_id} onChange={(e) => router.push(`/prep?event=${e.target.value}`)} className="rounded-lg border border-accent/50 bg-base px-3 py-2 text-[13px] text-accent outline-none">
          {options.map((o) => <option key={o.id} value={o.id}>{o.name} · {fmtDate(o.date)}{o.noData ? " · No data" : ""}</option>)}</select>} />

      <section className="card card-pad">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="h-display text-[22px]">{event.event_name}</h2>
            <div className="mt-1 font-mono text-[12px] text-ink-500">{event.city}, {event.country} · {fmtDate(event.date)} · {REGION_LABEL[event.region]} · {FORMAT_LABEL[event.format]}</div>
          </div>
          {signal && <div className="flex items-center gap-2"><span className="label">Strategy signal</span><Badge color={REC_COLOR[signal.recommendation]}>{REC_LABEL[signal.recommendation]}</Badge></div>}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Kpi label="Total budget" value={usd(event.budget_usd)} sub={`${usd(event.spent_usd)} spent · ${usd(event.forecast_remaining_usd)} forecast`} />
          <Kpi label="Forecast leads" value={event.forecast_leads} hint="leads" color="#10B981" sub="based on prior-year yield" />
          <Kpi label="Forecast pipeline" value={event.forecast_pipeline_usd ? usd(event.forecast_pipeline_usd) : "No history"} color="#10B981" sub={event.roi_multiple ? `${event.roi_multiple}x forecast ROI` : "new format"} />
          <Kpi label="Prep readiness" value={`${event.readiness.length - missing.length}/${event.readiness.length}`} color={missing.length ? "#F59E0B" : "#10B981"} sub={missing.length ? `${missing.length} item${missing.length > 1 ? "s" : ""} outstanding` : "ready to go"} />
        </div>
        <div className="mt-5">
          <ProgressSegments total={event.budget_usd} height={12} segments={[...event.activations.map((a) => ({ value: a.cost_usd, color: a.color, label: a.name, display: usd(a.cost_usd) })), { value: event.overhead_usd, color: "#475569", label: "Overhead", display: usd(event.overhead_usd) }]} />
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card card-pad">
          <h3 className="h-display text-[17px]">Activations & programming</h3>
          <p className="label mt-1">{event.activations.filter((a) => a.type === "onsite").length} on-site · {event.activations.filter((a) => a.type === "offsite").length} off-site · budget bar above uses these colors</p>
          <ul className="mt-4 space-y-3">
            {event.activations.map((a) => (
              <li key={a.activation_id} className="rounded-xl border border-line bg-raise p-3.5" style={{ borderLeft: `3px solid ${a.color}` }}>
                <div className="flex flex-wrap items-center gap-2"><Badge color={a.type === "onsite" ? "#00D4FF" : "#F59E0B"}>{a.type === "onsite" ? "On-site" : "Off-site"}</Badge><span className="font-medium">{a.name}</span><span className="num ml-auto text-[13px] text-ink-300">{usd(a.cost_usd)}</span></div>
                <p className="mt-1.5 text-[12.5px] text-ink-400">{a.programming}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="card card-pad">
          <h3 className="h-display text-[17px]">{missing.length ? "Data still needed to build the prep pack" : "Prep data complete"}</h3>
          <p className="label mt-1">Activity will be read from the CRM, not entered by hand</p>
          <ul className="mt-4 space-y-2">
            {event.readiness.map((r) => { const [c, l, Icon] = READY[r.status]; return (
              <li key={r.item} className="flex items-start gap-3 rounded-lg border border-line px-3 py-2.5">
                <Icon size={15} style={{ color: c }} className="mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1"><div className="text-[13px]">{r.item}</div><div className="text-[12px] text-ink-500">{r.note}</div></div>
                <Badge color={c}>{l}</Badge>
              </li>); })}
          </ul>
        </section>
      </div>

      <section className="card card-pad mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented value={tab} onChange={setTab} options={[{ value: "overlap", label: "CRM overlap" }, { value: "gaps", label: "Outreach gap list" }, { value: "content", label: `Content programming (${programs.length})` }]} />
        </div>
        {tab === "overlap" && (match ? <Overlap match={match} /> : <NoAttendees event={event} />)}
        {tab === "gaps" && (match ? <Gaps match={match} invited={invited} setInvited={setInvited} /> : <NoAttendees event={event} gaps />)}
        {tab === "content" && <Content programs={programs} status={status} setStatus={setStatus} />}
      </section>
    </div>
  );
}

function NoAttendees({ event, gaps }) {
  return (
    <div className="mt-5 rounded-xl border border-dashed border-amber/40 bg-amber/5 p-6">
      <div className="flex items-center gap-2 font-medium text-amber"><AlertTriangle size={16} /> No prep data available for {event.short_name}</div>
      <p className="mt-2 text-[13px] text-ink-300">To build the {gaps ? "outreach gap list" : "CRM overlap analysis"}, still needed:</p>
      <ul className="mt-2 list-inside list-disc space-y-1 text-[13px] text-ink-400">
        {event.readiness.filter((r) => r.status !== "have").map((r) => <li key={r.item}><b className="text-ink-300">{r.item}</b>: {r.note}</li>)}
      </ul>
    </div>
  );
}

function Overlap({ match }) {
  const [f, setF] = useState("all");
  const [q, setQ] = useState("");
  const rows = match.matches.filter((r) => (f === "all" || (f === "crm" ? r.crm_match : !r.crm_match)) && (!q || (r.full_name + r.company).toLowerCase().includes(q.toLowerCase())));
  return (
    <div className="mt-5">
      <div className="grid grid-cols-3 gap-3">
        <Kpi label="Attendees" value={match.attendee_count} sub="organizer list" />
        <Kpi label="In Xsolla CRM" value={match.crm_overlap_count} color="#10B981" sub={pct(match.crm_overlap_count / match.attendee_count, 0) + " overlap"} onClick={() => setF("crm")} active={f === "crm"} />
        <Kpi label="Net-new to monitor" value={match.net_new_count} color="#F59E0B" sub="not in CRM" onClick={() => setF("new")} active={f === "new"} />
      </div>
      <div className="mt-4 flex gap-3"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or company" className="w-full max-w-xs rounded-lg border border-line bg-base px-3 py-2 text-[13px] outline-none focus:border-accent/60" />{f !== "all" && <button className="font-mono text-[11px] text-accent" onClick={() => setF("all")}>clear filter</button>}</div>
      <div className="mt-3 max-h-[480px] overflow-auto">
        <table className="tbl w-full min-w-[820px]"><thead><tr><th>Attendee</th><th>Company</th><th>Title</th><th>CRM</th><th>Contact type</th><th>Stage</th><th>Match</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.attendee_id}><td>{r.full_name}</td><td>{r.company}</td><td className="text-ink-400">{r.title}</td>
              <td>{r.crm_match ? <Badge color="#10B981">In CRM</Badge> : <Badge color="#F59E0B">Net new</Badge>}</td>
              <td>{r.contact_type ? <Badge color={TYPE_COLOR[r.contact_type]}>{r.contact_type.replace("_", " ")}</Badge> : "·"}</td>
              <td className="text-[12px]">{r.pipeline_stage ? STAGE_LABEL[r.pipeline_stage] : "·"}</td>
              <td className="font-mono text-[11px] text-ink-500">{r.match_method ? r.match_method.replace(/_/g, " ") : "·"}</td></tr>))}</tbody></table>
      </div>
    </div>
  );
}

function Gaps({ match, invited, setInvited }) {
  const [sort, setSort] = useState({ k: "priority_score", d: -1 });
  const rows = useMemo(() => [...match.outreach_gaps].sort((a, b) => ((a[sort.k] > b[sort.k]) - (a[sort.k] < b[sort.k])) * sort.d), [match, sort]);
  const th = (k, l) => <th className="sortable" onClick={() => setSort((s) => ({ k, d: s.k === k ? -s.d : -1 }))}>{l}{sort.k === k ? (sort.d < 0 ? " ↓" : " ↑") : ""}</th>;
  const count = Object.values(invited).filter(Boolean).length;
  return (
    <div className="mt-5">
      <p className="text-[12.5px] text-ink-400">CRM contacts in this region who are <b className="text-ink-300">not</b> on the attendee list. Priority = contact type × 40 + pipeline stage × 35 + recency × 25. <span className="text-accent">{count} invites queued</span> (simulated).</p>
      <div className="mt-3 max-h-[480px] overflow-auto">
        <table className="tbl w-full min-w-[860px]"><thead><tr>{th("full_name", "Name")}{th("company", "Company")}<th>Title</th>{th("contact_type", "Type")}{th("pipeline_stage", "Stage")}{th("last_contact_date", "Last contact")}{th("priority_score", "Priority")}<th /></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.contact_id}><td>{r.full_name}</td><td>{r.company}</td><td className="text-ink-400">{r.title}</td><td><Badge color={TYPE_COLOR[r.contact_type]}>{r.contact_type.replace("_", " ")}</Badge></td>
              <td className="text-[12px]">{r.pipeline_stage ? STAGE_LABEL[r.pipeline_stage] : "·"}</td><td className="num text-[12px]">{r.last_contact_date}</td><td className="num text-accent">{r.priority_score}</td>
              <td><button onClick={() => setInvited((s) => ({ ...s, [r.contact_id]: !s[r.contact_id] }))} className={clsx("inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10.5px] uppercase", invited[r.contact_id] ? "border-good/50 bg-good/10 text-good" : "border-line text-ink-400 hover:border-accent/50 hover:text-accent")}>{invited[r.contact_id] ? <><Check size={12} />Queued</> : <><Send size={12} />Send invite</>}</button></td></tr>))}</tbody></table>
      </div>
    </div>
  );
}

function Content({ programs, status, setStatus }) {
  if (!programs.length) return <p className="mt-5 text-ink-500">No programming suggestions for this event.</p>;
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-2">
      {programs.map((p) => { const on = status[p.program_id] === "confirmed"; return (
        <article key={p.program_id} className={clsx("rounded-xl border bg-raise p-4", on ? "border-good/50" : "border-line")}>
          <div className="flex flex-wrap items-center gap-2"><Badge color="#00D4FF">{p.topic_category.replace(/_/g, " ")}</Badge><Badge>{p.session_type}</Badge>{p.ai_generated && <Badge color="#A78BFA">AI-generated at build</Badge>}</div>
          <h4 className="mt-2.5 font-semibold leading-snug">{p.session_title}</h4>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-400">{p.rationale}</p>
          <div className="mt-3 text-[12px]"><span className="label">Speaker archetypes</span><div className="mt-1 text-ink-300">{p.speaker_archetypes.join(" · ")}</div></div>
          {p.suggested_speakers.length > 0 && <div className="mt-2 text-[12px]"><span className="label">CRM speaker candidates</span><div className="mt-1 text-ink-300">{p.suggested_speakers.map((s) => `${s.name} (${s.company})`).join(" · ")}</div></div>}
          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[10.5px] text-ink-600">Sources: pending research refresh</span>
            <button onClick={() => setStatus((s) => ({ ...s, [p.program_id]: on ? "suggested" : "confirmed" }))} className={clsx("inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-[10.5px] uppercase", on ? "border-good/50 bg-good/10 text-good" : "border-accent/40 text-accent hover:bg-accent/10")}>{on ? <><Check size={12} />In program</> : <><Plus size={12} />Add to program</>}</button>
          </div>
        </article>); })}
    </div>
  );
}
