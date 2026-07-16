import { motion } from "framer-motion";
import { Phone, Wrench, FileText, Printer, Monitor, Zap, Satellite, Palette, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: Printer, title: "Printer Repair", desc: "Expert diagnosis and repair for all printer brands and models." },
  { icon: Monitor, title: "Laptop & PC Repair", desc: "Hardware upgrades, software troubleshooting, and system optimization." },
  { icon: Zap, title: "Electrical Installations", desc: "Safe, certified domestic wiring and electrical maintenance." },
  { icon: Satellite, title: "Satellite Installation", desc: "Professional dish installation, alignment, and signal troubleshooting." },
  { icon: Palette, title: "Graphic Design", desc: "Creative logos, flyers, banners, and complete brand identity design." },
  { icon: Globe, title: "Website Development", desc: "Modern, responsive websites and blogs built for your business." },
];

const HomePage = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 gradient-hero" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Reliable Electronics, IT &{" "}
            <span className="text-gradient-gold">Engineering Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground mb-8"
          >
            Mysterious Blessingz delivers professional electronics repair, IT support, electrical installations, graphic design, and printing services. Trusted by homes and businesses across Zimbabwe.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a
              href="tel:+263780841607"
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md gradient-gold text-accent-foreground hover:opacity-90 transition-opacity"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md gradient-electric text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Wrench className="h-5 w-5" />
              Request Repair
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <FileText className="h-5 w-5" />
              Get a Quote
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-4">
            Our <span className="text-gradient-electric">Core Services</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            From electronics repair to creative design, we deliver end-to-end technology solutions tailored to your needs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-lg bg-secondary border border-border hover:border-primary/50 transition-colors group"
              >
                <s.icon className="h-10 w-10 text-primary mb-4 group-hover:text-accent transition-colors" />
                <h3 className="font-heading text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md gradient-electric text-primary-foreground hover:opacity-90 transition-opacity"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
            Ready to Get <span className="text-gradient-gold">Started?</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Whether you need a quick repair or a complete installation, our team is ready to help. Contact us today for a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/263780841607"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md gradient-gold text-accent-foreground hover:opacity-90 transition-opacity"
            >
              WhatsApp Us
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
