import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

export interface Property {
  id: string;
  name: string;
  location: string;
  price: number;
  image: string;
  beds: number;
  baths: number;
  sqft: number;
  type: "House" | "Apartment" | "Condo" | "Townhome";
  status: "For Sale" | "New Listing" | "Featured" | "Sold";
  description: string;
  features: string[];
  agent: { name: string; title: string; reviews: number };
}

export const properties: Property[] = [
  {
    id: "1",
    name: "Ocean Breeze Villa",
    location: "456 Ocean Avenue, Miami, FL 33139",
    price: 1250000,
    image: property1,
    beds: 4,
    baths: 3,
    sqft: 3500,
    type: "House",
    status: "For Sale",
    description: "This stunning waterfront masterpiece offers the pinnacle of luxury living in Miami. Featuring an open-concept design with floor-to-ceiling glass walls, the villa seamlessly blends indoor and outdoor spaces. The chef's kitchen is equipped with top-of-the-line appliances and a custom waterfall island.",
    features: ["Infinity Pool", "Waterfront View", "Smart Home", "Private Dock", "Wine Cellar", "Solar Panels"],
    agent: { name: "Alex Sterling", title: "Luxury Listing Agent", reviews: 48 },
  },
  {
    id: "2",
    name: "Maple Heights Estate",
    location: "123 Maple Street, Austin, TX 78701",
    price: 850000,
    image: property2,
    beds: 3,
    baths: 2,
    sqft: 2100,
    type: "House",
    status: "New Listing",
    description: "A beautifully crafted contemporary home nestled in a serene neighborhood. Features warm wooden accents, spacious living areas, and a stunning backyard oasis perfect for entertaining.",
    features: ["Smart Home", "Gourmet Kitchen", "Home Theater", "Heated Floors"],
    agent: { name: "Sarah Chen", title: "Senior Agent", reviews: 62 },
  },
  {
    id: "3",
    name: "Pine Ridge Retreat",
    location: "789 Pine Road, Denver, CO 80202",
    price: 675000,
    image: property3,
    beds: 2,
    baths: 2,
    sqft: 1800,
    type: "House",
    status: "For Sale",
    description: "Escape to this charming mountain retreat surrounded by pristine nature. Log cabin craftsmanship meets modern amenities in this cozy yet spacious mountain home.",
    features: ["Mountain View", "Fireplace", "Hot Tub", "Trail Access"],
    agent: { name: "Mike Johnson", title: "Mountain Properties Specialist", reviews: 35 },
  },
  {
    id: "4",
    name: "Skyline Penthouse",
    location: "200 Park Ave, New York, NY 10166",
    price: 3500000,
    image: property4,
    beds: 4,
    baths: 4,
    sqft: 3200,
    type: "Apartment",
    status: "Featured",
    description: "Breathtaking panoramic city views from this ultra-luxury penthouse. Floor-to-ceiling windows, premium finishes throughout, and exclusive rooftop access define this extraordinary residence.",
    features: ["City Views", "Rooftop Access", "Concierge", "Private Elevator", "Wine Room"],
    agent: { name: "Diana Ross", title: "Luxury NYC Agent", reviews: 91 },
  },
  {
    id: "5",
    name: "Mediterranean Villa",
    location: "55 Olive Court, Santa Barbara, CA 93101",
    price: 1850000,
    image: property5,
    beds: 5,
    baths: 3,
    sqft: 2800,
    type: "House",
    status: "For Sale",
    description: "A timeless Mediterranean estate with authentic terracotta roofing, a charming courtyard with olive trees, and beautifully landscaped grounds. Old-world elegance meets California luxury.",
    features: ["Courtyard", "Garden", "Guest House", "Pool", "Outdoor Kitchen"],
    agent: { name: "Carlos Mendez", title: "Estate Specialist", reviews: 54 },
  },
  {
    id: "6",
    name: "Urban Modern Townhome",
    location: "12 Elm Street, Portland, OR 97201",
    price: 420000,
    image: property6,
    beds: 2,
    baths: 2,
    sqft: 1200,
    type: "Townhome",
    status: "New Listing",
    description: "Sleek and modern townhome in the heart of Portland. Clean architectural lines, large windows flooding the space with natural light, and a private patio for urban outdoor living.",
    features: ["Rooftop Deck", "EV Charger", "Smart Home", "Walk-in Closet"],
    agent: { name: "Emma Wilson", title: "Urban Living Expert", reviews: 28 },
  },
];

export const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "First-time Buyer",
    text: "EstateFlow made finding our first home an absolute breeze. The tour scheduling was so convenient for our busy schedules.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "Real Estate Investor",
    text: "The professional photography and transparent pricing filters helped me narrow down luxury options in Miami within days.",
    rating: 5,
  },
  {
    name: "David Lawson",
    role: "Home Owner",
    text: "Selling our property was stress-free. The platform connected us with pre-qualified buyers almost immediately.",
    rating: 5,
  },
];

export function formatPrice(price: number): string {
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1)}M`;
  }
  return `$${price.toLocaleString()}`;
}
