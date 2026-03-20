import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroBg from "@/assets/hero-bg.jpg";

const SignupPage = () => {
  const [role, setRole] = useState<"buyer" | "agent">("buyer");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">E</span>
            </div>
            <span className="font-heading text-xl font-bold">EstateFlow</span>
          </Link>
          <div className="flex gap-4 text-sm">
            <Link to="/properties" className="text-muted-foreground hover:text-foreground">Listings</Link>
            <Link to="/" className="text-muted-foreground hover:text-foreground">Agents</Link>
            <Link to="/" className="text-muted-foreground hover:text-foreground">Contact</Link>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          {/* Header Image */}
          <div className="relative h-40">
            <img src={heroBg} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-foreground/50" />
            <div className="absolute bottom-4 left-6">
              <h1 className="font-heading text-2xl font-bold text-primary-foreground">Join EstateFlow</h1>
              <p className="text-sm text-primary-foreground/80">The most trusted real estate network</p>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-4">
              <label className="mb-1.5 block text-sm font-medium">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="John Doe" className="pl-9" />
              </div>
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block text-sm font-medium">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="john@example.com" type="email" className="pl-9" />
              </div>
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block text-sm font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="••••••••" type="password" className="pl-9" />
              </div>
            </div>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium">I am a...</label>
              <div className="grid grid-cols-2 gap-3">
                {(["buyer", "agent"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`rounded-lg border-2 px-4 py-2.5 text-sm font-medium capitalize transition-colors ${
                      role === r
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    {r === "buyer" ? "Buyer" : "Agent"}
                  </button>
                ))}
              </div>
            </div>

            <Button className="mb-4 w-full">Create Account</Button>

            <div className="mb-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">OR CONTINUE WITH</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="mb-4 grid grid-cols-2 gap-3">
              <Button variant="outline">
                <img src="https://www.google.com/favicon.ico" className="mr-2 h-4 w-4" alt="" /> Google
              </Button>
              <Button variant="outline">Facebook</Button>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © 2024 EstateFlow. All rights reserved.
      </div>
    </div>
  );
};

export default SignupPage;
