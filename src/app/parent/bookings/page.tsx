"use client";

import { useState } from "react";
import { Button, Card, Eyebrow } from "@/components/ui/primitives";
import { Stamp } from "@/components/ui/Stamp";
import { bookings as seedBookings } from "@/lib/data";
import { Booking } from "@/lib/types";

const RESCHEDULE_SLOTS = ["Mon 5:00pm", "Wed 6:00pm", "Sat 10:00am"];

export default function ParentBookings() {
  const [bookings, setBookings] = useState<Booking[]>(seedBookings);
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);

  function cancelBooking(id: string) {
    setBookings((bs) => bs.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)));
  }

  function confirmReschedule(id: string, slot: string) {
    setBookings((bs) =>
      bs.map((b) => (b.id === id ? { ...b, time: slot, status: "awaiting_payment" } : b))
    );
    setReschedulingId(null);
  }

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10 py-10">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <Eyebrow>Bookings</Eyebrow>
          <h1 className="font-display text-3xl md:text-4xl mt-1">Lessons</h1>
        </div>
        <Button>Book a new lesson</Button>
      </div>

      <div className="space-y-3">
        {bookings.map((b) => (
          <Card key={b.id} className="p-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-semibold text-sm">
                  {new Date(b.date).toLocaleDateString("en-GB", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  })}
                  , {b.time}
                </p>
                <p className="text-sm text-ink-soft mt-0.5">
                  {b.subject} ({b.level}) with Sami Z.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Stamp
                  label={
                    b.status === "confirmed"
                      ? "Confirmed"
                      : b.status === "cancelled"
                      ? "Cancelled"
                      : "Payment scheduled"
                  }
                  tone={b.status === "confirmed" ? "brand" : b.status === "cancelled" ? "brick" : "amber"}
                />
                {b.status !== "cancelled" && (
                  <>
                    <Button
                      variant="ghost"
                      onClick={() => setReschedulingId(reschedulingId === b.id ? null : b.id)}
                    >
                      Reschedule
                    </Button>
                    <Button variant="secondary" onClick={() => cancelBooking(b.id)}>
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </div>

            {reschedulingId === b.id && (
              <div className="mt-4 pt-4 border-t border-line flex flex-wrap items-center gap-2">
                <span className="text-sm text-ink-soft mr-1">New time:</span>
                {RESCHEDULE_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => confirmReschedule(b.id, slot)}
                    className="font-mono text-xs rounded-full border border-line px-3 py-1.5 hover:bg-brand-soft hover:border-brand transition-colors"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
