"use client";

import Link from "next/link";
import { use } from "react";
import { CameraPanel } from "@/components/lesson/CameraPanel";
import { Whiteboard } from "@/components/lesson/Whiteboard";
import { bookings } from "@/lib/data";

export default function LessonRoom({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const booking = bookings.find((b) => b.id === id);

  return (
    <div className="min-h-screen flex flex-col bg-ink text-white">
      <header className="flex items-center justify-between px-5 py-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/bookings" className="text-white/60 hover:text-white text-sm">
            ← Bookings
          </Link>
          <span className="text-white/20">/</span>
          <p className="text-sm font-medium">
            {booking ? `${booking.studentName} · ${booking.subject}` : "Trial lesson space"}
          </p>
        </div>
        <span className="font-mono text-xs text-white/50">Lesson room</span>
      </header>

      <div className="flex-1 grid md:grid-cols-[1fr_320px] min-h-0">
        <div className="min-h-[50vh] md:min-h-0">
          <Whiteboard />
        </div>
        <aside className="border-t md:border-t-0 md:border-l border-white/10 p-4 bg-ink/60">
          <CameraPanel />
        </aside>
      </div>
    </div>
  );
}
