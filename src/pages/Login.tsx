import { useState } from "react";
import { useLocation } from "wouter";
import PortalLayout from "@/components/PortalLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePinAuth, requestPin, verifyPin } from "@/hooks/usePinAuth";
import { Mail, Lock, ArrowRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type Step = "email" | "pin" | "success";

export default function Login() {
  const [, setLocation] = useLocation();
  const { refetch } = usePinAuth();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [pin, setPin] = useState("");
  const [pinToken, setPinToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRequestPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await requestPin(email, name || undefined, organization || undefined);
      setPinToken(result.pinToken || "");
      setStep("pin");
    } catch (err: any) {
      setError(err.message || "Failed to send PIN. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await verifyPin(email, pin, pinToken);
      setStep("success");
      await refetch();
      setTimeout(() => setLocation("/"), 1500);
    } catch (err: any) {
      setError(err.message || "Invalid PIN. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PortalLayout>
      <div className="container py-12 lg:py-20 max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl fi-blue-gradient flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground font-sans">Welcome to Atomium</h1>
          <p className="text-muted-foreground text-sm mt-2 font-sans">
            Secure access for authorised stakeholders
          </p>
          <div className="ec-divider mt-4" />
        </div>

        <div className="brand-card p-6 lg:p-8">
          {step === "email" && (
            <form onSubmit={handleRequestPin} className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-sm font-medium font-sans">
                  Email Address <span className="text-[#CC3333]">*</span>
                </Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 font-sans"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="name" className="text-sm font-medium font-sans">
                  Full Name <span className="text-muted-foreground text-xs">(optional)</span>
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 font-sans"
                />
              </div>

              <div>
                <Label htmlFor="org" className="text-sm font-medium font-sans">
                  Organisation <span className="text-muted-foreground text-xs">(optional)</span>
                </Label>
                <Input
                  id="org"
                  type="text"
                  placeholder="Euroclear"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="mt-1.5 font-sans"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading || !email}
                className="w-full ec-red-gradient text-white border-0 hover:opacity-90 font-sans"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <ArrowRight className="w-4 h-4 mr-2" />
                )}
                {loading ? "Sending PIN..." : "Request Access PIN"}
              </Button>

              <p className="text-xs text-muted-foreground text-center font-sans mt-4">
                A 6-digit PIN will be sent to your email address.
                <br />
                The PIN expires in 10 minutes.
              </p>
            </form>
          )}

          {step === "pin" && (
            <form onSubmit={handleVerifyPin} className="space-y-4">
              <div className="text-center mb-4">
                <div className="w-10 h-10 rounded-full bg-[#CC3333]/10 flex items-center justify-center mx-auto mb-3">
                  <Mail className="w-5 h-5 text-[#CC3333]" />
                </div>
                <p className="text-sm text-muted-foreground font-sans">
                  We sent a 6-digit PIN to
                </p>
                <p className="text-sm font-semibold text-foreground font-sans">{email}</p>
              </div>

              <div>
                <Label htmlFor="pin" className="text-sm font-medium font-sans">
                  Access PIN
                </Label>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="pin"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="000000"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="pl-10 text-center text-lg tracking-[0.5em] font-mono font-sans"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={loading || pin.length !== 6}
                className="w-full ec-red-gradient text-white border-0 hover:opacity-90 font-sans"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                )}
                {loading ? "Verifying..." : "Verify PIN"}
              </Button>

              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setPin("");
                  setError("");
                }}
                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors font-sans"
              >
                Use a different email
              </button>
            </form>
          )}

          {step === "success" && (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-green-600" />
              </div>
              <h2 className="text-lg font-semibold text-foreground font-sans mb-2">Access Granted</h2>
              <p className="text-sm text-muted-foreground font-sans">
                Redirecting you to the portal...
              </p>
            </div>
          )}
        </div>
      </div>
    </PortalLayout>
  );
}
