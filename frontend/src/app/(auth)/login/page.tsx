import AuthHeader from "@/components/auth/auth-header";
import LoginForm from "@/components/auth/login-form";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-background via-green-50/20 to-green-100/30 dark:from-background dark:via-green-950/10 dark:to-green-900/5 flex flex-col">
      <AuthHeader />
      {/** login card */}
      <div className="flex flex-1 items-center justify-center p-4 py-10">
        <div className="w-full max-w-sm">
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 sm:p-7">
            <div>
              <div className="mb-6 text-center">
                <h1 className="text-xl font-bold">Welcome back</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Sign in to your Hishab Khata account
                </p>
              </div>

              <LoginForm />

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  className="font-medium text-green-600 hover:underline"
                  href="/register"
                >
                  Create free account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
