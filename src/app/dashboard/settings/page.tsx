import Link from "next/link";
import { Avatar, Card, Eyebrow } from "@/components/ui/primitives";
import { tutor } from "@/lib/data";

const SECTIONS = [
  {
    title: "Account",
    items: [
      { label: "My profile", hint: "Photo, bio, subjects" },
      { label: "Personal details", hint: "Name, contact, address" },
      { label: "Notifications", hint: "Email and push preferences" },
    ],
  },
  {
    title: "Earning",
    items: [
      { label: "My prices", hint: `£${tutor.hourlyRate}/hr average` },
      { label: "Income", hint: "Statements and payout history" },
      { label: "Reviews", hint: `${tutor.rating} · ${tutor.reviewCount} reviews` },
      { label: "Refer a friend", hint: "Earn £30 per referral" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Trial lesson space", hint: "Practice the lesson room" },
      { label: "Tech help", hint: "Troubleshooting and setup" },
      { label: "Report a concern", hint: "Safeguarding and conduct" },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10 py-8 md:py-12">
      <header className="flex items-center gap-4 mb-8">
        <Avatar initials="SZ" color="#234D3A" size={56} />
        <div>
          <h1 className="font-display text-2xl md:text-3xl">{tutor.name} Z.</h1>
          <p className="text-sm text-ink-soft font-mono">{tutor.tutorId}</p>
        </div>
      </header>

      <div className="space-y-8">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <Eyebrow>{section.title}</Eyebrow>
            <Card className="mt-2 divide-y divide-line">
              {section.items.map((item) => (
                <Link
                  key={item.label}
                  href="#"
                  className="flex items-center justify-between px-5 py-4 hover:bg-slate-soft transition-colors first:rounded-t-2xl last:rounded-b-2xl"
                >
                  <span className="font-medium text-sm">{item.label}</span>
                  <span className="text-sm text-ink-soft">{item.hint}</span>
                </Link>
              ))}
            </Card>
          </div>
        ))}

        <Link
          href="/login"
          className="block text-center text-sm font-semibold text-brick py-3"
        >
          Log out
        </Link>
      </div>
    </div>
  );
}
