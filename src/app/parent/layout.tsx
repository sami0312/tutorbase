import { ParentNav } from "@/components/parent/ParentNav";

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper">
      <ParentNav />
      {children}
    </div>
  );
}
