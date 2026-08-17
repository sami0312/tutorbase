"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, Button, Card, Eyebrow } from "@/components/ui/primitives";
import { Stamp } from "@/components/ui/Stamp";
import { bookings } from "@/lib/data";
import { BookingStatus } from "@/lib/types";

const STATUS_LABEL: Record<BookingStatus, string> = {
  confirmed: "Confirmed",
  payment_scheduled: "Payment scheduled",
  awaiting_payment: "Awaiting payment",
  completed: "Completed",
  cancelled: "Cancelled",
};
const STATUS_TONE: Record<BookingStatus, "brand" | "amber" | "slate" | "brick"> = {
  confirmed: "brand",
  payment_scheduled: "amber",
  awaiting_payment: "amber",
  completed: "slate",
  cancelled: "brick",
};

export default function BookingsPage() {
  const [tab, setTab] = useState<"upcoming" | "previous">("upcoming");

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 py-8 md:py-12">
      <header className="mb-6">
        <Eyebrow>Bookings</Eyebrow>
        <h1 className="font-display text-3xl md:text-4xl mt-1">Your lessons</h1>
      </header>

      <div className="flex gap-1 mb-5 border-b border-line">
        <TabButton active={tab === "upcoming"} onClick={() => setTab("upcoming")}>
          Upcoming
        </TabButton>
        <TabButton active={tab === "previous"} onClick={() => setTab("previous")}>
          Previous
        </TabButton>
      </div>

      {tab === "upcoming" ? (
        <div className="space-y-3">
          {bookings.map((b) => (
            <Card key={b.id} className="p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <div className="flex items-center gap-4">
                <Avatar initials={b.studentInitials} color={b.color} />
                <div>
                  <p className="font-semibold text-sm">
                    {formatDate(b.date)}, {b.time}
                  </p>
                  <p className="text-sm text-ink-soft">{b.type}</p>
                  <p className="text-sm mt-0.5">
                    <Link href="#" className="text-brand-strong font-medium hover:underline">
                      {b.studentName}
                    </Link>{" "}
                    · {b.subject} ({b.level})
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <Stamp label={STATUS_LABEL[b.status]} tone={STATUS_TONE[b.status]} />
                {b.status === "confirmed" ? (
                  <>
                    <Button variant="ghost">Can&apos;t make it?</Button>
                    <Link href={`/lesson/${b.id}`}>
                      <Button>Launch</Button>
                    </Link>
                  </>
                ) : (
                  <Button variant="secondary">Edit</Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-10 text-center text-ink-soft text-sm">
          Completed lessons and their recordings will show up here.
        </Card>
      )}
    </div>
  );
}

function TabButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px ${
        active ? "border-brand text-ink" : "border-transparent text-ink-soft hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
