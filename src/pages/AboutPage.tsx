import { motion } from "framer-motion";
import { Target, Lightbulb, Users, Shield } from "lucide-react";

const values = [
  { icon: Shield, title: "Reliability", desc: "We deliver consistent, dependable results you can count on every time." },
  { icon: Lightbulb, title: "Innovation", desc: "We stay current with the latest technologies and industry best practices." },
  { icon: Users, title: "Customer Focus", desc: "Your satisfaction drives everything we do—from consultation to completion." },
  { icon: Target, title: "Precision", desc: "Every repair, installation, and design is executed with meticulous attention to detail." },
];

const AboutPage = () => {
  return (
    <main className="pt-16">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-6">
              About <span className="text-gradient-gold">Mysterious Blessingz</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Mysterious Blessingz Electronics Engineering Services is a professional technology and engineering service provider committed to delivering reliable, innovative, and customer-focused solutions. Based in Zimbabwe, we serve homes, offices, and businesses with expert electronics repair, IT support, electrical installations, graphic design, website development, and printing services.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-2xl font-bold mb-4 text-center">Our <span className="text-gradient-electric">Mission</span></h2>
            <p className="text-muted-foreground text-center leading-relaxed">
              To empower individuals and businesses through accessible, high-quality technology services. We bridge the gap between complex technical challenges and practical, affordable solutions—ensuring every customer receives the same level of expertise and care.
            </p>
          </div>

          <h2 className="font-heading text-2xl font-bold mb-8 text-center">Our <span className="text-gradient-gold">Values</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-lg bg-card border border-border text-center"
              >
                <v.icon className="h-10 w-10 text-accent mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
