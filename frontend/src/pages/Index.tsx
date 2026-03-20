import { Link } from "react-router-dom";
import { Search, MapPin, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { properties, testimonials } from "@/lib/data";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden rounded-b-3xl mx-4 mt-4">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Luxury property" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative flex flex-col items-center justify-center px-4 py-24 text-center md:py-36">
          <h1 className="mb-4 max-w-3xl font-heading text-4xl font-bold text-primary-foreground md:text-6xl">
            Find Your Dream Home with EstateFlow
          </h1>
          <p className="mb-8 max-w-xl text-lg text-primary-foreground/80">
            The most trusted marketplace for modern living spaces and luxury estates in your neighborhood.
          </p>
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-card p-2 shadow-xl">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Location" className="w-40 border-0 pl-9 shadow-none md:w-48" />
            </div>
            <select className="h-10 rounded-md bg-transparent px-3 text-sm text-muted-foreground outline-none">
              <option>Price Range</option>
              <option>$0 - $500k</option>
              <option>$500k - $1M</option>
              <option>$1M+</option>
            </select>
            <select className="h-10 rounded-md bg-transparent px-3 text-sm text-muted-foreground outline-none">
              <option>Property</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Condo</option>
            </select>
            <Link to="/properties">
              <Button className="px-6">
                <Search className="mr-2 h-4 w-4" /> Search Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container py-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold">Featured Properties</h2>
            <p className="text-muted-foreground">Explore the most premium listings available today.</p>
          </div>
          <Link to="/properties" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {properties.slice(0, 3).map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card py-16">
        <div className="container text-center">
          <h2 className="mb-2 font-heading text-2xl font-bold">How It Works</h2>
          <p className="mb-12 text-muted-foreground">Moving into your new home is easier than ever with our streamlined process.</p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { icon: "🔍", title: "Search & Filter", desc: "Browse thousands of verified listings with advanced filters to find exactly what you're looking for." },
              { icon: "📅", title: "Schedule Tours", desc: "Book instant viewings with local experts at your convenience through our seamless scheduling tool." },
              { icon: "🤝", title: "Close the Deal", desc: "Secure digital contracts and transparent closing processes managed by our professional agents." },
            ].map((step) => (
              <div key={step.title} className="flex flex-col items-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-2xl">{step.icon}</div>
                <h3 className="mb-2 font-heading text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container py-16">
        <h2 className="mb-8 text-center font-heading text-2xl font-bold">Trusted by Families Everywhere</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-lg border border-border bg-card p-6">
              <div className="mb-3 flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                ))}
              </div>
              <p className="mb-4 text-sm text-muted-foreground">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-heading font-bold text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
