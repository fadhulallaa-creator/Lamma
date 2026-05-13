import { create } from "zustand";
import { supabase } from "../lib/supabase";

interface AuthState {
  isLoading: boolean;
  isAuthenticated: boolean;
  setSession: (session: unknown) => void;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoading: true,
  isAuthenticated: false,
  setSession: (session) => set({ isAuthenticated: !!session, isLoading: false }),
  signOut: async () => {
    await supabase.auth.signOut();
    set({ isAuthenticated: false });
  },
}));

export function initAuthListener(): () => void {
  void supabase.auth.getSession().then(({ data }) => {
    useAuthStore.getState().setSession(data.session);
  });
  const { data } = supabase.auth.onAuthStateChange((_e, session) => {
    useAuthStore.getState().setSession(session);
  });
  return () => data.subscription.unsubscribe();
}
