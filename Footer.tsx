import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border/50 bg-background py-12">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="font-mono-tech text-sm text-foreground mb-2">The Old School Car Bin</p>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Vintage Soul. Modern DNA. Precision restoration and curation of the world's finest automobiles.
          </p>
        </div>
        <div>
          <p className="font-mono-tech text-xs text-muted-foreground mb-4">Navigation</p>
          <div className="flex flex-col gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/showroom", label: "Showroom" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono-tech text-xs text-muted-foreground mb-4">Contact</p>
          <p className="text-sm text-muted-foreground">info@theoldschoolcarbin.co.za</p>
          <p className="text-sm text-muted-foreground">WhatsApp: 073 814 7691</p>
        </div>
      </div>
      <div className="mt-12 pt-6 border-t border-border/30">
        <p className="font-mono-tech text-xs text-muted-foreground">
          © 2025 The Old School Car Bin. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
