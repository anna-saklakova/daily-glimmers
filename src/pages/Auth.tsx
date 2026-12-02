import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, Loader2, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PrivacyPolicyContent, TermsOfServiceContent } from "@/components/LegalContent";
import { isPasswordValid } from "@/lib/password-validation";
import PasswordHints from "@/components/PasswordHints";

const Auth = () => {
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [showTermsDialog, setShowTermsDialog] = useState(false);
  const [showPrivacyDialog, setShowPrivacyDialog] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const { toast } = useToast();

  const validateEmail = (value: string): string | undefined => {
    if (!value.trim()) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Please enter a valid email address.";
    return undefined;
  };

  const validatePassword = (value: string): string | undefined => {
    if (!value) return "Password is required.";
    return undefined;
  };

  const validateAll = (): boolean => {
    const errors: { email?: string; password?: string } = {};
    errors.email = validateEmail(email);
    if (mode !== "forgot") errors.password = validatePassword(password);
    setFieldErrors(errors);
    setTouched({ email: true, password: true });
    return !errors.email && !errors.password;
  };

  const handleGoogleSignIn = async () => {
    const { error } = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (error) {
      toast({ title: "Error", description: error.message });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!validateAll()) return;

    setLoading(true);

    try {
      if (mode === "forgot") {
        // Check if user exists and has a password before sending reset
        const { data: eligibility, error: fnError } = await supabase.functions.invoke("check-reset-eligibility", {
          body: { email },
        });

        if (fnError || eligibility?.error) {
          const msg = eligibility?.error || fnError?.message || "";
          if (msg.includes("Too many requests")) {
            toast({ title: "Slow down", description: "Too many attempts. Please wait a few minutes." });
          } else {
            toast({ title: "Error", description: "Something went wrong. Please try again." });
          }
          setLoading(false);
          return;
        }

        if (eligibility?.reason === "no_password") {
          toast({
            title: "No password set",
            description: "This account doesn't have a password. Try signing in with a different method.",
          });
          setLoading(false);
          return;
        }

        // For "not_found" or "eligible" — proceed normally (don't reveal if user exists)
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast({
          title: "Check your email",
          description: "If an account with this email exists, we sent you a reset link.",
        });
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        // Client-side password validation for signup
        if (!isPasswordValid(password)) {
          setLoading(false);
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        // If user already exists, Supabase returns a user with no identities
        if (data.user && data.user.identities && data.user.identities.length === 0) {
          toast({
            title: "Account already exists",
            description: "An account with this email already exists. Please log in instead.",
          });
        } else {
          toast({
            title: "Check your email",
            description: "We sent you a confirmation link to verify your account.",
          });
        }
      }
    } catch (error: any) {
      const msg = (error.message || "").toLowerCase();
      // Password policy errors — already handled by inline UX hints, suppress
      if (msg.includes("password")) {
        // no-op: user sees inline validation
      } else {
        toast({
          title: "Error",
          description: error.message,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const title = mode === "login" ? "Welcome back" : mode === "signup" ? "Create an account" : "Reset password";
  const buttonLabel = mode === "login" ? "Log in" : mode === "signup" ? "Sign up" : "Send reset link";

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-1 mb-8">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-semibold tracking-tight">Daily Glimmers</h1>
          </div>
          <a
            href="/landing"
            className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20 hover:bg-primary/20 hover:underline transition-colors"
          >
            What is this?
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-medium mb-4 text-center">{title}</h2>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitAttempted) setFieldErrors((p) => ({ ...p, email: validateEmail(e.target.value) }));
                }}
                onBlur={() => {
                  setTouched((p) => ({ ...p, email: true }));
                }}
                placeholder="you@example.com"
                className={fieldErrors.email && submitAttempted ? "border-amber-500 focus-visible:ring-amber-500" : ""}
              />
              {submitAttempted && fieldErrors.email && (
                <p className="text-xs text-amber-600 dark:text-amber-400">{fieldErrors.email}</p>
              )}
            </div>
            {mode !== "forgot" && (
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (submitAttempted) setFieldErrors((p) => ({ ...p, password: validatePassword(e.target.value) }));
                    }}
                    onBlur={() => {
                      setTouched((p) => ({ ...p, password: true }));
                    }}
                    placeholder="••••••••"
                    className={`pr-10 ${fieldErrors.password && submitAttempted ? "border-amber-500 focus-visible:ring-amber-500" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {submitAttempted && fieldErrors.password && (
                  <p className="text-xs text-amber-600 dark:text-amber-400">{fieldErrors.password}</p>
                )}
                {mode === "signup" && (
                  <PasswordHints password={password} submitAttempted={submitAttempted} />
                )}
              </div>
            )}
            {mode === "login" && (
              <button
                type="button"
                onClick={() => setMode("forgot")}
                className="text-sm text-primary hover:underline"
              >
                Forgot password?
              </button>
            )}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {buttonLabel}
            </Button>
          </form>

          {mode !== "forgot" && (
            <>
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => handleGoogleSignIn()}
              >
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Continue with Google
              </Button>
            </>
          )}

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {mode === "login" && (
              <>Don't have an account?{" "}
                <button onClick={() => setMode("signup")} className="text-primary hover:underline font-medium">Sign up</button>
              </>
            )}
            {mode === "signup" && (
              <>Already have an account?{" "}
                <button onClick={() => setMode("login")} className="text-primary hover:underline font-medium">Log in</button>
              </>
            )}
            {mode === "forgot" && (
              <>Remember your password?{" "}
                <button onClick={() => setMode("login")} className="text-primary hover:underline font-medium">Log in</button>
              </>
            )}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 text-xs text-muted-foreground">
          <button
            type="button"
            onClick={() => setShowTermsDialog(true)}
            className="hover:text-foreground hover:underline transition-colors"
          >
            Terms of Service
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => setShowPrivacyDialog(true)}
            className="hover:text-foreground hover:underline transition-colors"
          >
            Privacy Policy
          </button>
          <span>·</span>
          <Popover>
            <PopoverTrigger asChild>
              <button className="hover:text-foreground hover:underline transition-colors">
                Imprint
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-72 text-sm">
              <p>Service Provider: Anna Saklakova</p>
              <p>Email: <a href="mailto:a.a.saklakova@gmail.com" className="text-primary hover:underline">a.a.saklakova@gmail.com</a></p>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <Dialog open={showTermsDialog} onOpenChange={setShowTermsDialog}>
        <DialogContent className="max-w-lg max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Terms of Service</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            <TermsOfServiceContent />
          </ScrollArea>
        </DialogContent>
      </Dialog>

      <Dialog open={showPrivacyDialog} onOpenChange={setShowPrivacyDialog}>
        <DialogContent className="max-w-lg max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Privacy Policy</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            <PrivacyPolicyContent />
          </ScrollArea>
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default Auth;
