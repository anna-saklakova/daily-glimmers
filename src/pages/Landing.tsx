import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sparkles, Heart, BarChart3, Shield, PenLine, Sun, ArrowRight, Check } from "lucide-react";
import { PrivacyPolicyContent, TermsOfServiceContent } from "@/components/LegalContent";

const APP_URL = "https://daily-glimmers.lovable.app/";

const CTAButton = ({ children, variant = "default", className = "" }: { children: React.ReactNode; variant?: "default" | "outline"; className?: string }) => (
  <Button asChild size="lg" variant={variant} className={className}>
    <a href={APP_URL}>{children}</a>
  </Button>
);

const Landing = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const features = [
    { icon: PenLine, title: "Daily glimmers", desc: "Capture one good moment in seconds. Add a tag. Done." },
    { icon: BarChart3, title: "Gentle insights", desc: "See patterns across your week or month — no charts screaming at you." },
    { icon: Heart, title: "No streaks, no pressure", desc: "Miss a day? That's fine. This isn't a productivity tracker." },
    { icon: Shield, title: "Private & secure", desc: "Your glimmers are yours. Stored on EU servers, never sold, never used for ads." },
  ];

  const steps = [
    { n: "01", title: "Sign in", desc: "Free account with email or Google. Two clicks." },
    { n: "02", title: "Save a glimmer", desc: "A tiny good moment. A sentence is enough." },
    { n: "03", title: "Reflect", desc: "Open Insights to see your collection of good days." },
  ];

  const faqs = [
    { q: "Is it really free?", a: "Yes. No ads, no paid tiers, no trial that ends. If that ever changes, existing users will keep their access." },
    { q: "Do I need an account?", a: "Yes — so your glimmers sync across devices and stay safe if you lose your phone. Sign up takes two clicks." },
    { q: "What data do you collect?", a: "Your email, the notes you write, and anonymized usage stats to improve the app. Full details in the Privacy Policy at the bottom of this page." },
    { q: "Can I export or delete my glimmers?", a: "Yes. You can request a data export or full account deletion any time — see the Privacy Policy for how." },
    { q: "Is there a mobile app?", a: "Daily Glimmers works in your browser on any device. Add it to your home screen for a one-tap experience." },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/60">
        <nav className="container mx-auto flex items-center justify-between h-16 px-4">
          <a href="#top" className="flex items-center gap-2 font-semibold">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>Daily Glimmers</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how" className="hover:text-foreground transition-colors">How it works</a>
            <a href="#why" className="hover:text-foreground transition-colors">Why</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </div>
          <Button asChild size="sm">
            <a href={APP_URL}>Start for free</a>
          </Button>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="container mx-auto px-4 pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium mb-6">
              <Sparkles className="h-3 w-3 text-primary" />
              Free · No ads · No streaks
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Notice the good.
              <br />
              <span className="text-primary">One glimmer a day.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Small good moments slip by every day — a kind message, a sunset, a quiet win.
              Daily Glimmers is a soft, calm space to catch them before they fade.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton>
                Start capturing glimmers <ArrowRight className="ml-2 h-4 w-4" />
              </CTAButton>
              <Button asChild size="lg" variant="outline">
                <a href="#how">See how it works</a>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Free forever · No credit card · Ready in 30 seconds
            </p>
          </div>

          {/* Hero visual: mock glimmer card */}
          <div className="relative fade-in">
            <div className="absolute -inset-8 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
            <div className="relative bg-card rounded-3xl shadow-xl border border-border p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted-foreground">Today · Thursday</span>
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <p className="text-lg leading-relaxed">
                Coffee tasted especially good this morning. Warm mug, quiet kitchen, first light through the window. ☕️
              </p>
              <div className="mt-5 flex gap-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-tag-hobby-bg text-tag-hobby">hobby</span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-tag-nutrition-bg text-tag-nutrition">nutrition</span>
              </div>
            </div>

            <div className="relative mt-4 ml-8 md:ml-16 bg-card rounded-2xl shadow-lg border border-border p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0">
                <Sun className="h-5 w-5 text-primary" />
              </div>
              <div className="text-sm">
                <p className="font-medium">You've saved 12 glimmers this week</p>
                <p className="text-muted-foreground text-xs">Your collection of good moments is growing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-y border-border/60 bg-accent/30">
        <div className="container mx-auto px-4 py-16 md:py-20 max-w-3xl text-center">
          <p className="text-2xl md:text-3xl font-medium leading-snug">
            Most days, the good parts vanish first. Trackers guilt-trip you with streaks.
            Journals ask too much. <span className="text-primary">Daily Glimmers asks for one sentence.</span>
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-2xl mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What you get</h2>
          <p className="mt-3 text-muted-foreground text-lg">Everything you need to notice the good. Nothing you don't.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-1.5">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-secondary/50 border-y border-border/60">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-2xl mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How it works</h2>
            <p className="mt-3 text-muted-foreground text-lg">Three steps. That's the whole thing.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="bg-card rounded-2xl p-6 border border-border">
                <div className="text-primary font-mono text-sm mb-3">{s.n}</div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why it matters</h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Our brains cling to what went wrong. Writing down one good thing a day gently rebalances that —
              not as a productivity hack, but as a small kindness to your future self.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Over weeks, your glimmers become a private archive of proof that good days happen more often than you remember.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              "Two seconds of noticing, one sentence to log",
              "Insights that feel like a friend, not a coach",
              "Your data stays yours — export or delete anytime",
              "Works on any device, no app store needed",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="h-3.5 w-3.5 text-primary" />
                </div>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-secondary/50 border-y border-border/60">
        <div className="container mx-auto px-4 py-20 md:py-28 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="relative bg-primary text-primary-foreground rounded-3xl p-10 md:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <Sparkles className="absolute top-8 left-8 h-8 w-8" />
            <Sparkles className="absolute bottom-10 right-12 h-10 w-10" />
            <Sparkles className="absolute top-1/2 left-1/3 h-5 w-5" />
          </div>
          <h2 className="relative text-3xl md:text-5xl font-bold tracking-tight">
            Start your first glimmer today.
          </h2>
          <p className="relative mt-4 text-lg opacity-90 max-w-xl mx-auto">
            Free forever. Takes 30 seconds. Your future self will thank you.
          </p>
          <div className="relative mt-8">
            <Button asChild size="lg" variant="secondary" className="text-base">
              <a href={APP_URL}>
                Open Daily Glimmers <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>© {new Date().getFullYear()} Daily Glimmers</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowTerms(true)} className="hover:text-foreground hover:underline transition-colors">
              Terms of Service
            </button>
            <span>·</span>
            <button onClick={() => setShowPrivacy(true)} className="hover:text-foreground hover:underline transition-colors">
              Privacy Policy
            </button>
            <span>·</span>
            <Popover>
              <PopoverTrigger asChild>
                <button className="hover:text-foreground hover:underline transition-colors">Imprint</button>
              </PopoverTrigger>
              <PopoverContent className="w-72 text-sm">
                <p>Service Provider: Anna Saklakova</p>
                <p>
                  Email:{" "}
                  <a href="mailto:a.a.saklakova@gmail.com" className="text-primary hover:underline">
                    a.a.saklakova@gmail.com
                  </a>
                </p>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </footer>

      <Dialog open={showTerms} onOpenChange={setShowTerms}>
        <DialogContent className="max-w-lg max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Terms of Service</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            <TermsOfServiceContent />
          </ScrollArea>
        </DialogContent>
      </Dialog>

      <Dialog open={showPrivacy} onOpenChange={setShowPrivacy}>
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

export default Landing;
