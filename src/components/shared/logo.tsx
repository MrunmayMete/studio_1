import Link from 'next/link';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Logo({ className, iconSize = "w-40 h-20" }: { className?: string, iconSize?: string }) {
  return (
    <Link href="/" className={cn("flex items-center justify-center", className)}>
      <div className={cn("relative", iconSize)}>
        <Image src="/logo.jpg" alt="EcoVIdya Logo" width={192} height={96} className="object-contain" />
      </div>
    </Link>
  );
}
