"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/utils";
import { Award, BookOpen, Flame, LogOut, Menu, Sprout, Star, User, GraduationCap, School } from "lucide-react";
import Link from "next/link";
import { students } from "@/lib/mock-data";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ModeToggle } from "../mode-toggle";

const student = students[0];

const Stat = ({ icon: Icon, value, label }: { icon: React.ElementType; value: string | number; label: string }) => (
  <div className="flex items-center gap-2">
    <Icon className="h-5 w-5 text-primary" />
    <div className="flex items-baseline gap-1">
      <span className="font-bold text-lg">{value}</span>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  </div>
);

export function StudentHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link href="/student/dashboard" className="font-headline text-2xl text-primary font-bold">EcoVidya</Link>
        <Link href="/student/dashboard" className="text-muted-foreground transition-colors hover:text-foreground">
          Dashboard
        </Link>
        <Link href="/student/tasks" className="text-muted-foreground transition-colors hover:text-foreground">
          Tasks
        </Link>
        <Link href="/student/resources" className="text-muted-foreground transition-colors hover:text-foreground">
          Resources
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
                <Link href="/student/dashboard" className="font-headline text-2xl text-primary font-bold">EcoVidya</Link>
            </SheetTitle>
          </SheetHeader>
          <nav className="grid gap-6 text-lg font-medium mt-4">
            <Link href="/student/dashboard" className="hover:text-foreground">
              Dashboard
            </Link>
            <Link href="/student/tasks" className="text-muted-foreground hover:text-foreground">
              Tasks
            </Link>
             <Link href="/student/resources" className="text-muted-foreground hover:text-foreground">
              Resources
            </Link>
            <Link href="/leaderboard" className="text-muted-foreground hover:text-foreground">
              Leaderboard
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      
      <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="hidden items-center gap-4 rounded-full border bg-card px-4 py-1.5 sm:flex">
          <Stat icon={Star} value={student.ecoPoints} label="EP" />
          <Stat icon={Award} value={student.badges.length} label="Badges" />
          <Stat icon={Flame} value={student.streak} label="Day Streak" />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9 border-2 border-primary/50">
                  <AvatarImage src={student.avatarUrl} alt={student.name} />
                  <AvatarFallback>{getInitials(student.name)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{student.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {student.rollNumber}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
             <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-default">
                <div className="flex items-center gap-2">
                    <School className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{student.school}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">Class {student.class}</span>
                </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <div className="flex items-center justify-between px-2 py-1.5">
                <span className="text-sm font-medium">Theme</span>
                <ModeToggle />
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
