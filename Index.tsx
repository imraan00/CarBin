import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImg from "@/assets/car-hero.jpg";
import engineImg from "@/assets/spec-engine.jpg";
import chassisImg from "@/assets/spec-chassis.jpg";
import interiorImg from "@/assets/spec-interior.jpg";

const ease = [0.16, 1, 0.3, 1] as const;

const specTiles = [
  { img: engineImg, label: "Engine", desc: "4.0L Flat-Six. 390HP. Zero Compromise." },
  { img: chassisImg, label: "Chassis", desc: "Lightweight tubular steel. Track-bred geometry." },
  { img: interiorImg, label: "Interior", desc: "Hand-stitched leather. Period-correct instruments." },
];

const Index = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.img
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease }}
        src={heroImg}
        alt="Classic Porsche in studio"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease }}
          className="font-mono-tech text-xs text-primary mb-6"
        >
          The Old School Car Bin
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease }}
          className="text-5xl md:text-7xl font-bold text-gradient-hero leading-tight"
        >
          Vintage Soul.
          <br />
          Modern DNA.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6, ease }}
          className="text-muted-foreground mt-6 max-w-md mx-auto leading-relaxed"
        >
          Precision is the only legacy that lasts. We restore, refine, and deliver automotive perfection.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease }}
          className="mt-10"
        >
          <Link to="/showroom" className="btn-industrial">
            Enter Showroom
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Spec Tiles */}
    <section className="py-24 px-6">
      <div className="container mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono-tech text-xs text-primary mb-8"
        >
          The Craft
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specTiles.map((tile, i) => (
            <motion.div
              key={tile.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease }}
              className="group border border-border/50 rounded-sm overflow-hidden"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={tile.img}
                  alt={tile.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <p className="font-mono-tech text-xs text-primary">{tile.label}</p>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{tile.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 px-6 border-t border-border/30">
      <div className="container mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="text-3xl md:text-5xl font-bold"
        >
          Ready to find your machine?
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5, ease }}
          className="mt-8 flex gap-4 justify-center flex-wrap"
        >
          <Link to="/showroom" className="btn-primary-fill">View Inventory</Link>
          <Link to="/contact" className="btn-industrial">Make an Inquiry</Link>
        </motion.div>
      </div>
    </section>
  </div>
);

export default Index;
