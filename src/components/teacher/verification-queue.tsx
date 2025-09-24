"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { verificationQueue as initialQueue } from "@/lib/mock-data";
import type { EcoTask } from "@/lib/types";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Check, Info, X } from "lucide-react";
import { getInitials } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Textarea } from "../ui/textarea";

function VerificationItem({ task, onApprove, onReject }: { task: EcoTask, onApprove: (id: string) => void, onReject: (id: string) => void }) {
    const [reason, setReason] = useState("");

    return (
        <Card className="overflow-hidden transition-all hover:shadow-md">
            <CardContent className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
                <div className="relative col-span-1 aspect-video w-full overflow-hidden rounded-md md:aspect-square">
                    <Image src={task.imageUrl} alt={task.taskType} fill className="object-cover" data-ai-hint={task.imageHint} />
                </div>
                <div className="col-span-1 flex flex-col justify-between md:col-span-2">
                    <div>
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={task.studentAvatar} />
                                <AvatarFallback>{getInitials(task.studentName)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{task.studentName}</p>
                                <p className="text-sm text-muted-foreground">{task.taskType}</p>
                            </div>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">
                            Submitted {formatDistanceToNow(new Date(task.submittedAt), { addSuffix: true })}
                        </p>
                    </div>
                    <div className="mt-4 flex items-center justify-end gap-2">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline" size="sm" className="bg-red-50 hover:bg-red-100 text-red-600 border-red-200">
                                    <X className="mr-1 h-4 w-4" /> Reject
                                </Button>
                            </AlertDialogTrigger>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Reject Submission?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Optionally provide a reason for rejection. This will be sent to the student.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <Textarea placeholder="E.g., Photo is unclear, please resubmit." value={reason} onChange={(e) => setReason(e.target.value)} />
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => onReject(task.id)} className="bg-destructive hover:bg-destructive/90">Confirm Reject</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                        <Button size="sm" onClick={() => onApprove(task.id)}>
                            <Check className="mr-1 h-4 w-4" /> Approve
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export function VerificationQueue() {
    const [queue, setQueue] = useState<EcoTask[]>(initialQueue);
    const { toast } = useToast();

    const handleApprove = (id: string) => {
        setQueue(prev => prev.filter(task => task.id !== id));
        toast({
            title: "Task Approved!",
            description: "Student has been awarded +5 EP. You've earned 5 EP!",
        });
    }

    const handleReject = (id: string) => {
        setQueue(prev => prev.filter(task => task.id !== id));
        toast({
            variant: "destructive",
            title: "Task Rejected",
            description: "The student has been notified.",
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Verification Queue</CardTitle>
                <CardDescription>Approve or reject student submissions. You earn 5 EP for each verification.</CardDescription>
            </CardHeader>
            <CardContent>
                {queue.length > 0 ? (
                    <div className="space-y-4">
                        {queue.map(task => (
                            <VerificationItem key={task.id} task={task} onApprove={handleApprove} onReject={handleReject} />
                        ))}
                    </div>
                ) : (
                    <div className="flex h-[200px] flex-col items-center justify-center rounded-md border-2 border-dashed">
                        <Info className="mb-2 h-8 w-8 text-muted-foreground" />
                        <p className="text-muted-foreground">The verification queue is empty!</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
