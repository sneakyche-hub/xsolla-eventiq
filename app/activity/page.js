import ActivityTracker from "@/components/ActivityTracker";
import { completedEvents, eventActivity, eventById } from "@/lib/data";

export const metadata = { title: "Activity Tracker · Xsolla EventIQ" };

export default function Page({ searchParams }) {
  const options = completedEvents.map((e) => ({ id: e.event_id, name: e.event_name }));
  const id = options.some((o) => o.id === searchParams?.event) ? searchParams.event : "mau_2025";
  const e = eventById(id);
  const slim = { event_id: e.event_id, event_name: e.event_name, date: e.date, cost: e.cost_estimate_usd, activations: e.activations.map((a) => ({ activation_id: a.activation_id, name: a.name, type: a.type, cost_usd: a.cost_usd, color: a.color })) };
  return <ActivityTracker key={id} options={options} event={slim} records={eventActivity(id)} />;
}
