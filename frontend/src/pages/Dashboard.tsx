import { useState } from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard, Home, Heart, Clock, User, MapPin, Bed, Bath, TrendingUp, ChevronRight, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { properties, formatPrice } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Home, label: "Purchased" },
  { icon: Heart, label: "Saved Items" },
  { icon: Clock, label: "Transactions" },
  { icon: User, label: "Profile" },
];

const transactions = [
  { item: "Maintenance Fee", property: "Oceanview Villa", date: "May 12", status: "COMPLETED", amount: -1250 },
  { item: "Rental Income", property: "Skyline Loft", date: "May 05", status: "COMPLETED", amount: 4800 },
  { item: "Tax Assessment", property: "Green Valley", date: "Apr 28", status: "PENDING", amount: -3420 },
];

const Dashboard = () => {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const purchased = properties.slice(0, 3);
  const saved = properties.slice(3, 5);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:block">
          <div className="flex flex-col items-center border-b border-border p-6">
            <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <User className="h-10 w-10 text-primary" />
            </div>
            <h3 className="font-heading font-semibold">Alex Johnson</h3>
            <p className="text-xs text-muted-foreground">Premium Member Since 2022</p>
          </div>

          <nav className="p-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className={`mb-1 flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeNav === item.label
                    ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mx-4 mt-auto rounded-lg border border-border bg-accent p-4">
            <div className="mb-1 text-xs font-semibold text-muted-foreground">ACCOUNT STATUS</div>
            <div className="mb-3 flex items-center gap-2 text-sm font-medium">
              Verified Account <CheckCircle className="h-4 w-4 text-success" />
            </div>
            <Button size="sm" className="w-full">Post Property</Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <h1 className="font-heading text-2xl font-bold">Welcome back, Alex! 👋</h1>
              <p className="text-muted-foreground">Here's what's happening with your properties today.</p>
            </div>
            <div className="hidden items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 md:flex">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-sm font-medium">+12.5% Portfolio Value</span>
            </div>
          </div>

          {/* Purchased Properties */}
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-lg font-semibold">Purchased Properties</h2>
              <Link to="/properties" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                View All <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {purchased.map((p, i) => (
                <Link key={p.id} to={`/property/${p.id}`} className="group overflow-hidden rounded-lg border border-border bg-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                    <Badge className="absolute right-3 top-3 bg-success/90 text-success-foreground text-xs">
                      {["Managed", "Rented", "Owned"][i]}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <div className="mb-1 flex items-center justify-between">
                      <h3 className="font-semibold">{p.name}</h3>
                      <span className="font-heading font-bold text-primary">{formatPrice(p.price)}</span>
                    </div>
                    <p className="mb-3 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {p.location.split(",").slice(-2).join(",")}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Bed className="h-3 w-3" />{p.beds}</span>
                        <span className="flex items-center gap-1"><Bath className="h-3 w-3" />{p.baths}</span>
                      </div>
                      <Badge variant="outline" className="text-xs text-success">+{(2 + i * 1.3).toFixed(1)}% MoM</Badge>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Saved Properties */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-heading text-lg font-semibold">Saved Properties</h2>
                <Link to="/properties" className="text-sm font-medium text-primary hover:underline">Explore More</Link>
              </div>
              <div className="space-y-3">
                {saved.map((p) => (
                  <Link key={p.id} to={`/property/${p.id}`} className="flex items-center gap-4 rounded-lg border border-border bg-card p-3">
                    <img src={p.image} alt={p.name} className="h-16 w-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold">{p.name}</h4>
                      <p className="text-xs text-muted-foreground">{p.location.split(",").slice(-2).join(",")} • {formatPrice(p.price)}</p>
                      <Badge variant="outline" className="mt-1 text-xs">{p.status}</Badge>
                    </div>
                    <Heart className="h-4 w-4 text-primary" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Transactions */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-heading text-lg font-semibold">Recent Transactions</h2>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground">View History</a>
              </div>
              <div className="rounded-lg border border-border bg-card">
                <div className="grid grid-cols-3 border-b border-border px-4 py-2 text-xs font-medium text-muted-foreground">
                  <span>ITEM</span>
                  <span className="text-center">STATUS</span>
                  <span className="text-right">AMOUNT</span>
                </div>
                {transactions.map((t) => (
                  <div key={t.item} className="grid grid-cols-3 items-center border-b border-border px-4 py-3 last:border-0">
                    <div>
                      <div className="text-sm font-medium">{t.item}</div>
                      <div className="text-xs text-muted-foreground">{t.property} • {t.date}</div>
                    </div>
                    <div className="text-center">
                      <Badge variant="outline" className={`text-xs ${t.status === "COMPLETED" ? "badge-active" : "badge-pending"}`}>
                        {t.status}
                      </Badge>
                    </div>
                    <div className={`text-right text-sm font-semibold ${t.amount > 0 ? "text-success" : "text-foreground"}`}>
                      {t.amount > 0 ? "+" : ""}{t.amount < 0 ? "-" : ""}${Math.abs(t.amount).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
