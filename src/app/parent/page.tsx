import Link from "next/link";
import { Avatar, Button, Card, Eyebrow } from "@/components/ui/primitives";
import { Stamp } from "@/components/ui/Stamp";
import { bookings, recordings } from "@/lib/data";

export default function ParentHome() {
  const upcoming = bookings[0];
  const unwatched = recordings.filter((r) => !r.watched).length;

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 py-10 space-y-6">
      <div>
        <Eyebrow>Home</Eyebrow>
        <h1 className="font-display text-3xl md:text-4xl mt-1">Hi Kate</h1>
      </div>

      <Card className="p-6 flex items-center gap-4">
        <Avatar initials="SZ" color="#234D3A" size={48} />
        <div className="flex-1">
          <p className="font-semibold">Sami Z.</p>
          <p className="text-sm text-ink-soft">Economics, Statistics, Signal Processing</p>
        </div>
        <Link href="/parent/messages">
          <Button variant="secondary">Message</Button>
        </Link>
      </Card>

      <Card className="p-6">
        <Eyebrow>Next lesson</Eyebrow>
        <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
          <div>
            <p className="font-medium">
              {upcoming.subject} ({upcoming.level})
            </p>
            <p className="font-mono text-sm text-ink-soft mt-0.5">
              {new Date(upcoming.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} · {upcoming.time}
            </p>
          </div>
          <Link href="/parent/bookings">
            <Button variant="ghost">View all bookings</Button>
          </Link>
        </div>
      </Card>

      <Card className="p-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <Eyebrow>Recordings</Eyebrow>
          <p className="text-sm mt-1">
            {unwatched > 0
              ? `${unwatched} recording${unwatched > 1 ? "s" : ""} ready to watch`
              : "You're all caught up"}
          </p>
          {unwatched > 0 && <Stamp label="New" tone="amber" />}
        </div>
        <Link href="/parent/recordings">
          <Button variant="secondary">Watch back</Button>
        </Link>
      </Card>
    </div>
  );
}
