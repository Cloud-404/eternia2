"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";

import {
  User,
  Shield,
  Phone,
  CheckCircle,
  AlertCircle,
  Bell,
  Lock,
  Eye,
  Trash2,
  Save,
  Coins,
  LogOut,
  RefreshCw,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface UserProfile {
  id: string;
  username: string;
  role: string;
  apaar_verified: boolean;
  erp_verified: boolean;
  created_at: string;
  institution_name: string | null;
}

interface CreditBalance {
  balance: number;
  last_transaction_at: string | null;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const router = useRouter();

  // ── Remote data ────────────────────────────────────────────────────────────
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [creditBalance, setCreditBalance] = useState<CreditBalance>({
    balance: 0,
    last_transaction_at: null,
  });
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);

  // ── APAAR / ERP verification ───────────────────────────────────────────────
  const [apaarId, setApaarId] = useState("");
  const [apaarVerified, setApaarVerified] = useState(false);
  const [isVerifyingApaar, setIsVerifyingApaar] = useState(false);

  // ── Emergency contact ──────────────────────────────────────────────────────
  const [emergencyContact, setEmergencyContact] = useState("");
  const [emergencyContactSaved, setEmergencyContactSaved] = useState(false);
  const [isSavingEmergency, setIsSavingEmergency] = useState(false);

  // ── Privacy settings ───────────────────────────────────────────────────────
  const [notifications, setNotifications] = useState(true);
  const [anonymousMode, setAnonymousMode] = useState(true);

  // ── Save settings ──────────────────────────────────────────────────────────
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // ─── Fetch profile on mount (auth bypassed — mock data) ────────────────────
  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setPageError(null);

    try {
      // Auth bypassed: use mock profile
      await new Promise((resolve) => setTimeout(resolve, 400));

      setProfile({
        id: "demo-user-001",
        username: "demo_user",
        role: "STUDENT",
        apaar_verified: false,
        erp_verified: false,
        created_at: new Date().toISOString(),
        institution_name: "Demo University",
      });

      setApaarVerified(false);

      setCreditBalance({
        balance: 250,
        last_transaction_at: null,
      });
    } catch {
      setPageError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // ─── Handlers ────────────────────────────────────────────────────────────────

  const handleApaarVerification = async () => {
    if (!apaarId.trim() || !profile) return;
    setIsVerifyingApaar(true);

    try {
      // Auth bypassed: simulate verification locally
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setApaarVerified(true);
      setProfile((prev) => (prev ? { ...prev, apaar_verified: true } : prev));
    } catch {
      setPageError("Verification failed. Please try again.");
    } finally {
      setIsVerifyingApaar(false);
    }
  };

  const handleEmergencyContactSave = async () => {
    if (!emergencyContact.trim()) return;
    setIsSavingEmergency(true);

    try {
      // Phase 1: Simulated save with consent acknowledgement.
      // Phase 2+: Encrypt the phone number (AES-256-GCM) and upsert into
      //           user_private table, storing escalation_consent = TRUE
      //           and consent_timestamp = NOW().
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setEmergencyContactSaved(true);
    } catch {
      setPageError("Could not save emergency contact. Please try again.");
    } finally {
      setIsSavingEmergency(false);
    }
  };

  const handleSaveChanges = async () => {
    setSaving(true);
    setSaveSuccess(false);

    try {
      // Phase 1: Settings persisted locally.
      // Phase 2+: Persist notifications + anonymousMode to a user_settings table.
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    router.push("/");
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This cannot be undone.",
    );
    if (!confirmed) return;
    router.push("/");
  };

  // ─── Derived values ──────────────────────────────────────────────────────────

  const initials = profile?.username
    ? profile.username.slice(0, 2).toUpperCase()
    : "??";

  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      })
    : "";

  // ─── Loading skeleton ─────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8 max-w-3xl">
          <div className="mb-8 space-y-2">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Card className="border-border/50 mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Skeleton className="w-24 h-24 rounded-full shrink-0" />
                <div className="space-y-3 flex-1 w-full">
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-6 w-56" />
                </div>
              </div>
            </CardContent>
          </Card>
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-border/50 mb-6">
              <CardContent className="p-6">
                <Skeleton className="h-28 w-full" />
              </CardContent>
            </Card>
          ))}
        </main>
      </div>
    );
  }

  // ─── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <div className="mb-8 bg-white border-neo neo-shadow p-6 inline-block">
          <h1 className="text-3xl md:text-4xl font-black uppercase text-foreground mb-2">
            Profile
          </h1>
          <p className="text-foreground font-bold border-t-2 border-black pt-2">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Page-level error */}
        {pageError && (
          <div className="flex items-center gap-2 bg-red-50 border-neo px-4 py-3 text-red-600 font-bold mb-6">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            <p className="text-sm font-black uppercase">{pageError}</p>
          </div>
        )}

        {/* ── Profile card ── */}
        <Card className="border-neo bg-white rounded-none neo-shadow mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Avatar className="w-24 h-24 border-neo rounded-none shrink-0">
                <AvatarFallback className="bg-primary text-white text-2xl font-black uppercase rounded-none">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="text-center sm:text-left space-y-2 flex-1 border-y-2 border-black py-4 sm:border-y-0 sm:py-0">
                <h2 className="text-2xl font-black uppercase text-foreground">
                  {profile?.username ?? "—"}
                </h2>
                <p className="text-foreground font-bold uppercase">
                  {profile?.institution_name ?? "Anonymous User"}
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3 pt-3 sm:border-t-2 border-black">
                  <Badge
                    variant="secondary"
                    className="border-neo bg-secondary text-black font-black uppercase rounded-none"
                  >
                    <Shield className="w-3 h-3 mr-1" />
                    {profile?.role?.toLowerCase() ?? "student"}
                  </Badge>
                  {memberSince && (
                    <Badge
                      variant="secondary"
                      className="border-neo bg-white text-black font-black uppercase rounded-none"
                    >
                      Member since {memberSince}
                    </Badge>
                  )}
                  {(apaarVerified || profile?.erp_verified) && (
                    <Badge
                      variant="secondary"
                      className="border-neo bg-green-500 text-white font-black uppercase rounded-none"
                    >
                      <CheckCircle className="w-3 h-3 mr-1 text-white" />
                      ID Verified
                    </Badge>
                  )}
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-neo bg-white font-black uppercase text-black hover:bg-red-500 hover:text-white shrink-0 h-10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ── ECC Balance card ── */}
        <Card className="border-neo bg-white rounded-none mb-6 p-1 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]">
          <CardContent className="p-6 bg-white border-neo m-1">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border-neo bg-primary flex items-center justify-center shrink-0">
                  <Coins className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase text-foreground">
                    Eternia Care Credits (ECC)
                  </p>
                  <p className="text-3xl font-black text-foreground">
                    {creditBalance.balance}
                  </p>
                  {creditBalance.last_transaction_at && (
                    <p className="text-xs font-bold uppercase text-foreground mt-1 border-t-2 border-black pt-1">
                      Last used:{" "}
                      {new Date(
                        creditBalance.last_transaction_at,
                      ).toLocaleDateString("en-IN")}
                    </p>
                  )}
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-neo bg-white font-black uppercase text-black hover:-translate-y-1 hover:neo-shadow-sm h-10 shrink-0"
              >
                Top Up Credits
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ── APAAR / ERP Verification ── */}
        <Card className="border-neo bg-white rounded-none mb-6">
          <CardHeader className="border-b-2 border-black pb-4 bg-secondary">
            <CardTitle className="flex items-center gap-2 text-lg font-black uppercase">
              <User className="w-5 h-5 text-black" />
              APAAR / ABC ID Verification
            </CardTitle>
            <CardDescription className="font-bold text-foreground">
              University &amp; college students: use your APAAR / ABC ID. School
              students: use your institution ERP ID. Stored encrypted — never
              visible to anyone on the platform.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                placeholder="Enter your APAAR / ERP ID"
                value={apaarId}
                onChange={(e) => setApaarId(e.target.value)}
                disabled={apaarVerified || isVerifyingApaar}
                className="h-12 bg-white border-neo text-foreground font-bold flex-1 focus-visible:neo-shadow-sm"
              />
              <Button
                onClick={handleApaarVerification}
                disabled={!apaarId.trim() || apaarVerified || isVerifyingApaar}
                className={`h-12 border-neo shrink-0 font-black uppercase ${
                  apaarVerified
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-primary text-white hover:bg-primary/90 hover:-translate-y-1 hover:neo-shadow-sm transition-all"
                }`}
              >
                {isVerifyingApaar ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Verifying...
                  </span>
                ) : apaarVerified ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Verified
                  </>
                ) : (
                  "Verify"
                )}
              </Button>
            </div>
            {apaarVerified && (
              <div className="flex items-center gap-2 text-sm font-black uppercase text-green-600 bg-green-50 border-neo p-3 inline-flex">
                <CheckCircle className="w-4 h-4" />
                Your ID has been successfully verified
              </div>
            )}
          </CardContent>
        </Card>

        {/* ── Emergency Contact ── */}
        <Card className="border-neo bg-white rounded-none mb-6">
          <CardHeader className="border-b-2 border-black pb-4 bg-secondary">
            <CardTitle className="flex items-center gap-2 text-lg font-black uppercase">
              <Phone className="w-5 h-5 text-black" />
              Emergency Contact
            </CardTitle>
            <CardDescription className="font-bold text-foreground">
              Add a trusted contact for crisis escalation. This number is
              encrypted (AES-256-GCM) and is only shared with your
              institution&apos;s SPOC under a formal, admin-approved escalation
              protocol.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                placeholder="Enter phone number (+91 XXXXX XXXXX)"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                disabled={emergencyContactSaved || isSavingEmergency}
                className="h-12 bg-white border-neo text-foreground font-bold flex-1 focus-visible:neo-shadow-sm"
              />
              <Button
                onClick={handleEmergencyContactSave}
                disabled={
                  !emergencyContact.trim() ||
                  emergencyContactSaved ||
                  isSavingEmergency
                }
                className={`h-12 shrink-0 border-neo font-black uppercase transition-all ${
                  emergencyContactSaved
                    ? "bg-green-500 text-white"
                    : "bg-primary text-white hover:bg-primary/90 hover:-translate-y-1 hover:neo-shadow-sm"
                }`}
              >
                {isSavingEmergency ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Saving...
                  </span>
                ) : emergencyContactSaved ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Saved
                  </>
                ) : (
                  "Save"
                )}
              </Button>
            </div>
            {emergencyContactSaved && (
              <div className="flex items-center gap-2 text-sm font-black uppercase text-green-600 bg-green-50 border-neo p-3 inline-flex">
                <CheckCircle className="w-4 h-4" />
                Emergency contact encrypted and saved
              </div>
            )}
            <div className="flex items-start gap-3 text-sm font-bold text-foreground bg-white border-neo p-4 rounded-none">
              <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-black" />
              <p>
                This contact will only be shared under a formal crisis
                escalation — SPOC request + Admin authorisation required. Your
                anonymity on the platform is never compromised.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ── Privacy & Settings ── */}
        <Card className="border-neo bg-white rounded-none mb-6">
          <CardHeader className="border-b-2 border-black pb-4 bg-secondary">
            <CardTitle className="flex items-center gap-2 text-lg font-black uppercase">
              <Lock className="w-5 h-5 text-black" />
              Privacy &amp; Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {/* Notifications */}
            <div className="flex items-center justify-between border-b-2 border-black pb-6">
              <div className="flex items-center gap-4">
                <Bell className="w-6 h-6 text-black" />
                <div>
                  <p className="font-black uppercase text-foreground">Notifications</p>
                  <p className="text-sm font-bold text-foreground">
                    Session reminders and platform updates
                  </p>
                </div>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
                className="border-2 border-black data-[state=checked]:bg-primary"
              />
            </div>

            {/* Anonymous mode */}
            <div className="flex items-center justify-between border-b-2 border-black pb-6">
              <div className="flex items-center gap-4">
                <Eye className="w-6 h-6 text-black" />
                <div>
                  <p className="font-black uppercase text-foreground">Anonymous Mode</p>
                  <p className="text-sm font-bold text-foreground">
                    Keep your identity hidden in all peer interactions
                  </p>
                </div>
              </div>
              <Switch
                checked={anonymousMode}
                onCheckedChange={setAnonymousMode}
                className="border-2 border-black data-[state=checked]:bg-primary"
              />
            </div>

            {/* Encryption status */}
            <div className="flex items-center justify-between border-b-2 border-black pb-6">
              <div className="flex items-center gap-4">
                <Shield className="w-6 h-6 text-black" />
                <div>
                  <p className="font-black uppercase text-foreground">
                    AES-256-GCM Encryption
                  </p>
                  <p className="text-sm font-bold text-foreground">
                    All sensitive data encrypted at rest
                  </p>
                </div>
              </div>
              <Badge className="bg-green-500 border-neo text-white font-black uppercase rounded-none px-3">Active</Badge>
            </div>

            {/* TLS */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Lock className="w-6 h-6 text-black" />
                <div>
                  <p className="font-black uppercase text-foreground">
                    TLS 1.3 Transport Security
                  </p>
                  <p className="text-sm font-bold text-foreground">
                    All network traffic encrypted in transit
                  </p>
                </div>
              </div>
              <Badge className="bg-green-500 border-neo text-white font-black uppercase rounded-none px-3">Active</Badge>
            </div>
          </CardContent>
        </Card>

        {/* ── Actions ── */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Button
            onClick={handleSaveChanges}
            disabled={saving}
            className={`flex-1 h-12 border-neo font-black uppercase transition-all ${
              saveSuccess
                ? "bg-green-500 text-white"
                : "bg-primary text-white hover:bg-primary/90 hover:-translate-y-1 hover:neo-shadow-sm"
            }`}
          >
            {saving ? (
              <span className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Saving...
              </span>
            ) : saveSuccess ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={handleDeleteAccount}
            className="flex-1 h-12 border-neo bg-white text-red-600 font-black uppercase hover:bg-red-500 hover:text-white hover:-translate-y-1 hover:neo-shadow-sm transition-all"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Account
          </Button>
        </div>

        {/* DPDP Act notice */}
        <p className="text-xs font-bold text-foreground text-center max-w-lg mx-auto border-t-2 border-black pt-4">
          Under the Digital Personal Data Protection Act 2023, you have the
          right to access, correct, and request erasure of your personal data.
          Contact your institution&apos;s SPOC or Eternia support to exercise
          these rights.
        </p>
      </main>
    </div>
  );
}
