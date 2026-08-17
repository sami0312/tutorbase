"use client";

import { useState } from "react";
import { Button, Card, Eyebrow } from "@/components/ui/primitives";
import { Stamp } from "@/components/ui/Stamp";
import { recordings as seedRecordings } from "@/lib/data";

export default function ParentRecordings() {
  const [recordings, setRecordings] = useState(seedRecordings);
  const [openId, setOpenId] = useState<string | null>(null);

  function markWatched(id: string) {
    setRecordings((rs) => rs.map((r) => (r.id === id ? { ...r, watched: true } : r)));
    setOpenId(id);
  }

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10 py-10">
      <Eyebrow>Recordings</Eyebrow>
      <h1 className="font-display text-3xl md:text-4xl mt-1 mb-6">Watch back</h1>

      <div className="space-y-3">
        {recordings.map((r) => (
          <Card key={r.id} className="overflow-hidden">
            <div className="p-5 flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-semibold text-sm">
                  {r.subject} ({r.level})
                </p>
                <p className="text-sm text-ink-soft mt-0.5">
                  {new Date(r.date).toLocaleDateString("en-GB", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  })}{" "}
                  · {r.durationMin} min
                </p>
              </div>
              <div className="flex items-center gap-3">
                {!r.watched && <Stamp label="New" tone="amber" />}
                <Button
                  variant={openId === r.id ? "secondary" : "primary"}
                  onClick={() => markWatched(r.id)}
                >
                  {openId === r.id ? "Playing" : "Watch"}
                </Button>
              </div>
            </div>
            {openId === r.id && (
              <div className="aspect-video bg-ink flex items-center justify-center text-white/60 text-sm border-t border-line">
                Recording playback would load here once cloud recording is
                wired up (see README → real two-way video).
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
