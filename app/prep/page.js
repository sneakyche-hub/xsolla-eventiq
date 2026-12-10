import SmartPrep from "@/components/SmartPrep";
import { crmMatches, eventById, eventPrograms, events, signalFor } from "@/lib/data";

export const metadata = { title: "Smart Prep · Xsolla EventIQ" };

export default function Page({ searchParams }) {
  const options = events.filter((e) => e.status === "upcoming").map((e) => ({ id: e.event_id, name: e.event_name, date: e.date, noData: !!e.no_data }));
  const id = options.some((o) => o.id === searchParams?.event) ? searchParams.event : "gamescom_latam_2026";
  const event = eventById(id);
  const match = crmMatches.find((m) => m.event_id === id) || null;
  return <SmartPrep key={id} options={options} event={event} match={match} programs={eventPrograms(id)} signal={signalFor(id)} />;
}
