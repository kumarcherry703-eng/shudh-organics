import { Link } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";
import logo from "@/assets/logo.png";
import { PHONE_NUMBER, getWhatsAppLink } from "@/data/products";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Shudh Organix" className="h-14 w-auto rounded-full bg-background p-1" />
            <div>
              <h3 className="text-lg font-heading font-bold">Shudh Organix</h3>
              <p className="text-xs opacity-70">Pure · Hygiene · Honest</p>
            </div>
          </Link>
          <p className="text-sm opacity-80 leading-relaxed">
            100% Natural, Chemical-Free, Handmade cosmetics. Start your own beauty brand with our masterclass courses.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/products", label: "Products" },
              { to: "/courses", label: "Courses" },
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm opacity-70 hover:opacity-100 transition">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Categories</h4>
          <div className="flex flex-col gap-2">
            {["Soaps", "Skincare", "Hair Care", "Lip Care", "Courses"].map((c) => (
              <Link key={c} to="/products" className="text-sm opacity-70 hover:opacity-100 transition">
                {c}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Contact Us</h4>
          <div className="flex flex-col gap-3">
            <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2 text-sm opacity-80 hover:opacity-100">
              <Phone className="w-4 h-4" /> {PHONE_NUMBER}
            </a>
            <a href={getWhatsAppLink("Hi!")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm opacity-80 hover:opacity-100">
              <Mail className="w-4 h-4" /> WhatsApp: 9346896536
            </a>
            <div className="flex items-start gap-2 text-sm opacity-80">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" /> Telangana, India
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center">
        <p className="text-sm opacity-60">© {new Date().getFullYear()} Shudh Organix. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
