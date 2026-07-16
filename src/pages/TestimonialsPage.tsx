import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Tinashe M.", role: "Small Business Owner", text: "Mysterious Blessingz repaired our office printer the same day we called. Fast, professional, and affordable. Highly recommended!", rating: 5 },
  { name: "Grace C.", role: "Homeowner", text: "They did a complete electrical rewiring of my house. The team was organized, clean, and finished ahead of schedule. I feel much safer now.", rating: 5 },
  { name: "Brian K.", role: "Entrepreneur", text: "I needed a logo, business cards, and a website for my new company. They delivered everything within a week—and the quality was outstanding.", rating: 5 },
  { name: "Rumbidzai N.", role: "Teacher", text: "My laptop was overheating and shutting down constantly. They cleaned it, replaced the thermal paste, and upgraded the RAM. It runs like new!", rating: 5 },
  { name: "Kudakwashe T.", role: "Church Administrator", text: "We hired them for our satellite installation and banner printing for a church event. Both jobs were done perfectly. Very reliable team.", rating: 5 },
  { name: "Patricia Z.", role: "Café Owner", text: "They designed our menu, printed it beautifully, and even set up our Wi-Fi network. One-stop shop for everything tech and design!", rating: 4 },
];

const TestimonialsPage = () => {
  return (
    <main className="pt-16">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Client <span className="text-gradient-electric">Testimonials</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Don't just take our word for it—hear what our customers have to say about working with Mysterious Blessingz.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-lg bg-card border border-border"
              >
                <Quote className="h-6 w-6 text-accent mb-3 opacity-60" />
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="font-heading font-bold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default TestimonialsPage;
