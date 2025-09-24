import Link from 'next/link';
import { cn } from '@/lib/utils';

const EcoVidyaLogo = ({ className }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 456 123"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="EcoVidya Logo"
        preserveAspectRatio="xMidYMid meet"
    >
        <path d="M110.831 6.5C110.831 15.3333 103.958 33 85.3311 33C66.7041 33 58.3311 15.3333 58.3311 6.5C58.3311 -2.33333 66.7041 1.08333 85.3311 1C103.958 0.916667 110.831 -2.33333 110.831 6.5Z" fill="#B7D3A6"/>
        <path d="M85.3311 33L86.8311 35.5C86.8311 35.5 73.8311 41 70.3311 47C66.8311 53 71.8311 59 71.8311 59L82.3311 54L85.3311 33Z" fill="#71A866"/>
        <path d="M85.3311 33L82.3311 35.5C82.3311 35.5 95.3311 41 98.8311 47C102.331 53 97.3311 59 97.3311 59L86.8311 54L85.3311 33Z" fill="#71A866"/>
        <path d="M71.8311 59L68.8311 63C68.8311 63 62.3311 73.5 64.3311 79.5C66.3311 85.5 76.3311 83.5 76.3311 83.5L78.3311 70.5L71.8311 59Z" fill="#4B894A"/>
        <path d="M97.3311 59L100.331 63C100.331 63 106.831 73.5 104.831 79.5C102.831 85.5 92.8311 83.5 92.8311 83.5L90.8311 70.5L97.3311 59Z" fill="#4B894A"/>
        <path d="M85.3311 48.5L86.8311 50.5C86.8311 50.5 76.8311 61.5 78.3311 65.5C79.8311 69.5 87.8311 69 87.8311 69L85.3311 48.5Z" fill="#71A866"/>
        <path d="M85.3311 48.5L82.3311 50.5C82.3311 50.5 92.3311 61.5 90.8311 65.5C89.3311 69.5 81.3311 69 81.3311 69L85.3311 48.5Z" fill="#71A866"/>
        <ellipse cx="64.3311" cy="79.5" rx="5.5" ry="6" fill="#4B894A"/>
        <ellipse cx="104.331" cy="79.5" rx="5.5" ry="6" fill="#4B894A"/>
        <ellipse cx="76.3311" cy="83.5" rx="6" ry="5.5" fill="#4B894A"/>
        <ellipse cx="92.8311" cy="83.5" rx="6" ry="5.5" fill="#4B894A"/>
        <path d="M84.8311 96.5L85.3311 81L86.8311 96.5H84.8311Z" fill="#543324"/>
        <path d="M85.3311 93.5V81" stroke="#3E2723"/>
        <path d="M85.3311 86C85.3311 86 76.8311 90 76.8311 93.5C76.8311 97 85.3311 96.5 85.3311 96.5" stroke="#543324"/>
        <path d="M85.3311 86C85.3311 86 93.8311 90 93.8311 93.5C93.8311 97 85.3311 96.5 85.3311 96.5" stroke="#543324"/>
        <path d="M85.3311 122.5C85.3311 122.5 52.8311 122.5 52.8311 117.5C52.8311 112.5 85.3311 112.5 85.3311 112.5" stroke="#8DC37C" strokeWidth="2"/>
        <path d="M85.3311 122.5C85.3311 122.5 117.831 122.5 117.831 117.5C117.831 112.5 85.3311 112.5 85.3311 112.5" stroke="#8DC37C" strokeWidth="2"/>
        <path d="M85.3311 112.5V96.5" stroke="#543324"/>
        <path d="M228.331 43.5V85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M228.331 43.5H202.831V85.5H228.331" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M228.331 64.5H202.831" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M260.331 43.5C260.331 43.5 245.831 43.5 245.831 54.5C245.831 65.5 260.331 65.5 260.331 65.5V85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M260.331 65.5C260.331 65.5 245.831 65.5 245.831 76C245.831 86.5 260.331 85.5 260.331 85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M281.331 43.5L281.331 85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M281.331 43.5C281.331 43.5 293.331 43.5 293.331 51C293.331 58.5 281.331 64.5 281.331 64.5L295.831 85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M312.331 85.5V43.5L331.331 64.5L350.331 43.5V85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M367.831 43.5V85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M367.831 64.5L383.831 43.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M367.831 64.5L383.831 85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M428.331 43.5L409.331 85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M409.331 43.5L428.331 85.5" stroke="#4C8A4A" strokeWidth="3"/>
        <path d="M437.831 85.5V43.5H455.831L446.831 64.5L455.831 85.5" stroke="#4C8A4A" strokeWidth="3"/>
    </svg>
);


export function Logo({ className, iconSize = "h-20 w-40", textSize="" }: { className?: string, iconSize?: string, textSize?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <EcoVidyaLogo className={cn(iconSize)} />
    </Link>
  );
}
