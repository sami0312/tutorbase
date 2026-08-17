import Link from "next/link";
import { Avatar, Button, Card, Eyebrow } from "@/components/ui/primitives";
import { Stamp } from "@/components/ui/Stamp";
import { bookings, matchRequests, tutor } from "@/lib/data";

export default function DashboardHome() {
  const nextBooking = bookings[0];

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-10 py-8 md:py-12 space-y-8">
      <header className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <Eyebrow>Home</Eyebrow>
          <h1 className="font-display text-3xl md:text-4xl mt-1">
            Welcome back, {tutor.name}
          </h1>
        </div>
        <Stamp label={tutor.available ? "Available" : "Offline"} tone={tutor.available ? "brand" : "slate"} />
      </header>

      <div className="grid md:grid-cols-3 gap-5">
        {/* Profile card */}
        <Card className="p-6 md:col-span-1 flex flex-col items-start gap-4">
          <Avatar initials="SZ" color="#234D3A" size={56} />
          <div>
            <p className="font-display text-xl">{tutor.name}</p>
            <p className="font-mono text-xs text-ink-soft mt-0.5">
              Tutor ID · {tutor.tutorId}
            </p>
          </div>
          <div className="w-full border-t border-line pt-4 space-y-2 text-sm">
            <Row label="Chat response rate" value={`${tutor.responseRate}%`} />
            <Row label="Rating" value={`${tutor.rating} · ${tutor.reviewCount} reviews`} />
            <Row label="Subjects" value={tutor.subjects.join(", ")} />
          </div>
          <Button variant="secondary" className="w-full justify-center">
            View public profile
          </Button>
        </Card>

        {/* Stats */}
        <Card className="p-6 md:col-span-2">
          <Eyebrow>This month</Eyebrow>
          <div className="grid grid-cols-3 gap-4 mt-3">
            <Stat label="Income" value={`£${tutor.incomeThisMonth}`} />
            <Stat label="Hours taught" value={String(tutor.hoursTaughtThisMonth)} />
            <Stat label="Active students" value={String(tutor.totalStudents)} />
          </div>
          <div className="mt-6 pt-5 border-t border-line flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-sm text-ink-soft">Next lesson</p>
              <p className="font-medium mt-0.5">
                {nextBooking.studentName} · {nextBooking.subject} ({nextBooking.level})
              </p>
              <p className="font-mono text-xs text-ink-soft mt-0.5">
                {formatDate(nextBooking.date)} · {nextBooking.time}
              </p>
            </div>
            <Link href={`/lesson/${nextBooking.id}`}>
              <Button>Open lesson room</Button>
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <Card className="p-6 md:col-span-2">
          <Eyebrow>Updates</Eyebrow>
          <ul className="mt-3 divide-y divide-line">
            {[
              "New: exam question generator is live",
              "Lesson planner templates added to Resources",
              `${matchRequests.length} new tutor requests waiting on you`,
              "Payouts now settle in 2 working days",
            ].map((u) => (
              <li key={u} className="py-3 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                {u}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 bg-brand text-white flex flex-col justify-between">
          <div>
            <Eyebrow>
              <span className="text-white/70">Refer a tutor</span>
            </Eyebrow>
            <p className="font-display text-xl mt-2 leading-snug">
              Earn £30 when a referral goes live
            </p>
          </div>
          <Button variant="secondary" className="mt-6 w-full justify-center bg-white text-brand-strong hover:bg-white/90">
            Invite and earn
          </Button>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-soft">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-2xl">{value}</p>
      <p className="text-xs text-ink-soft mt-0.5">{label}</p>
    </div>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
