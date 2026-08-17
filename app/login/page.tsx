"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

const DEMO_ACCOUNTS = [
  { role: "Manager",    email: "amira@bouchra.com"   },
  { role: "Technicien", email: "youssef@bouchra.com" },
  { role: "Réception",  email: "fatima@bouchra.com"  },
  { role: "Inventaire", email: "karim@bouchra.com"   },
  { role: "Admin",      email: "admin@bouchra.com"   },
];

export default function LoginPage() {
  const router = useRouter();
  const { login, loading } = useApp();
  const [email, setEmail] = useState("amira@bouchra.com");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch {
      setError("Email ou mot de passe invalide.");
    }
  };

  const pickDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword("1234");
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 1000));
    setResetSent(true);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel */}
      <div className="flex w-full flex-col justify-center px-8 sm:px-16 md:w-1/2 lg:px-24 xl:px-32">
        <div className="mx-auto w-full max-w-[400px]">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground">
            Welcome back!
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter your credentials to access your workspace
          </p>

          {/* Quick Demo Picker */}
          <div className="mt-8">
            <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">Quick demo access</p>
            <div className="flex flex-wrap gap-2">
              {DEMO_ACCOUNTS.map((a) => (
                <Button
                  key={a.email}
                  type="button"
                  variant={email === a.email ? "default" : "outline"}
                  size="sm"
                  className="rounded-xl text-xs"
                  onClick={() => pickDemo(a.email)}
                >
                  {a.role}
                </Button>
              ))}
            </div>
          </div>

          <form className="mt-6 flex flex-col gap-5" onSubmit={handleLogin}>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">Email address</label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="rounded-xl border-border bg-background"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <button
                  type="button"
                  onClick={() => setResetOpen(true)}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  forgot password?
                </button>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="rounded-xl border-border bg-background"
                required
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" className="rounded-[4px]" />
              <label htmlFor="remember" className="text-xs font-medium text-foreground">Remember for 30 days</label>
            </div>

            {error && (
              <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
              {loading ? "Connexion…" : "Login"}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Password for all demo accounts: <span className="font-mono font-bold">1234</span>
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="relative hidden w-1/2 md:block">
        <div className="absolute inset-y-4 right-4 left-0 overflow-hidden rounded-3xl">
          <Image
            src="/images/monstera.jpg"
            alt="Monstera leaves"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-10 left-10 right-10">
            <p className="font-serif text-3xl text-white leading-tight">
              Calm operations.<br />Exceptional stays.
            </p>
            <p className="mt-3 text-sm text-white/70">Hotel Bouchra · Marrakech</p>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Reset your password</DialogTitle>
          </DialogHeader>
          {resetSent ? (
            <div className="py-6 text-center">
              <p className="text-2xl">✉️</p>
              <p className="mt-3 font-medium">Check your inbox</p>
              <p className="mt-2 text-sm text-muted-foreground">
                A reset link has been sent to <span className="font-medium">{resetEmail}</span>
              </p>
              <Button className="mt-6 w-full" onClick={() => { setResetOpen(false); setResetSent(false); }}>
                Back to login
              </Button>
            </div>
          ) : (
            <form className="flex flex-col gap-5 py-4" onSubmit={handleReset}>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Your email address</label>
                <Input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <Button type="submit" className="bg-primary hover:bg-primary/90">
                Send reset link
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
