import { Link, useLocation } from "react-router-dom";
import { Search, Bell, Settings, Home, Heart, LayoutDashboard, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Navbar() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Home className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold text-foreground">EstateFlow</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/properties" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Buy</Link>
          <Link to="/properties" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Rent</Link>
          <Link to="/properties" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Sell</Link>
          <Link to="/properties" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Agents</Link>
        </nav>

        <div className="flex items-center gap-3">
          {isDashboard ? (
            <>
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search properties..." className="w-64 pl-9" />
              </div>
              <Button variant="ghost" size="icon"><Bell className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><Settings className="h-5 w-5" /></Button>
              <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
                <User className="h-4 w-4 text-primary-foreground" />
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" className="text-sm">Log In</Button>
              </Link>
              <Link to="/signup">
                <Button className="text-sm">List Property</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
