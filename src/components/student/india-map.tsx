
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";

const mapLevels = [
    { id: 1, name: "Delhi", pos: { x: 345, y: 285 }, completed: true },
    { id: 2, name: "Jaipur", pos: { x: 310, y: 335 }, completed: true },
    { id: 3, name: "Gandhinagar", pos: { x: 250, y: 400 }, completed: true },
    { id: 4, name: "Mumbai", pos: { x: 260, y: 500 }, completed: false },
    { id: 5, name: "Bengaluru", pos: { x: 340, y: 640 }, completed: false },
    { id: 6, name: "Chennai", pos: { x: 420, y: 650 }, completed: false },
    { id: 7, name: "Thiruvananthapuram", pos: { x: 335, y: 735 }, completed: false },
    { id: 8, name: "Amaravati", pos: { x: 430, y: 560 }, completed: false },
    { id: 9, name: "Hyderabad", pos: { x: 380, y: 530 }, completed: false },
    { id: 10, name: "Bhubaneswar", pos: { x: 560, y: 470 }, completed: false },
    { id: 11, name: "Kolkata", pos: { x: 620, y: 410 }, completed: false },
    { id: 12, name: "Ranchi", pos: { x: 560, y: 395 }, completed: false },
    { id: 13, name: "Patna", pos: { x: 555, y: 350 }, completed: false },
    { id: 14, name: "Lucknow", pos: { x: 450, y: 325 }, completed: false },
    { id: 15, name: "Bhopal", pos: { x: 360, y: 410 }, completed: false },
    { id: 16, name: "Raipur", pos: { x: 490, y: 450 }, completed: false },
    { id: 17, name: "Shimla", pos: { x: 360, y: 230 }, completed: false },
    { id: 18, name: "Chandigarh", pos: { x: 340, y: 250 }, completed: false },
    { id: 19, name: "Dehradun", pos: { x: 380, y: 255 }, completed: false },
    { id: 20, name: "Itanagar", pos: { x: 730, y: 310 }, completed: false },
    { id: 21, name: "Dispur", pos: { x: 680, y: 330 }, completed: false },
    { id: 22, name: "Shillong", pos: { x: 685, y: 350 }, completed: false },
    { id: 23, name: "Agartala", pos: { x: 690, y: 380 }, completed: false },
    { id: 24, name: "Aizawl", pos: { x: 715, y: 390 }, completed: false },
    { id: 25, name: "Imphal", pos: { x: 740, y: 360 }, completed: false },
    { id: 26, name: "Kohima", pos: { x: 760, y: 340 }, completed: false },
    { id: 27, name: "Gangtok", pos: { x: 630, y: 310 }, completed: false },
    { id: 28, name: "Panaji", pos: { x: 280, y: 590 }, completed: false },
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
                        d="M 345 285 L 310 335 L 250 400 L 260 500 L 340 640 L 420 650 L 335 735 L 430 560 L 380 530 L 490 450 L 560 470 L 620 410 L 560 395 L 555 350 L 450 325 L 360 410 L 340 250 L 360 230 L 380 255 L 450 325 L 555 350 L 630 310 L 680 330 L 730 310 L 760 340 L 740 360 L 715 390 L 690 380 L 685 350 L 280 590 L 260 500"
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
                                <text x={level.pos.x} y={level.pos.y + 32} textAnchor="middle" className="fill-foreground font-bold text-sm pointer-events-none drop-shadow-sm">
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
