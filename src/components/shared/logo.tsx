import { Sprout } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className, iconSize = "h-8 w-8", textSize = "text-3xl" }: { className?: string, iconSize?: string, textSize?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-primary", className)}>
      <Sprout className={cn(iconSize)} />
      <span className={cn("font-headline font-bold", textSize)}>EcoVidya</span>
    </Link>
  );
}
