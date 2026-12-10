"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, Lock } from "lucide-react";
import { Badge, Kpi, PageHeader, Segmented } from "@/components/ui";
import { usd } from "@/lib/format";

const T_COLOR = { conversation: "#38BDF8", meeting_booked: "#10B981", demo_given: "#A78BFA", intro_only: "#64748B" };
const CAP_LABEL = { email_captured: "Email captured", appointment_booked: "Appointment booked", badge_scan: "Badge scan" };

export default function ActivityTracker({ options, event, records }) {
  const router = useRouter();
  const [act, setAct] = useState("all");
  const [type, setType] = useState("all");
  const rows = useMemo(() => records.filter((r) => (act === "all" || r.activation_id === act) && (type === "all" || r.interaction_type === type)), [records, act, type]);
  const count = (arr, k, v) => arr.filter((r) => r[k] === v).length;
  const scope = act === "all" ? records : records.filter((r) => r.activation_id === act);
  const newContacts = scope.filter((r) => r.is_new_contact).length;

  return (
    <div className="animate-fade-in">
      <PageHeader title="Activity Tracker" sub="Interactions synced from the CRM · captured per activation"
        right={<select aria-label="Select event" value={event.event_id} onChange={(e) => router.push(`/activity?event=${e.target.value}`)} className="rounded-lg border border-accent/50 bg-base px-3 py-2 text-[13px] text-accent outline-none">{options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select>} />

      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-raise px-4 py-3 text-[12.5px] text-ink-400">
        <Lock size={14} className="text-accent" />
        <span><b className="text-ink-300">Read-only.</b> Activity is pulled from the CRM, so reps log interactions where they already work, not here.</span>
        <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-500"><RefreshCw size={12} /> Last sync: Apr 12, 2026 · sample data</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Interactions" value={scope.length} />
        <Kpi label="Conversations" value={count(scope, "interaction_type", "conversation")} color="#38BDF8" onClick={() => setType("conversation")} active={type === "conversation"} />
        <Kpi label="Meetings booked" value={count(scope, "interaction_type", "meeting_booked")} color="#10B981" onClick={() => setType("meeting_booked")} active={type === "meeting_booked"} />
        <Kpi label="Demos given" value={count(scope, "interaction_type", "demo_given")} color="#A78BFA" onClick={() => setType("demo_given")} active={type === "demo_given"} />
        <Kpi label="Net-new contacts" value={newContacts} color="#F59E0B" hint="leads" />
      </div>

      <section className="card card-pad mt-4">
        <h3 className="h-display text-[17px]">By activation</h3>
        <p className="label mt-1">How each on-site and off-site activation captured leads. Click to filter the log.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {event.activations.map((a) => {
            const rs = records.filter((r) => r.activation_id === a.activation_id);
            const emails = count(rs, "capture_method", "email_captured"), appts = count(rs, "capture_method", "appointment_booked"), scans = count(rs, "capture_method", "badge_scan");
            const mtg = count(rs, "interaction_type", "meeting_booked");
            return (
              <button key={a.activation_id} onClick={() => setAct(act === a.activation_id ? "all" : a.activation_id)} className={`rounded-xl border bg-raise p-4 text-left transition ${act === a.activation_id ? "border-accent" : "border-line hover:border-accent/40"}`} style={{ borderLeft: `3px solid ${a.color}` }}>
                <div className="flex items-center gap-2"><Badge color={a.type === "onsite" ? "#00D4FF" : "#F59E0B"}>{a.type === "onsite" ? "On-site" : "Off-site"}</Badge><span className="num ml-auto text-[12px] text-ink-300">{usd(a.cost_usd)}</span></div>
                <div className="mt-2 font-medium">{a.name}</div>
                <dl className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px]">
                  <div><dt className="text-ink-500">Emails</dt><dd className="text-[15px] text-ink-100">{emails}</dd></div>
                  <div><dt className="text-ink-500">Appts</dt><dd className="text-[15px] text-ink-100">{appts}</dd></div>
                  <div><dt className="text-ink-500">Scans</dt><dd className="text-[15px] text-ink-100">{scans}</dd></div>
                </dl>
                <div className="mt-2 flex justify-between font-mono text-[11px] text-ink-500"><span>{rs.length} leads · {mtg} meetings</span><span>{usd(a.cost_usd / rs.length)}/lead</span></div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="card card-pad mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="h-display text-[17px]">Interaction log <span className="font-mono text-[12px] font-normal text-ink-500">{rows.length} records</span></h3>
          <Segmented small value={type} onChange={setType} options={[{ value: "all", label: "All" }, { value: "conversation", label: "Conversation" }, { value: "meeting_booked", label: "Meeting" }, { value: "demo_given", label: "Demo" }, { value: "intro_only", label: "Intro" }]} />
        </div>
        <div className="mt-3 max-h-[520px] overflow-auto">
          <table className="tbl w-full min-w-[900px]"><thead><tr><th>When</th><th>Contact</th><th>Company</th><th>Type</th><th>Captured via</th><th>Activation</th><th>Rep</th><th>Notes</th></tr></thead>
            <tbody>{rows.slice(0, 200).map((r) => { const a = event.activations.find((x) => x.activation_id === r.activation_id); return (
              <tr key={r.activity_id}><td className="num whitespace-nowrap text-[12px]">{r.timestamp.slice(0, 10)}</td>
                <td>{r.contact_name} {r.is_new_contact && <Badge color="#F59E0B" className="ml-1">new</Badge>}</td><td className="text-ink-400">{r.company}</td>
                <td><Badge color={T_COLOR[r.interaction_type]}>{r.interaction_type.replace("_", " ")}</Badge></td><td className="text-[12px]">{CAP_LABEL[r.capture_method]}</td>
                <td className="text-[12px]"><span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: a?.color }} />{a?.name}</td><td className="text-[12px] text-ink-400">{r.xsolla_rep}</td><td className="text-[12px] text-ink-500">{r.notes}</td></tr>); })}</tbody></table>
          {rows.length > 200 && <p className="py-3 text-center font-mono text-[11px] text-ink-500">Showing first 200 of {rows.length}. Filter to narrow.</p>}
        </div>
      </section>
    </div>
  );
}
