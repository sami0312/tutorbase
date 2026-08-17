"use client";

import { useState } from "react";
import { Button, Card, Eyebrow } from "@/components/ui/primitives";
import { matchRequests } from "@/lib/data";

export default function RequestsPage() {
  const [tab, setTab] = useState<"about" | "requests">("requests");

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 py-8 md:py-12">
      <header className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <Eyebrow>Requests</Eyebrow>
          <h1 className="font-display text-3xl md:text-4xl mt-1">New students</h1>
        </div>
        <ReceiveToggle />
      </header>

      <div className="flex gap-1 mb-5 border-b border-line">
        <TabButton active={tab === "about"} onClick={() => setTab("about")}>
          How matching works
        </TabButton>
        <TabButton active={tab === "requests"} onClick={() => setTab("requests")} badge={matchRequests.length}>
          Requests
        </TabButton>
      </div>

      {tab === "about" ? (
        <Card className="p-6 space-y-4 text-sm text-ink-soft leading-relaxed">
          <p>
            When a parent tells us what they need and when they&apos;re free, we send the
            opportunity to a short list of matching tutors at once, so families hear back fast.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Confirm with one click and it lands straight in your bookings.</li>
            <li>A message thread opens automatically so you can introduce yourself.</li>
            <li>Once a parent has agreed a time, it can&apos;t be rescheduled from your end.</li>
          </ul>
          <p>Not a fit? Just leave it — it&apos;ll go to another tutor.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {matchRequests.map((r) => (
            <Card key={r.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <div>
                <p className="font-semibold">
                  {r.studentName} · {r.subject} <span className="text-ink-soft font-normal">({r.level})</span>
                </p>
                <p className="text-sm text-ink-soft mt-0.5">Parent: {r.parentName}</p>
                {r.note && <p className="text-sm text-ink-soft mt-1 italic">&ldquo;{r.note}&rdquo;</p>}
                <div className="flex flex-wrap gap-2 mt-2">
                  {r.preferredTimes.map((t) => (
                    <span key={t} className="font-mono text-[0.7rem] bg-slate-soft rounded-full px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button variant="ghost">Not for me</Button>
                <Button>Confirm meeting</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function TabButton({
  children,
  active,
  onClick,
  badge,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px flex items-center gap-2 ${
        active ? "border-brand text-ink" : "border-transparent text-ink-soft hover:text-ink"
      }`}
    >
      {children}
      {badge ? (
        <span className="font-mono text-[0.65rem] bg-brand text-white rounded-full px-1.5 py-0.5">{badge}</span>
      ) : null}
    </button>
  );
}

function ReceiveToggle() {
  const [on, setOn] = useState(true);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className="flex items-center gap-2 text-sm font-medium"
    >
      Receive requests
      <span
        className={`w-10 h-6 rounded-full p-0.5 transition-colors ${on ? "bg-brand" : "bg-line"}`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white transition-transform ${
            on ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}
