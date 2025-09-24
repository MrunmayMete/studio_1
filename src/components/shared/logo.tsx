import Link from 'next/link';
import { cn } from '@/lib/utils';

const EcoVidyaLogo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 200 120"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="EcoVidya Logo"
  >
    <style>
      {`
        .tree-trunk { fill: #8B4513; }
        .tree-leaves { fill: #6B8E23; }
        .children { fill: #003366; }
        .eco-text { fill: #32CD32; font-family: Alegreya, serif; font-weight: 700; font-size: 24px; }
        .vidya-text { fill: #003366; font-family: Alegreya, serif; font-weight: 700; font-size: 24px; }
      `}
    </style>
    
    {/* Tree */}
    <path className="tree-trunk" d="M100 40 Q 98 50, 90 60 L 95 75 L 105 75 L 110 60 Q 102 50, 100 40" />
    <path className="tree-trunk" d="M100,55 C90,65 85,75 85,75" />
    <path className="tree-trunk" d="M100,55 C110,65 115,75 115,75" />

    {/* Leaves */}
    <ellipse cx="100" cy="30" rx="40" ry="25" className="tree-leaves" />
    <circle cx="80" cy="25" r="8" className="tree-leaves" />
    <circle cx="120" cy="25" r="8" className="tree-leaves" />
    <circle cx="90" cy="15" r="7" className="tree-leaves" />
    <circle cx="110" cy="15" r="7" className="tree-leaves" />
    <circle cx="100" cy="8" r="6" className="tree-leaves" />
    <circle cx="70" cy="35" r="8" className="tree-leaves" />
    <circle cx="130" cy="35" r="8" className="tree-leaves" />
    <circle cx="85" cy="45" r="7" className="tree-leaves" />
    <circle cx="115" cy="45" r="7" className="tree-leaves" />
     <path d="M100 30 C 80 10, 70 30, 80 45" className="tree-leaves" />
    <path d="M100 30 C 120 10, 130 30, 120 45" className="tree-leaves" />

    
    {/* Children */}
    <g className="children">
      {/* Girl */}
      <circle cx="80" cy="65" r="7" />
      <path d="M78 72 C 75 80, 75 90, 80 95 L 85 90 C 85 85, 82 80, 82 72 Z" />
      <path d="M73,63 a3,3 0 0,1 5,-2 l2,4 a3,3 0 0,1 -5,2 Z" />
      <rect x="76" y="80" width="8" height="6" rx="1" transform="rotate(-15 80 83)" />

      {/* Boy */}
      <circle cx="120" cy="65" r="7" />
      <path d="M118 72 C 115 80, 115 90, 120 95 L 125 90 C 125 85, 122 80, 122 72 Z" />
      <rect x="116" y="80" width="8" height="6" rx="1" transform="rotate(15 120 83)" />
    </g>

    {/* Text */}
    <text x="45" y="115" className="eco-text">Eco</text>
    <text x="90" y="115" className="vidya-text">Vidya</text>
  </svg>
);


export function Logo({ className, iconSize = "h-20 w-40", textSize="" }: { className?: string, iconSize?: string, textSize?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <EcoVidyaLogo className={cn(iconSize)} />
    </Link>
  );
}
