import { Avatar, Button, Card, Eyebrow } from "@/components/ui/primitives";

export default function ParentMessages() {
  return (
    <div className="max-w-2xl mx-auto px-5 md:px-10 py-10">
      <Eyebrow>Messages</Eyebrow>
      <h1 className="font-display text-3xl md:text-4xl mt-1 mb-6">Sami Z.</h1>

      <Card className="p-5 flex flex-col h-[60vh]">
        <div className="flex-1 space-y-4 overflow-y-auto">
          <div className="flex items-start gap-3">
            <Avatar initials="SZ" color="#234D3A" size={32} />
            <div className="bg-slate-soft rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm max-w-xs">
              Hi Kate — happy to confirm Thursdays at 6pm for Etta, does that still work?
            </div>
          </div>
          <div className="flex items-start gap-3 justify-end">
            <div className="bg-brand text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm max-w-xs">
              Perfect, thank you!
            </div>
          </div>
        </div>
        <div className="flex gap-2 pt-4 border-t border-line mt-4">
          <input
            placeholder="Write a message…"
            className="flex-1 rounded-full border border-line px-4 py-2.5 text-sm bg-paper outline-none focus:ring-2 focus:ring-brand/30"
          />
          <Button>Send</Button>
        </div>
      </Card>
    </div>
  );
}
