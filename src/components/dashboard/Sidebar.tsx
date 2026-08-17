"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar } from "@/components/ui/primitives";
import { tutor } from "@/lib/data";

const NAV = [
  { href: "/dashboard", label: "Home", icon: HomeIcon },
  { href: "/dashboard/messages", label: "Messages", icon: MessageIcon, badge: 9 },
  { href: "/dashboard/requests", label: "Requests", icon: RequestIcon, badge: 3 },
  { href: "/dashboard/bookings", label: "Bookings", icon: BookingIcon },
  { href: "/dashboard/resources", label: "Resources", icon: ResourceIcon },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 shrink-0 border-r border-line bg-paper-raised min-h-screen sticky top-0">
      <div className="px-6 pt-7 pb-5">
        <Link href="/dashboard" className="font-display text-2xl text-ink">
          topmark<span className="text-brand">.</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-soft text-brand-strong"
                  : "text-ink-soft hover:bg-slate-soft"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon active={active} />
                {item.label}
              </span>
              {item.badge ? (
                <span className="font-mono text-[0.65rem] bg-brick text-white rounded-full px-1.5 py-0.5 leading-none">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/dashboard/settings"
        className="mx-3 mb-5 flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-slate-soft transition-colors"
      >
        <Avatar initials="SZ" color="#234D3A" size={36} />
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">{tutor.name} Z.</p>
          <p className="text-xs text-ink-soft truncate">{tutor.tutorId}</p>
        </div>
      </Link>
    </aside>
  );
}

function HomeIcon({ active }: { active?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? "#234D3A" : "#5B6472"} strokeWidth="1.8">
      <path d="M4 11.5 12 4l8 7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 10v9a1 1 0 0 0 1 1h3v-6h4v6h3a1 1 0 0 0 1-1v-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function MessageIcon({ active }: { active?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? "#234D3A" : "#5B6472"} strokeWidth="1.8">
      <path d="M4 5h16v11H8l-4 4V5Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function RequestIcon({ active }: { active?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? "#234D3A" : "#5B6472"} strokeWidth="1.8">
      <path d="M9 12h6M9 16h6M9 8h2" strokeLinecap="round" />
      <rect x="4" y="4" width="16" height="16" rx="2" />
    </svg>
  );
}
function BookingIcon({ active }: { active?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? "#234D3A" : "#5B6472"} strokeWidth="1.8">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  );
}
function ResourceIcon({ active }: { active?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active ? "#234D3A" : "#5B6472"} strokeWidth="1.8">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
