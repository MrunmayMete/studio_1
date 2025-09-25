"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/utils";
import { LogOut, Menu, Star, School, User } from "lucide-react";
import Link from "next/link";
import { teachers } from "@/lib/mock-data";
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
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                <Avatar className="h-9 w-9 border-2 border-primary/50">
                    <AvatarImage src={teacher.avatarUrl} alt={teacher.name} />
                    <AvatarFallback>{getInitials(teacher.name)}</AvatarFallback>
                </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{teacher.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {teacher.teacherId}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
             <DropdownMenuItem className="flex items-start gap-2 cursor-default">
                <School className="w-4 h-4 mt-1 text-muted-foreground" />
                <span className="text-sm">{teacher.school}</span>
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
