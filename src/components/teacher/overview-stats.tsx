import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Recycle, Star, TreePine, Users } from "lucide-react";

const StatCard = ({ icon: Icon, value, label, description }: { icon: React.ElementType, value: string, label: string, description: string }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{label}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
)

export function OverviewStats() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Class Overview</CardTitle>
                <CardDescription>Aggregate statistics for your class.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard icon={Users} label="Total Students" value="34" description="in 8th Grade" />
                <StatCard icon={Star} label="Total Eco Points" value="4,520" description="+210 this week" />
                <StatCard icon={TreePine} label="Trees Planted" value="128" description="Collective effort" />
                <StatCard icon={Droplets} label="Water Saved" value="3,200 L" description="From leaky tap reports" />
            </CardContent>
        </Card>
    );
}
