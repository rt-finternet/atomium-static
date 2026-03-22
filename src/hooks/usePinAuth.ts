import { useCallback } from "react";

export interface PinUser {
  email: string;
  name: string | null;
  organization: string | null;
}

export function usePinAuth() {
  const logout = useCallback(() => {
    // No-op in static version
  }, []);

  return {
    user: null as PinUser | null | undefined,
    loading: false,
    isAuthenticated: false,
    logout,
    refetch: () => Promise.resolve(),
  };
}
