import { TeacherHeader } from "@/components/teacher/header";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <TeacherHeader />
      <main className="flex-1 bg-muted/40">{children}</main>
    </div>
  );
}
