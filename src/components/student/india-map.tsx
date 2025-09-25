
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";
import { Star } from "lucide-react";
import { students } from "@/lib/mock-data";

const mapLevels = [
    { id: 1, name: "Itanagar", pos: { x: 880, y: 320 }, completed: true },
    { id: 2, name: "Kohima", pos: { x: 910, y: 355 }, completed: false },
    { id: 3, name: "Imphal", pos: { x: 890, y: 380 }, completed: false },
    { id: 4, name: "Aizawl", pos: { x: 865, y: 410 }, completed: false },
    { id: 5, name: "Agartala", pos: { x: 840, y: 400 }, completed: false },
    { id: 6, name: "Shillong", pos: { x: 835, y: 370 }, completed: false },
    { id: 7, name: "Dispur", pos: { x: 830, y: 340 }, completed: false },
    { id: 8, name: "Gangtok", pos: { x: 770, y: 310 }, completed: false },
    { id: 9, name: "Kolkata", pos: { x: 760, y: 440 }, completed: false },
    { id: 10, name: "Bhubaneswar", pos: { x: 700, y: 500 }, completed: false },
    { id: 11, name: "Ranchi", pos: { x: 690, y: 415 }, completed: false },
    { id: 12, name: "Patna", pos: { x: 685, y: 370 }, completed: false },
    { id: 13, name: "Lucknow", pos: { x: 580, y: 335 }, completed: false },
    { id: 14, name: "Raipur", pos: { x: 620, y: 480 }, completed: false },
    { id: 15, name: "Bhopal", pos: { x: 490, y: 420 }, completed: false },
    { id: 16, name: "Hyderabad", pos: { x: 510, y: 560 }, completed: false },
    { id: 17, name: "Amaravati", pos: { x: 560, y: 590 }, completed: false },
    { id: 18, name: "Chennai", pos: { x: 550, y: 680 }, completed: false },
    { id: 19, "name": "Thiruvananthapuram", pos: { x: 490, y: 775 }, completed: false },
    { id: 20, name: "Bengaluru", pos: { x: 470, y: 670 }, completed: false },
    { id: 21, name: "Panaji", pos: { x: 410, y: 610 }, completed: false },
    { id: 22, name: "Mumbai", pos: { x: 390, y: 520 }, completed: false },
    { id: 23, name: "Gandhinagar", pos: { x: 380, y: 410 }, completed: false },
    { id: 24, name: "Jaipur", pos: { x: 440, y: 345 }, completed: false },
    { id: 25, name: "Delhi", pos: { x: 475, y: 295 }, completed: false },
    { id: 26, name: "Dehradun", pos: { x: 510, y: 265 }, completed: false },
    { id: 27, name: "Chandigarh", pos: { x: 470, y: 250 }, completed: false },
    { id: 28, name: "Shimla", pos: { x: 490, y: 230 }, completed: false },
];

const student = students[0];

export function IndiaMap() {
    const mapBg = placeholderImages.placeholderImages.find(p => p.id === 'india-map-bg');

    const lastCompletedIndex = mapLevels.findLastIndex(level => level.completed);
    const nextLevel = lastCompletedIndex < mapLevels.length - 1 ? mapLevels[lastCompletedIndex + 1] : null;
    const pointsNeeded = nextLevel ? (lastCompletedIndex + 1) * 20 - student.ecoPoints : 0;
    
    return (
        <Card className="h-full overflow-hidden">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">My Quest Across India</CardTitle>
                 {nextLevel ? (
                    <CardDescription>
                        You need {pointsNeeded > 0 ? pointsNeeded : 0} more Eco Points to unlock {nextLevel.name}!
                    </CardDescription>
                ) : (
                    <CardDescription>You have completed your quest across India. Congratulations!</CardDescription>
                )}
            </CardHeader>
            <CardContent className="relative flex h-[500px] items-center justify-center p-0 md:h-[600px] lg:h-[700px]">
                {mapBg && (
                    <Image 
                        src={mapBg.imageUrl} 
                        alt={mapBg.imageHint} 
                        fill
                        className="object-contain opacity-20"
                        data-ai-hint={mapBg.imageHint}
                    />
                )}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1000 800"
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
                    
                    <path
                        d="M 880 320 L 910 355 L 890 380 L 865 410 L 840 400 L 835 370 L 830 340 L 770 310 L 760 440 L 700 500 L 690 415 L 685 370 L 580 335 L 620 480 L 490 420 L 510 560 L 560 590 L 550 680 L 490 775 L 470 670 L 410 610 L 390 520 L 380 410 L 440 345 L 475 295 L 510 265 L 470 250 L 490 230"
                        stroke="hsl(var(--accent) / 0.7)"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray="15 10"
                        strokeLinecap="round"
                    />

                    {mapLevels.map((level) => {
                        const isUnlocked = level.completed || student.ecoPoints >= level.id * 20;
                        const isNext = nextLevel && level.id === nextLevel.id;

                        return (
                            <g key={level.id} className="cursor-pointer transition-transform hover:scale-110">
                                <circle
                                    cx={level.pos.x}
                                    cy={level.pos.y}
                                    r="14"
                                    fill={isUnlocked ? "hsl(var(--primary))" : "hsl(var(--muted))"}
                                    stroke="hsl(var(--card))"
                                    strokeWidth="4"
                                    className={cn("transition-all duration-500", !isUnlocked && "opacity-60")}
                                />
                                {(isUnlocked || isNext) && (
                                    <circle
                                        cx={level.pos.x}
                                        cy={level.pos.y}
                                        r="14"
                                        fill="transparent"
                                        stroke={isNext ? "hsl(var(--accent))" : "hsl(var(--primary))"}
                                        strokeWidth="2"
                                        className={cn({"pulse-node": isNext})}
                                    />
                                )}
                                <text x={level.pos.x} y={level.pos.y + 32} textAnchor="middle" className="fill-foreground font-bold text-xs pointer-events-none drop-shadow-sm">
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
