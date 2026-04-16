import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Eye, EyeOff, Shield, Zap } from "lucide-react";
import { useState } from "react";

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const emailError =
    touched.email && !validateEmail(email)
      ? "Enter a valid email address."
      : "";
  const passwordError =
    touched.password && password.length < 6
      ? "Password must be at least 6 characters."
      : "";
  const isValid = validateEmail(email) && password.length >= 6;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!isValid) return;
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      setError("Invalid email or password. Please try again.");
    }, 1200);
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-background">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-lg gradient-hero flex items-center justify-center shadow-md">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-display font-bold text-foreground tracking-tight">
            Rachanatva
          </span>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl shadow-sm p-8">
          {/* Heading */}
          <div className="text-center mb-7">
            <h1 className="text-2xl font-display font-semibold text-foreground">
              Welcome Back
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in to access your projects
            </p>
          </div>

          {/* Global error */}
          {error && (
            <div
              data-ocid="login.error_state"
              className="mb-5 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive font-medium"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <Label
                htmlFor="login-email"
                className="text-sm font-medium text-foreground"
              >
                Email address
              </Label>
              <Input
                id="login-email"
                data-ocid="login.email_input"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                className={cn(
                  "h-11 rounded-lg border-input bg-background text-foreground transition-smooth",
                  "focus-visible:ring-2 focus-visible:ring-primary/50",
                  emailError &&
                    "border-destructive focus-visible:ring-destructive/40",
                )}
              />
              {emailError && (
                <p
                  data-ocid="login.email_field_error"
                  className="text-xs text-destructive mt-1"
                >
                  {emailError}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="login-password"
                  className="text-sm font-medium text-foreground"
                >
                  Password
                </Label>
                <a
                  href="/login"
                  data-ocid="login.forgot_password_link"
                  className="text-xs text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Input
                  id="login-password"
                  data-ocid="login.password_input"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  className={cn(
                    "h-11 pr-10 rounded-lg border-input bg-background text-foreground transition-smooth",
                    "focus-visible:ring-2 focus-visible:ring-primary/50",
                    passwordError &&
                      "border-destructive focus-visible:ring-destructive/40",
                  )}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  data-ocid="login.password_toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {passwordError && (
                <p
                  data-ocid="login.password_field_error"
                  className="text-xs text-destructive mt-1"
                >
                  {passwordError}
                </p>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              data-ocid="login.submit_button"
              disabled={loading}
              className="w-full h-11 btn-accent text-sm font-semibold rounded-lg shadow-sm"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-accent-foreground/40 border-t-accent-foreground rounded-full animate-spin" />
                  Signing in…
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-3 text-muted-foreground tracking-wide">
                or
              </span>
            </div>
          </div>

          {/* Internet Identity */}
          <Button
            variant="outline"
            data-ocid="login.internet_identity_button"
            className="w-full h-11 rounded-lg border-border text-foreground font-medium gap-2 hover:bg-secondary transition-smooth"
          >
            <Shield className="w-4 h-4 text-primary" />
            Continue with Internet Identity
          </Button>

          {/* Register link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              data-ocid="login.register_link"
              className="font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
