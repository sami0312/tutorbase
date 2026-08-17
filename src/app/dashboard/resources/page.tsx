import { Button, Card, Eyebrow } from "@/components/ui/primitives";
import { resources } from "@/lib/data";

export default function ResourcesPage() {
  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 py-8 md:py-12">
      <header className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <Eyebrow>Resources</Eyebrow>
          <h1 className="font-display text-3xl md:text-4xl mt-1">Your library</h1>
        </div>
        <Button>Upload resource</Button>
      </header>

      <div className="grid sm:grid-cols-2 gap-4">
        {resources.map((r) => (
          <Card key={r.id} className="p-5">
            <span className="font-mono text-[0.65rem] uppercase tracking-wide text-brand-strong bg-brand-soft rounded-full px-2 py-1">
              {r.type}
            </span>
            <p className="font-semibold mt-3 leading-snug">{r.title}</p>
            <p className="text-sm text-ink-soft mt-1">
              {r.subject} · updated {r.updatedAt}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
