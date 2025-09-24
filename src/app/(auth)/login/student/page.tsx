import { StudentLoginForm } from "@/components/auth/student-login-form";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentLoginPage() {
    return (
        <>
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl">Student Login</CardTitle>
                <CardDescription>Welcome back, Green Guardian!</CardDescription>
            </CardHeader>
            <StudentLoginForm />
        </>
    );
}
