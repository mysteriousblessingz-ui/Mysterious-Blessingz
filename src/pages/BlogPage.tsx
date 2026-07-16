import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    slug: "common-printer-problems",
    title: "5 Common Printer Problems and How to Fix Them",
    excerpt: "Paper jams, streaky prints, and offline errors are frustrating but often easy to resolve. Learn the most common printer issues and practical solutions you can try before calling a technician.",
    date: "2026-03-01",
    category: "Printer Tips",
  },
  {
    slug: "laptop-maintenance-tips",
    title: "7 Laptop Maintenance Tips to Extend Its Lifespan",
    excerpt: "Your laptop is an investment. Simple habits like regular cleaning, proper charging, and software updates can add years to its life. Here's what every laptop owner should know.",
    date: "2026-02-20",
    category: "IT Tips",
  },
  {
    slug: "professional-electrical-wiring",
    title: "Why Professional Electrical Wiring Matters for Your Home",
    excerpt: "DIY electrical work can be dangerous and illegal. Discover why hiring a certified electrician protects your family, your property, and your insurance coverage.",
    date: "2026-02-10",
    category: "Electrical",
  },
  {
    slug: "satellite-installation-guide",
    title: "Satellite Installation: What You Need to Know Before You Buy",
    excerpt: "Choosing the right dish, decoder, and installation partner can save you time and money. We break down the essentials of satellite TV setup in Zimbabwe.",
    date: "2026-01-28",
    category: "Satellite",
  },
  {
    slug: "website-design-importance",
    title: "Why Every Small Business Needs a Professional Website",
    excerpt: "In today's digital economy, your website is your storefront. Learn how a well-designed website builds credibility, attracts customers, and drives growth.",
    date: "2026-01-15",
    category: "Digital",
  },
];

const BlogPage = () => {
  return (
    <main className="pt-16">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Tech Tips & <span className="text-gradient-gold">Insights</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Practical guides, troubleshooting tips, and industry insights from the Mysterious Blessingz team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-lg bg-card border border-border overflow-hidden hover:border-primary/40 transition-colors flex flex-col"
              >
                <div className="h-2 gradient-electric" />
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-accent mb-2 uppercase tracking-wider">{post.category}</span>
                  <h2 className="font-heading text-lg font-bold mb-2">{post.title}</h2>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                    <a href="https://mysteriousblessings.blogspot.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-primary font-medium hover:underline">
                      Read More <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://mysteriousblessings.blogspot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md gradient-electric text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Visit Our Blog <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BlogPage;
