"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/dashboard", label: "Home" },
  { href: "/dashboard/messages", label: "Messages" },
  { href: "/dashboard/requests", label: "Requests" },
  { href: "/dashboard/bookings", label: "Bookings" },
  { href: "/dashboard/settings", label: "Profile" },
];

export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-paper-raised border-t border-line flex justify-around py-2 z-20">
      {TABS.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`text-[0.65rem] font-medium px-2 py-1 rounded-lg ${
            pathname === t.href ? "text-brand-strong" : "text-ink-soft"
          }`}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
