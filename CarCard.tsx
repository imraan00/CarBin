import { motion } from "framer-motion";

interface CarCardProps {
  image: string;
  year: string;
  model: string;
  price: string;
  specs: string;
  status?: string;
}

const CarCard = ({ image, year, model, price, specs, status = "Available" }: CarCardProps) => (
  <motion.div
    whileHover={{ y: -4 }}
    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    className="group relative border border-border/50 bg-muted/30 rounded-sm overflow-hidden"
  >
    <div className="aspect-video overflow-hidden">
      <motion.img
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        src={image}
        alt={`${year} ${model}`}
        className="object-cover w-full h-full"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span className="btn-industrial text-xs">View Build Sheet</span>
      </div>
    </div>
    <div className="p-4 flex justify-between items-end">
      <div>
        <p className="font-mono-tech text-xs text-primary">{status}</p>
        <h3 className="text-lg font-bold mt-1">{year} {model}</h3>
        <p className="font-mono text-xs text-muted-foreground mt-1">{specs}</p>
      </div>
      <span className="font-mono text-sm text-muted-foreground">{price}</span>
    </div>
  </motion.div>
);

export default CarCard;
