import { motion } from "framer-motion";
import workshopImg from "@/assets/workshop.jpg";
import { MapPin, Sparkles, Paintbrush, Droplets, Car, Wrench, Shield, Gauge } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const locations = [
  {
    name: "KZN North Coast",
    services: ["Car detailing", "Dry ice blasting", "Classic car restoration"],
  },
  {
    name: "KwaDukuza",
    services: ["Car detailing", "Panel beating and spray painting", "Dry ice blasting", "Car show prep"],
  },
  {
    name: "iLembe",
    services: ["Professional car detailing"],
  },
];

const serviceClusters = [
  {
    num: "01",
    title: "Dry Ice Blasting",
    icon: Sparkles,
    items: ["Engine bay", "Underbody", "Restoration cleaning", "Non-abrasive cleaning"],
  },
  {
    num: "02",
    title: "Detailing",
    icon: Sparkles,
    items: ["Paint correction", "Polishing", "Swirl removal", "Deep interior clean", "Show car detailing"],
  },
  {
    num: "03",
    title: "Panel & Paint",
    icon: Paintbrush,
    items: ["Panel beating", "Respray", "Paint matching", "Body repair", "Classic car paintwork"],
  },
  {
    num: "04",
    title: "Hydro Dipping",
    icon: Droplets,
    items: ["Hydro graphics", "Hydro dip trims", "Custom interior trim", "Carbon look dip"],
  },
  {
    num: "05",
    title: "Car Wash",
    icon: Car,
    items: ["Premium car wash", "Safe wash", "Swirl-free wash"],
  },
  {
    num: "06",
    title: "Mechanical",
    icon: Wrench,
    items: ["Mechanical repairs", "Servicing", "Build support", "Pre-trip inspection", "Project builds"],
  },
  {
    num: "07",
    title: "Weatherproofing & Seals",
    icon: Shield,
    items: ["Car rubber replacement", "Weather seal installation"],
  },
  {
    num: "08",
    title: "Stance & Suspension",
    icon: Gauge,
    items: ["Air ride system installation", "Suspension tuning"],
  },
];

const About = () => (
  <div className="min-h-screen pt-24 pb-16">
    {/* Hero */}
    <div className="container mx-auto px-6 mb-16">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-mono-tech text-xs text-primary mb-2"
      >
        About Us
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, ease }}
        className="text-4xl md:text-5xl font-bold max-w-2xl"
      >
        Vintage Soul.
        <br />
        Modern DNA.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, ease }}
        className="text-muted-foreground mt-4 max-w-lg leading-relaxed"
      >
        From detailing to full builds, we deliver precision automotive care across KwaZulu-Natal.
      </motion.p>
    </div>

    {/* Workshop Image */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease }}
      className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden"
    >
      <img
        src={workshopImg}
        alt="The workshop"
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      <div className="absolute bottom-8 left-0 right-0 container mx-auto px-6">
        <p className="font-mono-tech text-xs text-primary">The Old School Car Bin</p>
      </div>
    </motion.div>

    {/* Core Locations */}
    <section className="py-24 px-6">
      <div className="container mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono-tech text-xs text-primary mb-4"
        >
          Where We Operate
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="text-3xl md:text-4xl font-bold mb-16"
        >
          Core Locations
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5, ease }}
              className="border border-border/50 rounded-sm p-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={16} className="text-primary" />
                <h3 className="text-xl font-bold">{loc.name}</h3>
              </div>
              <ul className="space-y-2">
                {loc.services.map((s) => (
                  <li key={s} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1.5 block w-1 h-1 rounded-full bg-primary shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Service Clusters */}
    <section className="border-t border-border/30 py-24 px-6">
      <div className="container mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono-tech text-xs text-primary mb-4"
        >
          What We Do
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="text-3xl md:text-4xl font-bold mb-16"
        >
          Service Clusters
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceClusters.map((cluster, i) => {
            const Icon = cluster.icon;
            return (
              <motion.div
                key={cluster.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease }}
                className="border border-border/50 rounded-sm p-6 group hover:border-primary/30 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-2xl text-primary/30">{cluster.num}</span>
                  <Icon size={18} className="text-primary/50 group-hover:text-primary transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold mb-3">{cluster.title}</h3>
                <ul className="space-y-1.5">
                  {cluster.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="mt-1.5 block w-1 h-1 rounded-full bg-primary/40 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  </div>
);

export default About;
