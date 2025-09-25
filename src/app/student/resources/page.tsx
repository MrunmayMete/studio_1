
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, HelpCircle, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const resources = [
  {
    title: "The Importance of Recycling",
    type: "Video",
    icon: Video,
    duration: "5 min",
    points: 5,
    thumbnail: "https://picsum.photos/seed/resource1/600/400",
    imageHint: "recycling animation",
    topic: "The Importance of Recycling",
  },
  {
    title: "Water Conservation 101",
    type: "Article",
    icon: BookOpen,
    duration: "10 min read",
    points: 5,
    thumbnail: "https://picsum.photos/seed/resource2/600/400",
    imageHint: "water drop",
    topic: "Water Conservation",
  },
  {
    title: "Quiz: Know Your Waste",
    type: "Quiz",
    icon: HelpCircle,
    duration: "5 Questions",
    points: 10,
    thumbnail: "https://picsum.photos/seed/resource3/600/400",
    imageHint: "question mark",
    topic: "Waste Management"
  },
  {
    title: "Quiz: Forest Ecosystems",
    type: "Quiz",
    icon: HelpCircle,
    duration: "5 Questions",
    points: 10,
    thumbnail: "https://picsum.photos/seed/resource4/600/400",
    imageHint: "forest wildlife",
    topic: "Forest Ecosystems"
  }
];

export default function ResourcesPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-4xl">Learning Resources</CardTitle>
          <CardDescription>Expand your knowledge and earn Eco Points by completing these resources.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <Card key={resource.title} className="flex flex-col overflow-hidden">
                <div className="relative aspect-video w-full">
                    <Image src={resource.thumbnail} alt={resource.title} fill className="object-cover" data-ai-hint={resource.imageHint} />
                    <div className="absolute bottom-2 right-2 rounded-full bg-primary/80 px-3 py-1 text-xs font-bold text-primary-foreground">
                        +{resource.points} EP
                    </div>
                </div>
              <CardHeader>
                <CardTitle className="text-lg">{resource.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-2">
                    <resource.icon className="h-4 w-4" />
                    <span>{resource.type}</span>
                    <span className="text-muted-foreground">&middot;</span>
                    <span className="text-muted-foreground">{resource.duration}</span>
                </CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button className="w-full" asChild>
                  {resource.type === 'Quiz' ? (
                     <Link href={`/student/quiz/${encodeURIComponent(resource.topic)}`}>Start Quiz</Link>
                  ) : resource.type === 'Article' ? (
                     <Link href={`/student/article/${encodeURIComponent(resource.topic)}`}>Read Article</Link>
                  ) : (
                    <Link href="#">View Resource</Link>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
