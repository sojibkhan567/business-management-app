"use client";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      // login() calls POST /auth/login (backend sets the access_token +
      // refresh_token httpOnly cookies) then refetches /auth/me for us.
      await login(form.email, form.password);
      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Login failed. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <>
      <form className="space-y-4" onSubmit={handleSubmit}>
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <div className="space-y-1.5">
          <FieldLabel htmlFor="input-field-email">Email Address</FieldLabel>
          <Input
            className="h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40"
            id="input-field-email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="input-field-password">Password</FieldLabel>
            <Link
              className="text-xs text-green-600 hover:underline"
              href="/forgot-password"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="input-field-password"
              name="password"
              className="h-9 rounded-md"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
        <Button
          size="default"
          type="submit"
          variant="default"
          disabled={submitting}
          className="w-full h-9 rounded-md px-3 bg-green-600 text-white hover:bg-green-700"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
      {/** instant login button */}
      <div className="mt-5 rounded-md border border-dashed p-3">
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Demo accounts — click to log in instantly
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            className="flex items-start gap-2 rounded-md border p-2 text-left transition-colors hover:border-green-500 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-green-950/30"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold">App Owner</span>
              <span className="block truncate text-[11px] text-muted-foreground">
                super@admin.com
              </span>
              <span className="block text-[11px] text-muted-foreground">
                Platform console (Super Admin)
              </span>
            </span>
          </button>
          <button
            type="button"
            className="flex items-start gap-2 rounded-md border p-2 text-left transition-colors hover:border-green-500 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-green-950/30"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold">
                Business Owner
              </span>
              <span className="block truncate text-[11px] text-muted-foreground">
                admin@admin.com
              </span>
              <span className="block text-[11px] text-muted-foreground">
                Full management dashboard
              </span>
            </span>
          </button>
          <button
            type="button"
            className="flex items-start gap-2 rounded-md border p-2 text-left transition-colors hover:border-green-500 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-green-950/30"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold">Manager</span>
              <span className="block truncate text-[11px] text-muted-foreground">
                manager@example.com
              </span>
              <span className="block text-[11px] text-muted-foreground">
                Dashboard without settings/billing
              </span>
            </span>
          </button>
          <button
            type="button"
            className="flex items-start gap-2 rounded-md border p-2 text-left transition-colors hover:border-green-500 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-green-950/30"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold">Employee</span>
              <span className="block truncate text-[11px] text-muted-foreground">
                employee@example.com
              </span>
              <span className="block text-[11px] text-muted-foreground">
                Self-service employee portal
              </span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
