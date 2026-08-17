import { SignInCard } from "@/components/auth/SignInCard";
import { Card, Eyebrow } from "@/components/ui/primitives";

const CAPABILITIES = [
  {
    title: "Book and manage lessons",
    body: "See upcoming sessions, reschedule, or book a new slot with your tutor.",
  },
  {
    title: "Rewatch any lesson",
    body: "Every session's recording lands on its booking, ready to watch back.",
  },
  {
    title: "Message and pay in one place",
    body: "No separate email thread or bank transfer — it's all on this page.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <header className="max-w-6xl mx-auto w-full px-5 md:px-10 py-6">
        <span className="font-display text-2xl">
          topmark<span className="text-brand">.</span>
        </span>
      </header>

      <section className="max-w-6xl mx-auto w-full px-5 md:px-10 flex-1 grid md:grid-cols-[1fr_400px] gap-12 items-center py-8">
        <div>
          <Eyebrow>Parent &amp; student portal</Eyebrow>
          <h1 className="font-display text-4xl md:text-5xl leading-[1.1] mt-3">
            Everything for your lessons, in one place.
          </h1>
          <p className="text-ink-soft text-lg mt-4 max-w-md">
            Log in to book a lesson, message your tutor, or watch back a
            recording from last time.
          </p>

          <div className="mt-9 space-y-5 max-w-md">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
                <div>
                  <p className="font-medium text-sm">{c.title}</p>
                  <p className="text-sm text-ink-soft mt-0.5">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Card className="p-7">
          <p className="font-display text-xl mb-1">Log in</p>
          <SignInCard />
        </Card>
      </section>

      <footer className="max-w-6xl mx-auto w-full px-5 md:px-10 py-6 text-xs text-ink-soft border-t border-line">
        © 2026 Topmark. Tutoring, run by the tutor.
      </footer>
    </main>
  );
}
