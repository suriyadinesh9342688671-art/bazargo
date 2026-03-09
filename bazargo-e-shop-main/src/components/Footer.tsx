import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="gradient-primary text-primary-foreground mt-8">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-display font-bold mb-3">Bazargo</h3>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Your one-stop shop for electronics, fashion, home & more. Best prices guaranteed.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/" className="hover:text-primary-foreground transition-colors">Home</Link></li>
              <li><Link to="/?category=mobiles" className="hover:text-primary-foreground transition-colors">Mobiles</Link></li>
              <li><Link to="/?category=electronics" className="hover:text-primary-foreground transition-colors">Electronics</Link></li>
              <li><Link to="/?category=fashion" className="hover:text-primary-foreground transition-colors">Fashion</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Customer Service</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Return Policy</li>
              <li>Shipping Info</li>
              <li>FAQ</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:9342688671" className="hover:text-primary-foreground transition-colors">
                  9342688671
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>support@bazargo.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Bazargo. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
