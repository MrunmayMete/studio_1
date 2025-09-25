
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";

const mapLevels = [
    { id: 1, name: "Delhi", pos: { x: 345, y: 285 }, completed: true },
    { id: 2, name: "Jaipur", pos: { x: 310, y: 335 }, completed: true },
    { id: 3, name: "Ahmedabad", pos: { x: 250, y: 400 }, completed: true },
    { id: 4, name: "Mumbai", pos: { x: 260, y: 500 }, completed: false },
    { id: 5, name: "Bengaluru", pos: { x: 340, y: 640 }, completed: false },
    { id: 6, name: "Chennai", pos: { x: 420, y: 650 }, completed: false },
    { id: 7, name: "Kolkata", pos: { x: 620, y: 410 }, completed: false },
];

export function IndiaMap() {
    const mapBg = placeholderImages.placeholderImages.find(p => p.id === 'india-map-bg');

    return (
        <Card className="h-full overflow-hidden">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">My Quest Across India</CardTitle>
                <CardDescription>Complete tasks to unlock new locations on your journey!</CardDescription>
            </CardHeader>
            <CardContent className="relative flex h-[500px] items-center justify-center p-0 md:h-[600px]">
                {mapBg && (
                    <Image 
                        src={mapBg.imageUrl} 
                        alt={mapBg.imageHint} 
                        fill
                        className="object-cover opacity-10"
                        data-ai-hint={mapBg.imageHint}
                    />
                )}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 800 800"
                    className="absolute inset-0 h-full w-full"
                >
                    <style>
                        {`
                             @keyframes pulse {
                                0%, 100% {
                                    transform: scale(1);
                                    opacity: 1;
                                }
                                50% {
                                    transform: scale(1.5);
                                    opacity: 0.7;
                                }
                            }
                            .pulse-node {
                                animation: pulse 2s infinite;
                                transform-origin: center;
                            }
                        `}
                    </style>
                    
                    {/* Candy Crush Path */}
                    <path
                        d="M 345 285 C 320 310, 310 325, 310 335 S 250 380, 250 400 S 260 480, 260 500 S 320 620, 340 640 S 400 660, 420 650 S 580 450, 620 410"
                        stroke="hsl(var(--accent) / 0.7)"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray="15 10"
                        strokeLinecap="round"
                    />

                    {mapLevels.map((level) => {
                        return (
                            <g key={level.id} className="cursor-pointer transition-transform hover:scale-110">
                                <circle
                                    cx={level.pos.x}
                                    cy={level.pos.y}
                                    r="14"
                                    fill={level.completed ? "hsl(var(--primary))" : "hsl(var(--muted))"}
                                    stroke="hsl(var(--card))"
                                    strokeWidth="4"
                                    className={cn("transition-all duration-500", !level.completed && "opacity-60")}
                                />
                                {level.completed && (
                                    <circle
                                        cx={level.pos.x}
                                        cy={level.pos.y}
                                        r="14"
                                        fill="transparent"
                                        stroke="hsl(var(--primary))"
                                        strokeWidth="2"
                                        className="pulse-node"
                                    />
                                )}
                                <text x={level.pos.x} y={level.pos.y + 32} textAnchor="middle" className="fill-foreground font-bold text-lg pointer-events-none drop-shadow-sm">
                                    {level.name}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </CardContent>
        </Card>
    );
}
