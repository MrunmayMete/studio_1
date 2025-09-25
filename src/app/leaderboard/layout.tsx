import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LeaderboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-muted/40">
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
            <Link href="/" className="font-headline text-2xl text-primary font-bold">EcoVidya</Link>
            <div>
                 <Button asChild>
                    <Link href="/login">Dashboard Login</Link>
                </Button>
            </div>
        </header>
      <main className="w-full flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-4xl">
            {children}
        </div>
      </main>
    </div>
  );
}
