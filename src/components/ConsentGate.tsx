import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { PrivacyPolicyContent, TermsOfServiceContent, termsOfServicePlainText, privacyPolicyPlainText } from "@/components/LegalContent";

/**
 * Wraps protected content. After login, if user hasn't given consent
 * (terms_consent_given not in metadata), shows a blocking consent dialog.
 */
export function ConsentGate({ children }: { children: React.ReactNode }) {
  const { user, session } = useAuth();
  const { toast } = useToast();
  const [needsConsent, setNeedsConsent] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedData, setAgreedData] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (!user) { setNeedsConsent(false); return; }
    // If user already consented, skip
    if (user.user_metadata?.terms_consent_given) { setNeedsConsent(false); return; }
    // All users who haven't consented need the gate
    setNeedsConsent(true);
  }, [user]);


  const handleAccept = async () => {
    if (!session) return;

    if (!agreedTerms || !agreedData) {
      setShowHint(true);
      return;
    }

    setSubmitting(true);
    try {
      // Optimistically update local metadata so user proceeds immediately
      await supabase.auth.updateUser({
        data: { terms_consent_given: true, terms_consent_at: new Date().toISOString() },
      });
      await supabase.auth.refreshSession();
      setNeedsConsent(false);

      // Fire-and-forget: log consent in the background
      supabase.functions.invoke("log-consent", {
        body: {
          termsText: termsOfServicePlainText,
          privacyText: privacyPolicyPlainText,
          userAgent: navigator.userAgent,
        },
      }).then(() => {
        // Silently refresh to pick up terms_consent_logged flag
        supabase.auth.refreshSession();
      }).catch((e) => {
        console.error("Background consent log failed:", e);
      });
    } catch (e: any) {
      toast({
        title: "Error",
        description: "Could not save consent. Please try again.",
      });
      setNeedsConsent(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDecline = async () => {
    await supabase.auth.signOut();
  };

  if (!needsConsent) return <>{children}</>;

  return (
    <>
      {children}
      <Dialog open={needsConsent} onOpenChange={() => {}}>
        <DialogContent
          className="max-w-sm"
          onPointerDownOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>Before you continue</DialogTitle>
          </DialogHeader>


          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="consent-terms"
                checked={agreedTerms}
                onChange={(e) => { setAgreedTerms(e.target.checked); setShowHint(false); }}
                className="mt-1 h-4 w-4 min-w-4 rounded border-input accent-primary"
              />
              <label htmlFor="consent-terms" className="text-sm text-muted-foreground leading-snug cursor-pointer">
                I agree to the{" "}
                <button type="button" onClick={() => setShowTerms(true)} className="text-primary hover:underline">
                  Terms of Use
                </button>
              </label>
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="consent-data"
                checked={agreedData}
                onChange={(e) => { setAgreedData(e.target.checked); setShowHint(false); }}
                className="mt-1 h-4 w-4 min-w-4 rounded border-input accent-primary"
              />
              <label htmlFor="consent-data" className="text-sm text-muted-foreground leading-snug cursor-pointer">
                I consent to the collection of technical usage data to improve the service (
                <button type="button" onClick={() => setShowPrivacy(true)} className="text-primary hover:underline">
                  Privacy Policy
                </button>)
              </label>
            </div>
          </div>

          <div className="flex gap-2 mt-2">
            <Button variant="ghost" className="flex-1" onClick={handleDecline} disabled={submitting}>
              Decline
            </Button>
            <Tooltip open={showHint} onOpenChange={setShowHint}>
              <TooltipTrigger asChild>
                <Button className="flex-1" disabled={submitting} onClick={handleAccept}>
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Accept
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[260px] text-center">
                {!agreedTerms && !agreedData && (
                  <p>Both consents are legally required to use the service.</p>
                )}
                {agreedTerms && !agreedData && (
                  <p>Consent is required. We never use your data for marketing and store it securely.</p>
                )}
                {!agreedTerms && agreedData && (
                  <p>Agreeing to the Terms of Use is required to continue.</p>
                )}
              </TooltipContent>
            </Tooltip>
          </div>
        </DialogContent>
      </Dialog>

      {/* Fullscreen Terms dialog */}
      <Dialog open={showTerms} onOpenChange={setShowTerms}>
        <DialogContent className="max-w-lg max-h-[80vh]">
          <DialogHeader><DialogTitle>Terms of Use</DialogTitle></DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4"><TermsOfServiceContent /></ScrollArea>
        </DialogContent>
      </Dialog>

      <Dialog open={showPrivacy} onOpenChange={setShowPrivacy}>
        <DialogContent className="max-w-lg max-h-[80vh]">
          <DialogHeader><DialogTitle>Privacy Policy</DialogTitle></DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4"><PrivacyPolicyContent /></ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
