"use client";

import { useState, useEffect } from 'react';
import { ImpactDashboard } from "@/components/student/impact-dashboard";
import { IndiaMap } from "@/components/student/india-map";
import { TaskPopup } from "@/components/student/task-popup";
import { TimelineFeed } from "@/components/student/timeline-feed";

export default function StudentDashboardPage() {
  const [showTaskPopup, setShowTaskPopup] = useState(false);

  useEffect(() => {
    // In a real app, this would be based on user data (e.g., if tasks array is empty).
    // For this prototype, we use localStorage to show it only on the first visit per session.
    const hasVisited = sessionStorage.getItem('ecovidya_visited');
    if (!hasVisited) {
      setShowTaskPopup(true);
      sessionStorage.setItem('ecovidya_visited', 'true');
    }
  }, []);

  return (
    <div className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <IndiaMap />
            </div>
            <div className="flex flex-col gap-8">
                <ImpactDashboard />
                <TimelineFeed />
            </div>
        </div>
        <TaskPopup open={showTaskPopup} onOpenChange={setShowTaskPopup} />
    </div>
  );
}
