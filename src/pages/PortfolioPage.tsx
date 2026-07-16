import { motion } from "framer-motion";
import { Monitor, Printer, Zap, Satellite, Palette, FileText } from "lucide-react";

const categories = [
  { title: "Laptop & Computer Repairs", icon: Monitor, items: ["Screen replacement on HP Pavilion", "SSD upgrade for Dell Inspiron", "Motherboard repair on Lenovo ThinkPad", "Full system restore and optimization"] },
  { title: "Printer Repairs", icon: Printer, items: ["HP LaserJet fuser unit replacement", "Epson inkjet printhead cleaning", "Brother printer paper jam fix", "Canon multifunction service"] },
  { title: "Electrical Installations", icon: Zap, items: ["Complete house wiring for new build", "DB board installation and labelling", "Outdoor security lighting setup", "Office power outlet installation"] },
  { title: "Satellite Installations", icon: Satellite, items: ["DStv dish mounting and alignment", "Free-to-air satellite setup", "Multi-room decoder installation", "Signal booster installation"] },
  { title: "Design Work", icon: Palette, items: ["Corporate logo and brand kit", "Event flyer and poster design", "Social media content pack", "Restaurant menu design"] },
  { title: "Printed Materials", icon: FileText, items: ["Premium business cards (500 sets)", "A3 event posters", "Pull-up banners for trade show", "Company profile booklet"] },
];

const PortfolioPage = () => {
  return (
    <main className="pt-16">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Our <span className="text-gradient-gold">Portfolio</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A selection of completed projects showcasing our expertise across electronics repair, installations, design, and print.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-lg bg-card border border-border overflow-hidden group hover:border-primary/40 transition-colors"
              >
                <div className="h-40 gradient-electric flex items-center justify-center group-hover:opacity-90 transition-opacity">
                  <cat.icon className="h-16 w-16 text-primary-foreground opacity-80" />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold mb-3">{cat.title}</h3>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default PortfolioPage;
