import { useState } from "react";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "../../config/gym";
import { AnimatedSection } from "../AnimatedSection";

const categories = ["all", "gym", "classes", "events"];

export function Gallery() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items = gymConfig.gallery.filter(
    (item) => filter === "all" || item.category === filter,
  );

  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("gallery.title")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("gallery.subtitle")}
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="flex justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {t(`gallery.${cat}`)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setLightbox(item.src)}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer bg-gradient-to-br from-primary/10 to-accent/10"
              >
                <img
                  src={item.src}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Lightbox */}
        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightbox(null)}
            >
              <button
                className="absolute top-6 right-6 text-white hover:text-primary"
                onClick={() => setLightbox(null)}
              >
                <X className="h-8 w-8" />
              </button>
              <motion.img
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                src={lightbox}
                alt=""
                className="max-w-full max-h-[80vh] rounded-xl object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
