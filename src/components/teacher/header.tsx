"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/utils";
import { LogOut, Menu, Star, Users } from "lucide-react";
import Link from "next/link";
import { teachers } from "@/lib/mock-data";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const teacher = teachers[0];

export function TeacherHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
       <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link href="/teacher/dashboard" className="font-headline text-2xl text-primary font-bold">EcoVidya</Link>
        <Link href="/teacher/dashboard" className="text-foreground transition-colors hover:text-foreground font-bold">
          Dashboard
        </Link>
        <Link href="/leaderboard" className="text-muted-foreground transition-colors hover:text-foreground">
          Leaderboard
        </Link>
      </nav>
      
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
           <SheetHeader>
            <SheetTitle>
                <Link href="/teacher/dashboard" className="font-headline text-2xl text-primary font-bold">EcoVidya</Link>
            </SheetTitle>
          </SheetHeader>
          <nav className="grid gap-6 text-lg font-medium mt-4">
            <Link href="/teacher/dashboard" className="hover:text-foreground">
              Dashboard
            </Link>
            <Link href="/leaderboard" className="text-muted-foreground hover:text-foreground">
              Leaderboard
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      
      <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="hidden items-center gap-2 rounded-full border bg-card px-4 py-1.5 sm:flex">
            <Star className="h-5 w-5 text-amber-500" />
            <span className="font-bold text-lg">{teacher.ecoPoints}</span>
            <span className="text-sm text-muted-foreground">EP</span>
        </div>
        <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 border-2 border-primary/50">
                <AvatarImage src={teacher.avatarUrl} alt={teacher.name} />
                <AvatarFallback>{getInitials(teacher.name)}</AvatarFallback>
            </Avatar>
            <span className="hidden font-medium sm:inline">{teacher.name}</span>
        </div>
         <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <LogOut className="h-5 w-5" />
            <span className="sr-only">Logout</span>
          </Button>
        </Link>
      </div>
    </header>
  );
}
