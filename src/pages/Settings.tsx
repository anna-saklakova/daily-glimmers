import { useState, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Loader2, Lock, Eye, EyeOff, Scale } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { PrivacyPolicyContent, TermsOfServiceContent } from "@/components/LegalContent";
import { isPasswordValid } from "@/lib/password-validation";
import PasswordHints from "@/components/PasswordHints";

const accessTokenHasPassword = (accessToken?: string) => {
  if (!accessToken) return false;
  try {
    const part = accessToken.split(".")[1];
    if (!part) return false;
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const payload = JSON.parse(atob(padded));
    return Array.isArray(payload?.amr) && payload.amr.some((x: any) => x?.method === "password");
  } catch {
    return false;
  }
};

const Settings = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user, session } = useAuth();

  const hasEmailIdentity = useMemo(() => {
    const fromIdentities = user?.identities?.some((i) => i.provider === "email") ?? false;
    const fromMetadata = user?.user_metadata?.has_password === true;
    const fromPasswordSession = accessTokenHasPassword(session?.access_token);
    return fromIdentities || fromMetadata || fromPasswordSession;
  }, [user, session?.access_token]);

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    if (!isPasswordValid(newPassword)) {
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Oops", description: "Passwords do not match." });
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      await supabase.auth.updateUser({ data: { has_password: true } });
      toast({ title: "Success", description: "Password has been set. You can now sign in with email and password." });
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      const msg = (error.message || "").toLowerCase();
      if (msg.includes("password")) {
        // suppress — inline hints are enough
      } else {
        toast({ title: "Error", description: error.message });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!currentPassword) {
      toast({ title: "Oops", description: "Please enter your current password." });
      return;
    }

    if (!isPasswordValid(newPassword)) {
      return;
    }

    if (newPassword !== confirmPassword) {
      toast({ title: "Oops", description: "Passwords do not match." });
      return;
    }

    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: user?.email ?? "",
        password: currentPassword,
      });

      if (signInError) {
        toast({ title: "Oops", description: "Current password is incorrect." });
        return;
      }

      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;

      toast({ title: "Success", description: "Your password has been changed successfully." });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      const msg = (error.message || "").toLowerCase();
      if (msg.includes("password")) {
        // suppress — inline hints are enough
      } else {
        toast({ title: "Error", description: error.message });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-lg p-4 md:p-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <h1 className="text-2xl font-semibold tracking-tight mb-1">Settings</h1>
        <p className="text-sm text-muted-foreground mb-6">{user?.email}</p>

        <Tabs defaultValue="legal" className="w-full">
          <TabsList className="w-full">
            <TabsTrigger value="legal" className="flex-1 gap-1.5">
              <Scale className="h-4 w-4" />
              Legal & Privacy
            </TabsTrigger>
            <TabsTrigger value="account" className="flex-1 gap-1.5">
              <Lock className="h-4 w-4" />
              Account & Password
            </TabsTrigger>
          </TabsList>

          <TabsContent value="legal" className="space-y-3">
            <div className="rounded-xl border bg-card shadow-sm">
              <Collapsible>
                <CollapsibleTrigger className="flex w-full items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors rounded-xl group">
                  <h2 className="text-base font-medium">Privacy Policy</h2>
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="px-6 pb-6">
                    <PrivacyPolicyContent />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            <div className="rounded-xl border bg-card shadow-sm">
              <Collapsible>
                <CollapsibleTrigger className="flex w-full items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors rounded-xl group">
                  <h2 className="text-base font-medium">Terms of Service</h2>
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="px-6 pb-6">
                    <TermsOfServiceContent />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            <div className="rounded-xl border bg-card shadow-sm">
              <Collapsible>
                <CollapsibleTrigger className="flex w-full items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors rounded-xl group">
                  <h2 className="text-base font-medium">Imprint</h2>
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="px-6 pb-6 text-sm">
                    <p>Service Provider: Anna Saklakova</p>
                    <p>Email: <a href="mailto:a.a.saklakova@gmail.com" className="text-primary hover:underline">a.a.saklakova@gmail.com</a></p>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </TabsContent>

          <TabsContent value="account">
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              {!hasEmailIdentity ? (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    <h2 className="text-base font-medium">Set Password</h2>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    You signed in with your Google account. You can set a password to also sign in with email and password.
                  </p>
                  <form onSubmit={handleSetPassword} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="new-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="new-password"
                          type={showNew ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNew(!showNew)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      <PasswordHints password={newPassword} submitAttempted={submitAttempted} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="confirm-password"
                          type={showConfirm ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <Button type="submit" disabled={loading}>
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Set Password
                    </Button>
                  </form>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <Lock className="h-4 w-4 text-muted-foreground" />
                    <h2 className="text-base font-medium">Change Password</h2>
                  </div>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <div className="relative">
                      <Input
                        id="current-password"
                        type={showCurrent ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrent(!showCurrent)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <div className="relative">
                      <Input
                        id="new-password"
                        type={showNew ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <PasswordHints password={newPassword} submitAttempted={submitAttempted} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <Button type="submit" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save
                  </Button>
                </form>
                </>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Settings;
