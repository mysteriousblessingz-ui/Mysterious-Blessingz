import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Logo" className="h-8 w-8" />
              <span className="font-heading text-lg font-bold text-gradient-gold">
                Mysterious Blessingz
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Professional electronics repair, IT support, electrical installations, and digital services. Powering your technology needs with precision and reliability.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-base font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "About", "Services", "Portfolio", "Blog", "Blogspot", "Contact"].map((item) => (
                <li key={item}>
                  {item === "Blogspot" ? (
                    <a
                      href="https://mysteriousblessings.blogspot.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      Blogspot
                    </a>
                  ) : (
                    <Link
                      to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-base font-bold text-foreground mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Printer & Laptop Repair</li>
              <li>Electrical Installations</li>
              <li>Satellite Installation</li>
              <li>Graphic Design</li>
              <li>Website Development</li>
              <li>Printing Services</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-base font-bold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+263780841607" className="hover:text-primary transition-colors">
                  +263 780 841 607
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:mysteriousblessingz@gmail.com" className="hover:text-primary transition-colors">
                  mysteriousblessingz@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                Zimbabwe
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Mysterious Blessingz Electronics Engineering Services. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-xs">Facebook</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-xs">WhatsApp</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-xs">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
