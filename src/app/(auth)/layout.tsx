import { Logo } from "@/components/shared/logo";
import { Card } from "@/components/ui/card";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
       <Image
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop"
        alt="Green forest background"
        fill
        className="object-cover opacity-20"
      />
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo iconSize="h-24 w-48" />
        </div>
        <Card className="rounded-2xl shadow-xl">
            {children}
        </Card>
      </div>
    </div>
  );
}
