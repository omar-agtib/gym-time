import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { gymConfig } from "../../config/gym";

export function Trainers() {
  const { t } = useTranslation();

  return (
    <section id="trainers" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("trainers.title")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("trainers.subtitle")}
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gymConfig.trainers.map((trainer, i) => (
            <AnimatedSection key={trainer.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl overflow-hidden bg-card border border-border"
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-accent/10">
                  <img
                    src={trainer.image}
                    alt={t(`trainers.${trainer.id}.name`)}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 flex gap-2">
                    <a
                      href={trainer.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 w-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                    <a
                      href={trainer.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 w-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary transition-colors"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {t(`trainers.${trainer.id}.name`)}
                  </h3>
                  <p className="text-primary text-sm font-medium">
                    {t(`trainers.${trainer.id}.specialty`)}
                  </p>
                  <p className="text-muted-foreground text-xs mt-1">
                    {t(`trainers.${trainer.id}.experience`)}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
