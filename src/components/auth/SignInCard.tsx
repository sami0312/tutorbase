"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/primitives";

const ROLES = [
  { id: "tutor", label: "Tutor", href: "/dashboard" },
  { id: "parent", label: "Parent", href: "/parent" },
  { id: "student", label: "Student", href: "/parent" },
] as const;

export function SignInCard() {
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("parent");
  const selected = ROLES.find((r) => r.id === role)!;

  return (
    <div>
      <div className="grid grid-cols-3 gap-1.5 mb-5 bg-slate-soft rounded-full p-1">
        {ROLES.map((r) => (
          <button
            key={r.id}
            onClick={() => setRole(r.id)}
            className={`text-sm font-medium py-2 rounded-full transition-colors ${
              role === r.id ? "bg-paper-raised shadow-sm text-ink" : "text-ink-soft"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <form className="space-y-3">
        <input
          type="email"
          placeholder="Email address"
          className="w-full rounded-lg border border-line px-4 py-2.5 text-sm bg-paper outline-none focus:ring-2 focus:ring-brand/30"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-lg border border-line px-4 py-2.5 text-sm bg-paper outline-none focus:ring-2 focus:ring-brand/30"
        />
        <Link href={selected.href} className="block">
          <Button type="button" className="w-full justify-center">
            {role === "tutor" ? "Go to your dashboard" : "Log in"}
          </Button>
        </Link>
      </form>
      <p className="text-xs text-ink-soft text-center mt-4">
        Demo only — not wired to real authentication yet.
      </p>
    </div>
  );
}
