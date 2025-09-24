import { TeacherLoginForm } from "@/components/auth/teacher-login-form";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function TeacherLoginPage() {
    return (
        <>
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl">Teacher Login</CardTitle>
                <CardDescription>Let's inspire the next generation.</CardDescription>
            </CardHeader>
            <TeacherLoginForm />
        </>
    );
}
