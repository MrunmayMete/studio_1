import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Recycle, TreePine } from "lucide-react";

const StatCard = ({ icon: Icon, value, label, colorClass }: { icon: React.ElementType, value: string, label: string, colorClass: string }) => (
    <div className={`flex items-center gap-4 rounded-lg p-4 ${colorClass}`}>
        <Icon className="h-8 w-8 text-white" />
        <div>
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-sm text-white/80">{label}</div>
        </div>
    </div>
)

export function ImpactDashboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">My Impact</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <StatCard icon={Droplets} value="150 L" label="Water Saved" colorClass="bg-blue-500" />
        <StatCard icon={Recycle} value="25 kg" label="Waste Reduced" colorClass="bg-green-500" />
        <StatCard icon={TreePine} value="5" label="Trees Planted" colorClass="bg-emerald-600" />
      </CardContent>
    </Card>
  );
}
