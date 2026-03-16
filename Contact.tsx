import { motion } from "framer-motion";
import { Phone, Mail, ShoppingBag, MessageCircle } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const Contact = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono-tech text-xs text-primary mb-2"
        >
          Get In Touch
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, ease }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Contact Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, ease }}
          className="text-muted-foreground mb-12 max-w-lg leading-relaxed"
        >
          Reach out to us via WhatsApp, email, or follow us on social media.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/27738147691"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, ease }}
            className="group border border-border/50 rounded-sm p-8 hover:border-primary/50 transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6 text-primary mb-4" />
            <p className="font-mono-tech text-xs text-muted-foreground mb-2">WhatsApp</p>
            <p className="text-lg font-semibold group-hover:text-primary transition-colors">073 814 7691</p>
          </motion.a>

          {/* General Inquiries */}
          <motion.a
            href="mailto:info@theoldschoolcarbin.co.za"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, ease }}
            className="group border border-border/50 rounded-sm p-8 hover:border-primary/50 transition-all duration-300"
          >
            <Mail className="w-6 h-6 text-primary mb-4" />
            <p className="font-mono-tech text-xs text-muted-foreground mb-2">General Inquiries</p>
            <p className="text-lg font-semibold group-hover:text-primary transition-colors break-all">info@theoldschoolcarbin.co.za</p>
          </motion.a>

          {/* Sales & Commissions */}
          <motion.a
            href="mailto:sales@theoldschoolcarbin.co.za"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ease }}
            className="group border border-border/50 rounded-sm p-8 hover:border-primary/50 transition-all duration-300"
          >
            <ShoppingBag className="w-6 h-6 text-primary mb-4" />
            <p className="font-mono-tech text-xs text-muted-foreground mb-2">Sales & Commissions</p>
            <p className="text-lg font-semibold group-hover:text-primary transition-colors break-all">sales@theoldschoolcarbin.co.za</p>
          </motion.a>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, ease }}
            className="border border-border/50 rounded-sm p-8 space-y-4"
          >
            <Phone className="w-6 h-6 text-primary mb-2" />
            <p className="font-mono-tech text-xs text-muted-foreground mb-2">Follow Us</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.tiktok.com/@ruben2311naidoo?_r=1&_t=ZS-94F90ebHebq"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                TikTok →
              </a>
              <a
                href="https://www.facebook.com/share/1D8xzEjnxw/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Facebook →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
