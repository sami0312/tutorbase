"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/parent", label: "Home" },
  { href: "/parent/messages", label: "Messages" },
  { href: "/parent/bookings", label: "Bookings" },
  { href: "/parent/recordings", label: "Recordings" },
];

export function ParentNav() {
  const pathname = usePathname();
  return (
    <header className="border-b border-line bg-paper-raised">
      <div className="max-w-4xl mx-auto px-5 md:px-10 flex items-center justify-between h-16">
        <Link href="/parent" className="font-display text-xl">
          topmark<span className="text-brand">.</span>
        </Link>
        <nav className="flex gap-6">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-medium ${
                pathname === n.href ? "text-brand-strong" : "text-ink-soft hover:text-ink"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
