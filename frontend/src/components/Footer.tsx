import { Link } from "react-router-dom";
import { Home, Globe, MessageSquare, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Home className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-heading text-lg font-bold">EstateFlow</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">The future of real estate is here. Buy, rent, and sell with transparency and ease.</p>
            <div className="flex gap-3">
              <Globe className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer" />
              <MessageSquare className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer" />
              <Share2 className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer" />
            </div>
          </div>
          {[
            { title: "Marketplace", links: ["Buy Properties", "Rent Homes", "Sell Property", "New Developments"] },
            { title: "Company", links: ["About Us", "Our Team", "Careers", "Blog"] },
            { title: "Support", links: ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}><a href="#" className="text-sm text-muted-foreground hover:text-foreground">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © 2024 EstateFlow Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
