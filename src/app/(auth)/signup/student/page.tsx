import { StudentSignupForm } from "@/components/auth/student-signup-form";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentSignupPage() {
    return (
        <>
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl">Student Sign Up</CardTitle>
                <CardDescription>Start your journey as a Green Guardian!</CardDescription>
            </CardHeader>
            <StudentSignupForm />
        </>
    );
}
