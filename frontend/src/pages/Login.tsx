import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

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
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">Back to Home</Link>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-sm">
          <h1 className="mb-2 text-center font-heading text-2xl font-bold">Welcome Back</h1>
          <p className="mb-8 text-center text-sm text-muted-foreground">Sign in to manage your dream properties</p>

          <Button variant="outline" className="mb-3 w-full">
            <img src="https://www.google.com/favicon.ico" className="mr-2 h-4 w-4" alt="" />
            Continue with Google
          </Button>
          <Button className="mb-6 w-full bg-foreground text-background hover:bg-foreground/90">
            <span className="mr-2">🍎</span> Continue with Apple
          </Button>

          <div className="mb-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium">Email Address</label>
            <Input placeholder="name@example.com" type="email" />
          </div>

          <div className="mb-4">
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-sm font-medium">Password</label>
              <a href="#" className="text-xs font-medium text-primary hover:underline">Forgot password?</a>
            </div>
            <div className="relative">
              <Input placeholder="Enter your password" type={showPassword ? "text" : "password"} />
              <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="mb-6 flex items-center gap-2">
            <Checkbox />
            <span className="text-sm text-muted-foreground">Keep me signed in</span>
          </div>

          <Button className="mb-6 w-full">Sign In</Button>

          <p className="text-center text-sm text-muted-foreground">
            New to EstateFlow?{" "}
            <Link to="/signup" className="font-medium text-foreground underline">Create an account</Link>
          </p>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        <a href="#" className="mx-3 hover:text-foreground">Privacy Policy</a>
        <a href="#" className="mx-3 hover:text-foreground">Terms of Service</a>
        <a href="#" className="mx-3 hover:text-foreground">Help Center</a>
        <p className="mt-2">© 2024 EstateFlow. All rights reserved.</p>
      </div>
    </div>
  );
};

export default LoginPage;
