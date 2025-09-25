import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Leaf, Recycle, Wrench } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const availableTasks = [
  { name: "Tree Plantation", icon: Leaf, points: 15, description: "Plant a sapling in your community." },
  { name: "Report Leaky Tap", icon: Wrench, points: 10, description: "Find and report a leaky tap." },
  { name: "Segregate Waste", icon: Recycle, points: 5, description: "Properly segregate waste for 3 days." },
];

const completedTasks = [
    { name: "Tree Plantation", icon: Leaf, points: 15, status: "Approved" },
    { name: "Report Garbage", icon: Recycle, points: 10, status: "Pending" },
];


export default function TasksPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-4xl">Tasks</CardTitle>
                <CardDescription>Complete tasks to earn Eco Points and help the environment!</CardDescription>
            </CardHeader>
            <CardContent>
                 <Tabs defaultValue="available">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="available">Available Tasks</TabsTrigger>
                        <TabsTrigger value="completed">My Submissions</TabsTrigger>
                    </TabsList>
                    <TabsContent value="available" className="mt-4 space-y-4">
                        {availableTasks.map(task => (
                            <Card key={task.name} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4">
                                <div className="flex items-center gap-4">
                                    <task.icon className="h-8 w-8 text-primary" />
                                    <div>
                                        <h3 className="font-bold">{task.name}</h3>
                                        <p className="text-sm text-muted-foreground">{task.description}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                    <div className="font-bold text-primary text-lg whitespace-nowrap">+{task.points} EP</div>
                                    <Button asChild className="w-full sm:w-auto">
                                        <Link href="/student/dashboard">Start Task</Link>
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </TabsContent>
                     <TabsContent value="completed" className="mt-4 space-y-4">
                        {completedTasks.map(task => (
                            <Card key={task.name} className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-4">
                                    <task.icon className="h-8 w-8 text-muted-foreground" />
                                    <div>
                                        <h3 className="font-bold">{task.name}</h3>
                                        <p className="text-sm text-muted-foreground">You earned {task.points} points.</p>
                                    </div>
                                </div>
                                 <Badge variant={task.status === 'Approved' ? 'default' : 'secondary'} className="flex items-center gap-1">
                                    {task.status === 'Approved' ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                                    {task.status}
                                </Badge>
                            </Card>
                        ))}
                    </TabsContent>
                 </Tabs>
            </CardContent>
        </Card>
    </div>
  );
}
