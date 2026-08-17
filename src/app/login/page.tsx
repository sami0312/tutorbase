import Link from "next/link";
import { SignInCard } from "@/components/auth/SignInCard";
import { Card, Eyebrow } from "@/components/ui/primitives";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-paper px-5 py-12">
      <Card className="w-full max-w-sm p-8">
        <Link href="/" className="font-display text-2xl">
          topmark<span className="text-brand">.</span>
        </Link>
        <Eyebrow>
          <span className="block mt-6 mb-3">Sign in as</span>
        </Eyebrow>
        <SignInCard />
      </Card>
    </main>
  );
}
