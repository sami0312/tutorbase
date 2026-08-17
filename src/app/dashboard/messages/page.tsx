"use client";

import { useState } from "react";
import { Avatar, Button, Card, Eyebrow } from "@/components/ui/primitives";
import { messageThreads } from "@/lib/data";

export default function MessagesPage() {
  const [activeId, setActiveId] = useState(messageThreads[0].id);
  const active = messageThreads.find((t) => t.id === activeId)!;

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-8 md:py-12">
      <header className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <Eyebrow>Messages</Eyebrow>
          <h1 className="font-display text-3xl md:text-4xl mt-1">Inbox</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost">Saved replies</Button>
          <Button>New message</Button>
        </div>
      </header>

      <Card className="grid md:grid-cols-[320px_1fr] overflow-hidden">
        <div className="border-b md:border-b-0 md:border-r border-line max-h-[60vh] md:max-h-[70vh] overflow-y-auto">
          <div className="p-3 border-b border-line">
            <input
              placeholder="Search messages…"
              className="w-full rounded-lg border border-line px-3 py-2 text-sm bg-paper outline-none focus:ring-2 focus:ring-brand/30"
            />
          </div>
          {messageThreads.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              className={`w-full text-left flex items-start gap-3 px-4 py-3 border-b border-line transition-colors ${
                t.id === activeId ? "bg-brand-soft" : "hover:bg-slate-soft"
              }`}
            >
              <Avatar initials={t.initials} color={t.color} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold truncate">
                    {t.contactName} <span className="font-normal text-ink-soft">{t.relation}</span>
                  </p>
                </div>
                <p className="text-xs text-ink-soft truncate mt-0.5">{t.preview}</p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[0.65rem] font-mono text-ink-soft">{t.timestamp}</span>
                {t.unread > 0 && (
                  <span className="w-4 h-4 flex items-center justify-center text-[0.6rem] rounded-full bg-brick text-white">
                    {t.unread}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col min-h-[50vh] md:min-h-[70vh]">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
            <Avatar initials={active.initials} color={active.color} />
            <div>
              <p className="text-sm font-semibold">{active.contactName}</p>
              <p className="text-xs text-ink-soft">{active.relation}</p>
            </div>
          </div>
          <div className="flex-1 px-5 py-6 space-y-4 overflow-y-auto">
            <ChatBubble from="them" text={active.preview} time={active.timestamp} />
            <ChatBubble
              from="me"
              text="Thanks for reaching out — still have a slot Thursdays at 6pm if that works?"
              time="a moment later"
            />
          </div>
          <div className="p-4 border-t border-line flex gap-2">
            <input
              placeholder="Write a reply…"
              className="flex-1 rounded-full border border-line px-4 py-2.5 text-sm bg-paper outline-none focus:ring-2 focus:ring-brand/30"
            />
            <Button>Send</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ChatBubble({ from, text, time }: { from: "me" | "them"; text: string; time: string }) {
  const mine = from === "me";
  return (
    <div className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-md rounded-2xl px-4 py-2.5 text-sm ${
          mine ? "bg-brand text-white rounded-br-sm" : "bg-slate-soft text-ink rounded-bl-sm"
        }`}
      >
        {text}
      </div>
      <span className="text-[0.65rem] font-mono text-ink-soft mt-1">{time}</span>
    </div>
  );
}
