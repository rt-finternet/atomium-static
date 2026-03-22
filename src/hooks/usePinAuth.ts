import { useState, useEffect, useCallback } from "react";

export interface PinUser {
  email: string;
  name: string | null;
  organization: string | null;
}

export function usePinAuth() {
  const [user, setUser] = useState<PinUser | null | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      const data = await res.json();
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    } catch {
      // ignore
    }
    setUser(null);
  }, []);

  return {
    user,
    loading,
    isAuthenticated: !!user,
    logout,
    refetch: fetchUser,
  };
}

export async function requestPin(email: string, name?: string, organization?: string): Promise<{ pinToken: string }> {
  const res = await fetch("/api/auth/request-pin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, name, organization }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to send PIN");
  // Return the pinToken so the Login page can store it and send it back during verify
  return { pinToken: data.pinToken };
}

export async function verifyPin(email: string, pin: string, pinToken?: string) {
  const res = await fetch("/api/auth/verify-pin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, pin, pinToken }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to verify PIN");
  return data;
}
