import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { students } from "@/lib/mock-data";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { TimelinePost } from "@/lib/types";

const student = students[0];

function TimelinePostCard({ post }: { post: TimelinePost }) {
    return (
        <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-3 p-4">
                <div className="flex flex-col">
                    <CardTitle className="text-base">{post.taskType}</CardTitle>
                    <CardDescription className="text-xs">{post.date}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="relative aspect-square w-full">
                    <Image src={post.imageUrl} alt={post.caption} fill className="object-cover" data-ai-hint={post.imageHint} />
                </div>
                <p className="p-4 text-sm">{post.caption}</p>
            </CardContent>
        </Card>
    )
}

export function TimelineFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">My Eco-Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        {student.timeline.length > 0 ? (
            <ScrollArea className="h-[400px] w-full pr-4">
                <div className="space-y-4">
                    {student.timeline.map(post => (
                        <TimelinePostCard key={post.id} post={post} />
                    ))}
                </div>
            </ScrollArea>
        ) : (
            <div className="flex h-[200px] flex-col items-center justify-center rounded-md border-2 border-dashed">
                <p className="text-muted-foreground">Your approved tasks will appear here!</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
