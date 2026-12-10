import PostEventRoi from "@/components/PostEventRoi";
import { closedWonUsd, completedEvents, eventById, eventPrograms, funnelFor, valueByStage } from "@/lib/data";

export const metadata = { title: "Post-Event ROI · Xsolla EventIQ" };

export default function Page({ searchParams }) {
  const options = completedEvents.map((e) => ({ id: e.event_id, name: e.event_name, hasPrior: !!e.prior_year }));
  const id = options.some((o) => o.id === searchParams?.event) ? searchParams.event : "mau_2025";
  const e = eventById(id);
  const programs = eventPrograms(id).map((p) => ({ program_id: p.program_id, session_title: p.session_title, session_type: p.session_type, topic_category: p.topic_category, activation_id: p.activation_id, capacity: p.capacity, attendance: p.attendance, engagement_score: p.engagement_score, speaker_rating: p.speaker_rating, post_session_meetings: p.post_session_meetings }));
  return <PostEventRoi key={id} options={options} event={e} funnel={funnelFor(id)} stageValue={valueByStage(id)} closedWonUsd={closedWonUsd(id)} programs={programs} />;
}
