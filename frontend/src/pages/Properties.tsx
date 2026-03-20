import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const PropertiesPage = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["House"]);
  const [bedFilter, setBedFilter] = useState("Any");

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters */}
          <aside className="w-full shrink-0 lg:w-64">
            <h2 className="mb-6 font-heading text-xl font-bold">Filters</h2>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium">Location</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="New York, NY" className="pl-9" />
              </div>
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium">Price Range</label>
              <div className="flex gap-2">
                <Input placeholder="Min" />
                <Input placeholder="Max" />
              </div>
            </div>

            <div className="mb-6">
              <label className="mb-3 block text-sm font-medium">Property Type</label>
              {["House", "Apartment", "Condo", "Townhome"].map((type) => (
                <div key={type} className="mb-2 flex items-center gap-2">
                  <Checkbox
                    checked={selectedTypes.includes(type)}
                    onCheckedChange={() => toggleType(type)}
                  />
                  <span className="text-sm">{type}s</span>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <label className="mb-3 block text-sm font-medium">Bedrooms</label>
              <div className="flex gap-1">
                {["Any", "1+", "2+", "3+", "4+"].map((b) => (
                  <button
                    key={b}
                    onClick={() => setBedFilter(b)}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      bedFilter === b
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-accent"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <Button className="w-full">Apply Filters</Button>
          </aside>

          {/* Properties Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="font-heading text-xl font-bold">Properties in New York</h1>
                <p className="text-sm text-muted-foreground">(1,248 results)</p>
              </div>
              <select className="rounded-md border border-border bg-card px-3 py-2 text-sm">
                <option>Newest Listings</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {properties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex items-center justify-center gap-2">
              <Button variant="outline" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
              {[1, 2, 3].map((n) => (
                <Button key={n} variant={n === 1 ? "default" : "outline"} size="icon" className="h-10 w-10">
                  {n}
                </Button>
              ))}
              <span className="px-2 text-muted-foreground">...</span>
              <Button variant="outline" size="icon" className="h-10 w-10">12</Button>
              <Button variant="outline" size="icon"><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PropertiesPage;
