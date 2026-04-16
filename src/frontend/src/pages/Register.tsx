import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Eye, EyeOff, Zap } from "lucide-react";
import { useState } from "react";

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

interface TouchedFields {
  name: boolean;
  email: boolean;
  password: boolean;
  confirm: boolean;
}

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [touched, setTouched] = useState<TouchedFields>({
    name: false,
    email: false,
    password: false,
    confirm: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const nameError =
    touched.name && name.trim().length < 2 ? "Full name is required." : "";
  const emailError =
    touched.email && !validateEmail(email)
      ? "Enter a valid email address."
      : "";
  const passwordError =
    touched.password && password.length < 8
      ? "Password must be at least 8 characters."
      : "";
  const confirmError =
    touched.confirm && confirm !== password ? "Passwords do not match." : "";
  const isValid =
    name.trim().length >= 2 &&
    validateEmail(email) &&
    password.length >= 8 &&
    confirm === password &&
    agreed;

  function handleBlur(field: keyof TouchedFields) {
    setTouched((t) => ({ ...t, [field]: true }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true, confirm: true });
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1400);
  }

  if (success) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-background">
        <div className="w-full max-w-md text-center">
          <div
            data-ocid="register.success_state"
            className="bg-card border border-border rounded-2xl shadow-sm p-10"
          >
            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-accent" />
              </div>
            </div>
            <h2 className="text-2xl font-display font-semibold text-foreground mb-2">
              Account Created!
            </h2>
            <p className="text-muted-foreground text-sm mb-7">
              Welcome to Rachanatva,{" "}
              <span className="font-semibold text-foreground">{name}</span>!{" "}
              Your account is ready — start exploring projects.
            </p>
            <Link to="/login">
              <Button
                data-ocid="register.go_to_login_button"
                className="btn-accent w-full h-11 rounded-lg font-semibold"
              >
                Go to Sign In
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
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
              Create Your Account
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Join thousands of developers and students
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Full Name */}
            <div className="space-y-1.5">
              <Label
                htmlFor="reg-name"
                className="text-sm font-medium text-foreground"
              >
                Full Name
              </Label>
              <Input
                id="reg-name"
                data-ocid="register.name_input"
                type="text"
                autoComplete="name"
                placeholder="Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => handleBlur("name")}
                className={cn(
                  "h-11 rounded-lg border-input bg-background text-foreground transition-smooth",
                  "focus-visible:ring-2 focus-visible:ring-primary/50",
                  nameError &&
                    "border-destructive focus-visible:ring-destructive/40",
                )}
              />
              {nameError && (
                <p
                  data-ocid="register.name_field_error"
                  className="text-xs text-destructive mt-1"
                >
                  {nameError}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label
                htmlFor="reg-email"
                className="text-sm font-medium text-foreground"
              >
                Email address
              </Label>
              <Input
                id="reg-email"
                data-ocid="register.email_input"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => handleBlur("email")}
                className={cn(
                  "h-11 rounded-lg border-input bg-background text-foreground transition-smooth",
                  "focus-visible:ring-2 focus-visible:ring-primary/50",
                  emailError &&
                    "border-destructive focus-visible:ring-destructive/40",
                )}
              />
              {emailError && (
                <p
                  data-ocid="register.email_field_error"
                  className="text-xs text-destructive mt-1"
                >
                  {emailError}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label
                htmlFor="reg-password"
                className="text-sm font-medium text-foreground"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="reg-password"
                  data-ocid="register.password_input"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => handleBlur("password")}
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
                  data-ocid="register.password_toggle"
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
                  data-ocid="register.password_field_error"
                  className="text-xs text-destructive mt-1"
                >
                  {passwordError}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <Label
                htmlFor="reg-confirm"
                className="text-sm font-medium text-foreground"
              >
                Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="reg-confirm"
                  data-ocid="register.confirm_password_input"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  onBlur={() => handleBlur("confirm")}
                  className={cn(
                    "h-11 pr-10 rounded-lg border-input bg-background text-foreground transition-smooth",
                    "focus-visible:ring-2 focus-visible:ring-primary/50",
                    confirmError &&
                      "border-destructive focus-visible:ring-destructive/40",
                  )}
                />
                <button
                  type="button"
                  aria-label={
                    showConfirm
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  data-ocid="register.confirm_password_toggle"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {showConfirm ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {confirmError && (
                <p
                  data-ocid="register.confirm_password_field_error"
                  className="text-xs text-destructive mt-1"
                >
                  {confirmError}
                </p>
              )}
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 pt-1">
              <Checkbox
                id="reg-terms"
                data-ocid="register.terms_checkbox"
                checked={agreed}
                onCheckedChange={(v) => setAgreed(!!v)}
                className="mt-0.5 border-input data-[state=checked]:bg-accent data-[state=checked]:border-accent"
              />
              <Label
                htmlFor="reg-terms"
                className="text-sm text-muted-foreground leading-snug cursor-pointer select-none"
              >
                I agree to the{" "}
                <a
                  href="/terms"
                  className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </Label>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              data-ocid="register.submit_button"
              disabled={loading}
              className="w-full h-11 btn-accent text-sm font-semibold rounded-lg shadow-sm mt-1"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-accent-foreground/40 border-t-accent-foreground rounded-full animate-spin" />
                  Creating account…
                </span>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          {/* Login link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              data-ocid="register.login_link"
              className="font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
