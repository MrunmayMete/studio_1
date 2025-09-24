import Link from 'next/link';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Logo({ className, iconSize = "h-20 w-40", textSize="" }: { className?: string, iconSize?: string, textSize?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <Image src="/logo.jpg" alt="EcoVIdya Logo" width={192} height={96} className={cn(iconSize, "h-auto")} />
    </Link>
  );
}
