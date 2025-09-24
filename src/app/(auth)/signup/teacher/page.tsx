import { TeacherSignupForm } from "@/components/auth/teacher-signup-form";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TeacherSignupPage() {
    return (
        <>
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl">Teacher Sign Up</CardTitle>
                <CardDescription>Guide the Green Guardians of tomorrow.</CardDescription>
            </CardHeader>
            <TeacherSignupForm />
        </>
    );
}
