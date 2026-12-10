"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Search, User } from "lucide-react";

// items: [{ id, name, status, date }] from the server layout (slim event list)
export default function Topbar({ items }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? items.filter((i) => i.name.toLowerCase().includes(t)).slice(0, 6) : [];
  }, [q, items]);

  const go = (i) => {
    setQ(""); setOpen(false);
    router.push(i.status === "upcoming" ? `/prep?event=${i.id}` : `/roi?event=${i.id}`);
  };

  return (
    <div className="mb-5 flex items-center justify-end gap-3">
      <div className="relative w-full max-w-[340px]">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
        <input
          aria-label="Search events" value={q} placeholder="Search events..."
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => { if (e.key === "Enter" && hits[0]) go(hits[0]); }}
          className="w-full rounded-lg border border-white/10 bg-base py-2 pl-9 pr-3 text-[13px] text-ink-100 placeholder:text-ink-500 focus:border-accent/60 focus:outline-none"
        />
        {open && hits.length > 0 && (
          <ul className="absolute z-30 mt-1 w-full overflow-hidden rounded-lg border border-white/10 bg-base shadow-xl">
            {hits.map((h) => (
              <li key={h.id}>
                <button onMouseDown={() => go(h)} className="flex w-full items-center justify-between px-3 py-2 text-left text-[13px] hover:bg-white/5">
                  <span>{h.name}</span>
                  <span className="font-mono text-[10.5px] uppercase text-ink-500">{h.status}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button aria-label="Notifications" className="relative rounded-lg border border-white/10 p-2 text-ink-300">
        <Bell size={16} />
        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber" />
      </button>
      <div className="hidden items-center gap-2.5 rounded-lg border border-white/10 px-3 py-1.5 sm:flex">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-accent"><User size={14} /></span>
        <div className="leading-tight">
          <div className="text-[13px]">Alejandra Rivas</div>
          <div className="font-mono text-[10px] uppercase text-ink-500">RMM · Americas</div>
        </div>
      </div>
    </div>
  );
}
