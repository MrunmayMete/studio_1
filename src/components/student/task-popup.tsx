"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Recycle, Wrench } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "../ui/input";

const tasks = [
  { name: "Tree Plantation", icon: Leaf },
  { name: "Report Leaky Tap", icon: Wrench },
  { name: "Report Garbage", icon: Recycle },
];

export function TaskPopup({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!selectedTask || !file) {
        toast({
            variant: "destructive",
            title: "Incomplete Submission",
            description: "Please select a task and upload a photo.",
        });
        return;
    }
    
    // Mock submission
    console.log("Submitting task:", selectedTask, "with file:", file.name);

    toast({
        title: "Task Submitted!",
        description: `You've earned 5 Eco Points! More points upon teacher approval.`,
    });

    // Reset state and close dialog
    setSelectedTask(null);
    setFile(null);
    onOpenChange(false);
  };

  const handleTaskSelect = (taskName: string) => {
    setSelectedTask(taskName);
    setFile(null);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Start a New Quest!</DialogTitle>
          <DialogDescription>
            Choose an eco-action to complete and earn your first points.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-3">
          {tasks.map((task) => (
            <Card
              key={task.name}
              className={`cursor-pointer transition-all ${
                selectedTask === task.name
                  ? "border-primary ring-2 ring-primary"
                  : "hover:shadow-md"
              }`}
              onClick={() => handleTaskSelect(task.name)}
            >
              <CardContent className="flex flex-col items-center justify-center gap-2 p-4">
                <task.icon className="h-8 w-8 text-primary" />
                <span className="text-center text-sm font-medium">{task.name}</span>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {selectedTask && (
             <div className="space-y-2">
                <label htmlFor="photo-upload" className="text-sm font-medium">Upload Photo Proof</label>
                <Input id="photo-upload" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                {file && <p className="text-xs text-muted-foreground">Selected: {file.name}</p>}
            </div>
        )}

        <DialogFooter>
          <Button type="button" onClick={handleSubmit} disabled={!selectedTask || !file}>Submit Task</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
