"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Eye, EyeOff, LogIn } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFormValid = username.trim().length > 0 && password.length > 0;

  const handleLogin = () => {
    if (!isFormValid) return;
    // Auth bypassed — go straight to dashboard
    router.push("/dashboard");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      {/* Back button */}
      <Button
        variant="outline"
        className="absolute top-4 left-4 bg-white text-black border-neo neo-shadow-sm"
        onClick={() => router.push("/")}
        disabled={isLoading}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      {/* Logo */}
      <div className="mb-8 text-center px-6 py-4 bg-white border-neo neo-shadow inline-block">
        <h1 className="text-4xl md:text-5xl font-black text-primary uppercase tracking-tighter">
          Eternia
        </h1>
        <p className="text-foreground mt-2 font-bold text-sm md:text-base border-t-2 border-black pt-2">
          Welcome back to your safe space
        </p>
      </div>

      <Card className="w-full max-w-md bg-white">
        <CardHeader className="text-center pb-4 border-b-2 border-black mb-4">
          <div className="w-16 h-16 bg-primary border-neo neo-shadow rounded-none flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-black uppercase text-foreground">Login</CardTitle>
          <CardDescription className="text-foreground font-semibold mt-2 border-t-2 border-black pt-2 inline-block mx-auto">
            Enter your credentials to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Error banner */}
{/* Enter Username */}
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-foreground"
            >
              Username
            </label>
            <Input
              id="username"
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError(null);
              }}
              onKeyDown={handleKeyDown}
              className="h-12 bg-input/50 border-border focus:border-primary focus:ring-primary"
              disabled={isLoading}
              autoComplete="username"
            />
          </div>

          {/* Enter Password */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-foreground"
            >
              Password
            </label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                onKeyDown={handleKeyDown}
                className="h-12 bg-input/50 border-border focus:border-primary focus:ring-primary pr-12"
                disabled={isLoading}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <Button
            onClick={handleLogin}
            disabled={!isFormValid || isLoading}
            className="w-full h-12 text-lg font-black uppercase bg-primary text-white border-neo neo-shadow hover:-translate-y-1 hover:neo-shadow-sm transition-all"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Logging in...
              </span>
            ) : (
              "LOGIN"
            )}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t-2 border-black" />
            </div>
            <div className="relative flex justify-center text-xs uppercase font-bold">
              <span className="bg-white px-2 text-foreground border-neo">Or</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full h-12 bg-secondary text-black font-bold uppercase border-neo neo-shadow-sm hover:neo-shadow-none"
            onClick={() => router.push("/")}
            disabled={isLoading}
          >
            New here? Register with Eternia Code
          </Button>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="mt-8 px-4 py-2 bg-white border-neo neo-shadow">
        <p className="text-sm font-bold text-foreground text-center max-w-sm">
          Your privacy is sacred. All conversations are anonymous and encrypted.
        </p>
      </div>
    </div>
  );
}
