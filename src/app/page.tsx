import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import placeholderImage from "@/lib/placeholder-images.json";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <Image
        src="https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=1974&auto=format&fit=crop"
        alt="Lush green forest"
        fill
        className="object-cover opacity-20"
      />
      <div className="relative flex min-h-screen flex-col items-center justify-center p-4">
        <Card className="w-full max-w-sm rounded-2xl border-2 border-primary/20 bg-card/80 shadow-2xl backdrop-blur-sm">
          <CardHeader className="items-center text-center">
            <Image
                src="/logo.jpg"
                alt="EcoVIdya Logo"
                width={192}
                height={96}
                className="mb-4"
              />
            <CardTitle className="font-headline text-5xl text-primary sr-only">
              EcoVIdya
            </CardTitle>
            <CardDescription className="pt-2 text-base text-foreground/80">
              The Green Guardian Quest
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/login" passHref>
              <Button className="w-full" size="lg">
                Login
              </Button>
            </Link>
            <Link href="/signup" passHref>
              <Button className="w-full" variant="secondary" size="lg">
                Sign Up
              </Button>
            </Link>
          </CardContent>
          <CardFooter className="flex justify-center">
             <Link href="/leaderboard" passHref>
              <Button variant="link" className="text-primary">View Leaderboard</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
