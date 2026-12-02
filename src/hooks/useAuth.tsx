import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const syncHasPasswordFlag = async (session: Session | null) => {
      try {
        if (!session?.access_token) return;
        if (session.user?.user_metadata?.has_password === true) return;

        const part = session.access_token.split(".")[1];
        if (!part) return;
        const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
        const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
        const payload = JSON.parse(atob(padded));
        const isPassword = Array.isArray(payload?.amr) && payload.amr.some((x: any) => x?.method === "password");
        if (!isPassword) return;

        const { error } = await supabase.auth.updateUser({ data: { has_password: true } });
        if (error) return;

        const { data } = await supabase.auth.getSession();
        if (!cancelled) setSession(data.session);
      } catch {
        // ignore
      }
    };

    const handleSession = (session: Session | null) => {
      if (cancelled) return;
      setSession(session);
      setLoading(false);
      void syncHasPasswordFlag(session);
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      handleSession(session);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      handleSession(session);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ session, user: session?.user ?? null, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
