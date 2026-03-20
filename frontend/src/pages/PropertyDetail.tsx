import { useParams, Link } from "react-router-dom";
import { Bed, Bath, Maximize, Car, CheckCircle, ChevronRight, Mail, Star, Heart } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { properties, formatPrice } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const similar = properties.filter((p) => p.id !== id).slice(0, 3);

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20 text-center">
          <h1 className="font-heading text-2xl font-bold">Property not found</h1>
          <Link to="/properties" className="mt-4 text-primary hover:underline">Browse all properties</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Photo Gallery */}
      <div className="container mt-6">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:grid-rows-2">
          <div className="md:col-span-2 md:row-span-2">
            <img src={property.image} alt={property.name} className="h-full w-full rounded-l-lg object-cover" style={{ minHeight: 400 }} />
          </div>
          <img src={properties[(parseInt(id!) % properties.length)].image} alt="" className="hidden h-48 w-full rounded-tr-lg object-cover md:block" />
          <div className="relative hidden md:block">
            <img src={properties[((parseInt(id!) + 1) % properties.length)].image} alt="" className="h-48 w-full rounded-br-lg object-cover" />
            <Button variant="secondary" size="sm" className="absolute bottom-3 right-3">View all 24 photos</Button>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Badge className="mb-3 bg-primary/10 text-primary">{property.status.toUpperCase()}</Badge>
            <div className="mb-2 flex flex-wrap items-start justify-between gap-4">
              <h1 className="font-heading text-3xl font-bold">{property.name}</h1>
              <div className="text-right">
                <div className="font-heading text-2xl font-bold text-primary">{formatPrice(property.price)}</div>
                <div className="text-sm text-muted-foreground">Estimated Payment: ${Math.round(property.price * 0.0058).toLocaleString()}/mo</div>
              </div>
            </div>
            <p className="mb-6 text-muted-foreground">📍 {property.location}</p>

            {/* Stats */}
            <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { icon: Bed, label: "BEDROOMS", value: property.beds },
                { icon: Bath, label: "BATHROOMS", value: property.baths },
                { icon: Maximize, label: "SQ FT", value: property.sqft.toLocaleString() },
                { icon: Car, label: "PARKING", value: 2 },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center rounded-lg border border-border bg-card p-4">
                  <s.icon className="mb-2 h-5 w-5 text-muted-foreground" />
                  <div className="font-heading text-xl font-bold">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <h2 className="mb-3 font-heading text-lg font-semibold">About this Property</h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">{property.description}</p>

            {/* Features */}
            <h2 className="mb-3 font-heading text-lg font-semibold">Features & Amenities</h2>
            <div className="mb-8 grid grid-cols-2 gap-2 md:grid-cols-3">
              {property.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-heading font-bold text-primary">
                  {property.agent.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{property.agent.name}</div>
                  <div className="text-xs text-muted-foreground">{property.agent.title}</div>
                  <div className="flex items-center gap-1 text-xs text-warning">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                    <span className="text-muted-foreground">({property.agent.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              <Button className="mb-2 w-full">Buy Now</Button>
              <Button variant="outline" className="w-full"><Mail className="mr-2 h-4 w-4" />Contact Agent</Button>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-1 font-heading font-semibold">Mortgage Estimate</h3>
              <div className="mb-1 font-heading text-2xl font-bold text-primary">${Math.round(property.price * 0.0058).toLocaleString()}<span className="text-sm font-normal text-muted-foreground"> /month</span></div>
              <p className="mb-3 text-xs text-muted-foreground">Based on 20% down, 6.5% interest rate over 30 years.</p>
              <a href="#" className="text-sm font-medium text-primary hover:underline">Customize calculation →</a>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        <section className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold">Similar Properties Nearby</h2>
            <Link to="/properties" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              View all listings <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default PropertyDetail;
