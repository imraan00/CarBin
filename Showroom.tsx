import { useState } from "react";
import { motion } from "framer-motion";
import CarCard from "@/components/CarCard";
import ferrariImg from "@/assets/car-ferrari.jpg";
import jaguarImg from "@/assets/car-jaguar.jpg";
import porscheImg from "@/assets/car-porsche.jpg";
import mercedesImg from "@/assets/car-mercedes.jpg";
import astonImg from "@/assets/car-aston.jpg";
import fordImg from "@/assets/car-ford.jpg";

const ease = [0.16, 1, 0.3, 1] as const;

const cars = [
  { image: ferrariImg, year: "1962", model: "Ferrari 250 GT", price: "$385,000", specs: "3.0L V12 · 240HP · 14,200 MI", category: "Italian" },
  { image: jaguarImg, year: "1966", model: "Jaguar E-Type", price: "$195,000", specs: "4.2L I6 · 265HP · 31,400 MI", category: "British" },
  { image: porscheImg, year: "1974", model: "Porsche 911 Carrera RS", price: "$245,000", specs: "2.7L Flat-6 · 210HP · 42,100 MI", category: "Air-Cooled", status: "Reserved" },
  { image: mercedesImg, year: "1955", model: "Mercedes-Benz 300SL", price: "$1,450,000", specs: "3.0L I6 · 215HP · 18,600 MI", category: "Restomod" },
  { image: astonImg, year: "1964", model: "Aston Martin DB5", price: "$825,000", specs: "4.0L I6 · 282HP · 22,300 MI", category: "British" },
  { image: fordImg, year: "1966", model: "Ford GT40 MK I", price: "$4,200,000", specs: "4.7L V8 · 380HP · 8,900 MI", category: "Restomod" },
];

const filters = ["All", "Air-Cooled", "Italian", "British", "Restomod"];

const Showroom = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? cars : cars.filter((c) => c.category === active);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <div className="container mx-auto px-6 mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono-tech text-xs text-primary mb-2"
        >
          Inventory
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, ease }}
          className="text-4xl md:text-5xl font-bold"
        >
          The Showroom
        </motion.h1>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-16 z-40 border-y border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-3 flex gap-4 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`font-mono-tech text-xs whitespace-nowrap px-4 py-2 rounded-sm transition-all duration-200 ${
                active === f
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6 mt-8">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filtered.map((car, i) => (
            <motion.div
              key={car.model}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease }}
              layout
            >
              <CarCard {...car} />
            </motion.div>
          ))}
        </motion.div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground font-mono-tech text-sm mt-16">
            No vehicles in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default Showroom;
