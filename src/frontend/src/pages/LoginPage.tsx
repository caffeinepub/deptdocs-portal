import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useGetCallerUserProfile,
  useInitializeAccessControl,
  useSaveCallerUserProfile,
} from "@/hooks/useDocuments";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function LoginPage() {
  const { login, identity, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const [nameInput, setNameInput] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    data: profile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  const initAccessControl = useInitializeAccessControl();

  const isAuthenticated = !!identity;
  const showNameForm =
    isAuthenticated && !profileLoading && isFetched && profile === null;

  useEffect(() => {
    if (
      isAuthenticated &&
      loginStatus !== "logging-in" &&
      !profileLoading &&
      isFetched &&
      profile !== null
    ) {
      navigate({ to: "/dashboard", replace: true });
    }
  }, [
    isAuthenticated,
    loginStatus,
    profileLoading,
    isFetched,
    profile,
    navigate,
  ]);

  const handleLogin = async () => {
    if (isLoading) return;
    setIsLoading(true);

    // Safety timeout: reset loading state after 15s if something stalls
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
      toast.error("Login timed out. Please try again.");
    }, 15000);

    try {
      await login();
      // Register the principal in access control immediately after login.
      // This ensures getCallerUserProfile() and other guarded calls won't
      // throw "User is not registered". Already-registered users hit a no-op.
      try {
        await initAccessControl.mutateAsync();
      } catch (initErr) {
        // Ignore — user may already be registered
        console.warn("initAccessControl:", initErr);
      }
    } catch (err) {
      // User cancelled the II popup or another error — reset quietly
      console.error("Login error:", err);
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setSavingName(true);
    try {
      await saveProfile.mutateAsync({ name: nameInput.trim() });
      navigate({ to: "/dashboard", replace: true });
    } catch {
      toast.error("Failed to save name. Please try again.");
    } finally {
      setSavingName(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background p-4">
      {/* Subtle background pattern */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-64 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-primary/[0.04] blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full max-w-[400px] flex-col items-center gap-8 animate-fade-up">
        {/* Logo + wordmark */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-elevated">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6 text-primary-foreground"
              aria-hidden="true"
            >
              <path
                d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8L14 2z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path
                d="M14 2v6h6"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path
                d="M8 13h8M8 17h5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
              DeptDocs
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Department Document Portal
            </p>
          </div>
        </div>

        {!showNameForm ? (
          <Card className="w-full border-border shadow-elevated">
            <CardHeader className="pb-3 pt-6">
              <CardTitle className="font-display text-lg font-semibold">
                Sign in to continue
              </CardTitle>
              <CardDescription className="text-sm">
                Access your documents and certificates securely.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 pb-6">
              <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 px-3.5 py-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Passwordless authentication via Internet Identity — no email
                  or password required.
                </p>
              </div>
              <Button
                className="w-full"
                size="lg"
                onClick={handleLogin}
                disabled={isLoading}
                data-ocid="login-btn"
              >
                {isLoading ? (
                  <>
                    <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Signing in…
                  </>
                ) : (
                  "Sign in with Internet Identity"
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="w-full border-border shadow-elevated">
            <CardHeader className="pb-3 pt-6">
              <CardTitle className="font-display text-lg font-semibold">
                Set your display name
              </CardTitle>
              <CardDescription className="text-sm">
                This name will appear on documents you upload.
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-6">
              <form onSubmit={handleSaveName} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="display-name" className="text-sm font-medium">
                    Full name
                  </Label>
                  <Input
                    id="display-name"
                    placeholder="e.g. Jane Smith"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    autoFocus
                    required
                    data-ocid="name-input"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={!nameInput.trim() || savingName}
                  data-ocid="save-name-btn"
                >
                  {savingName ? "Saving…" : "Continue to Dashboard"}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <p className="text-xs text-muted-foreground/70">
          For departmental use only
        </p>
      </div>
    </div>
  );
}
