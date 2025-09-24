import { OverviewStats } from "@/components/teacher/overview-stats";
import { VerificationQueue } from "@/components/teacher/verification-queue";

export default function TeacherDashboardPage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="flex flex-col gap-8">
                <OverviewStats />
                <VerificationQueue />
            </div>
        </div>
    );
}
