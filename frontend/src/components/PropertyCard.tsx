import { Link } from "react-router-dom";
import { Heart, Bed, Bath, Maximize } from "lucide-react";
import { Property, formatPrice } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  property: Property;
}

const statusColors: Record<string, string> = {
  "For Sale": "bg-primary text-primary-foreground",
  "New Listing": "bg-success text-success-foreground",
  "Featured": "bg-primary text-primary-foreground",
  "Sold": "bg-muted text-muted-foreground",
};

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link to={`/property/${property.id}`} className="group block">
      <div className="overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.image}
            alt={property.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Badge className={`absolute left-3 top-3 text-xs font-semibold ${statusColors[property.status]}`}>
            {property.status.toUpperCase()}
          </Badge>
          <button
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-colors hover:bg-card"
            onClick={(e) => e.preventDefault()}
          >
            <Heart className="h-4 w-4 text-foreground" />
          </button>
        </div>
        <div className="p-4">
          <div className="mb-1 font-heading text-xl font-bold">{formatPrice(property.price)}</div>
          <div className="mb-1 text-sm font-medium text-foreground">{property.name}</div>
          <div className="mb-3 text-sm text-muted-foreground">{property.location}</div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Bed className="h-4 w-4" />{property.beds}</span>
            <span className="flex items-center gap-1"><Bath className="h-4 w-4" />{property.baths}</span>
            <span className="flex items-center gap-1"><Maximize className="h-4 w-4" />{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
