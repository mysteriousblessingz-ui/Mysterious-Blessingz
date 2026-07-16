import { motion } from "framer-motion";
import { Printer, Monitor, Wifi, Zap, Wrench, Satellite, Palette, Globe, BookOpen, FileText, Image, CreditCard } from "lucide-react";

const sections = [
  {
    title: "Electronics & IT Services",
    desc: "Comprehensive repair and support for all your technology devices and systems.",
    items: [
      { icon: Printer, name: "Printer Repair & Maintenance", desc: "We service all printer brands—inkjet, laser, and multifunction—restoring them to peak performance with genuine parts and expert diagnostics." },
      { icon: Monitor, name: "Laptop Repair & Upgrades", desc: "From cracked screens and failing batteries to RAM upgrades and SSD installations, we breathe new life into your laptop." },
      { icon: Monitor, name: "Computer Diagnostics & Troubleshooting", desc: "Slow computer? Blue screens? We identify the root cause and implement lasting fixes so your system runs smoothly." },
      { icon: FileText, name: "Software Installation & Optimization", desc: "Operating system reinstalls, driver updates, virus removal, and performance tuning to keep your device fast and secure." },
      { icon: Wifi, name: "Network Setup & Internet Troubleshooting", desc: "Wi-Fi configuration, router setup, cabling, and connectivity troubleshooting for homes and offices." },
    ],
  },
  {
    title: "Engineering & Installation",
    desc: "Professional electrical and satellite services for safe, reliable infrastructure.",
    items: [
      { icon: Zap, name: "Domestic Electrical Wiring", desc: "Certified wiring for new builds and renovations—safe, code-compliant, and built to last." },
      { icon: Wrench, name: "Electrical Maintenance & Installation", desc: "Light fixtures, circuit breakers, outlet installation, and preventive maintenance to keep your property safe." },
      { icon: Satellite, name: "Satellite Dish Installation & Configuration", desc: "Expert mounting, alignment, and decoder setup for DStv, free-to-air, and other satellite systems." },
      { icon: Satellite, name: "Signal Troubleshooting & Alignment", desc: "Weak signal? No picture? We diagnose and resolve satellite reception issues quickly." },
    ],
  },
  {
    title: "Digital & Creative Services",
    desc: "Stand out with professional design and a strong online presence.",
    items: [
      { icon: Palette, name: "Graphic Design", desc: "Eye-catching logos, flyers, banners, business cards, and complete brand identity packages designed to make your business memorable." },
      { icon: Globe, name: "Website Design & Development", desc: "Modern, mobile-responsive websites tailored to your brand. From landing pages to full e-commerce solutions." },
      { icon: BookOpen, name: "Blog Creation & Setup", desc: "We design and launch professional blogs with SEO-friendly structure so you can share your expertise with the world." },
      { icon: Image, name: "Digital Content Design", desc: "Social media graphics, presentations, infographics, and digital marketing materials that engage your audience." },
    ],
  },
  {
    title: "Printing Services",
    desc: "High-quality printing for every business and personal need.",
    items: [
      { icon: CreditCard, name: "Business Card Printing", desc: "Premium business cards in a variety of finishes—matte, gloss, and textured—to make a lasting first impression." },
      { icon: FileText, name: "Flyer & Poster Printing", desc: "Vibrant, full-color flyers and posters for events, promotions, and marketing campaigns." },
      { icon: Image, name: "Banner Printing", desc: "Large-format banners for trade shows, storefronts, and outdoor advertising." },
      { icon: BookOpen, name: "Book & Promotional Material Printing", desc: "Booklets, catalogues, brochures, and custom promotional items printed to professional standards." },
    ],
  },
];

const ServicesPage = () => {
  return (
    <main className="pt-16">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Our <span className="text-gradient-electric">Services</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide a full spectrum of technology, engineering, and creative services designed to keep your devices running, your spaces powered, and your brand thriving.
            </p>
          </motion.div>

          {sections.map((section, si) => (
            <div key={section.title} className="mb-16">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-2">
                <span className={si % 2 === 0 ? "text-gradient-gold" : "text-gradient-electric"}>{section.title}</span>
              </h2>
              <p className="text-muted-foreground mb-8">{section.desc}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-4 p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors"
                  >
                    <item.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-heading text-lg font-bold mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
