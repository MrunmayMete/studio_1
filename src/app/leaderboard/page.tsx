import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LeaderboardTable } from "@/components/shared/leaderboard-table";
import { students, teachers } from "@/lib/mock-data";

export default function LeaderboardPage() {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline text-4xl">Leaderboard</CardTitle>
            <CardDescription>See who's leading the charge in the Green Guardian Quest!</CardDescription>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="students" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="students">Students</TabsTrigger>
                    <TabsTrigger value="teachers">Teachers</TabsTrigger>
                </TabsList>
                <TabsContent value="students">
                    <LeaderboardTable data={students} />
                </TabsContent>
                <TabsContent value="teachers">
                    <LeaderboardTable data={teachers} />
                </TabsContent>
            </Tabs>
        </CardContent>
    </Card>
  );
}
