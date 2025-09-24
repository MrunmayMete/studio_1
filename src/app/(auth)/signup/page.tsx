import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { School, Users } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  return (
    <>
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl">Join the Quest!</CardTitle>
        <CardDescription>How would you like to sign up?</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link href="/signup/student" passHref>
          <div className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-lg border-2 border-transparent bg-secondary/50 p-6 text-center transition-all hover:border-primary hover:bg-background hover:shadow-lg">
            <Users className="h-12 w-12 text-primary" />
            <span className="font-bold text-lg">As a Student</span>
          </div>
        </Link>
        <Link href="/signup/teacher" passHref>
          <div className="flex cursor-pointer flex-col items-center justify-center gap-4 rounded-lg border-2 border-transparent bg-secondary/50 p-6 text-center transition-all hover:border-primary hover:bg-background hover:shadow-lg">
            <School className="h-12 w-12 text-primary" />
            <span className="font-bold text-lg">As a Teacher</span>
          </div>
        </Link>
      </CardContent>
    </>
  );
}
