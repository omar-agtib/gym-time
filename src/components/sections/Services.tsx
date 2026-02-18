import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Dumbbell, Zap, Heart, User, Users, Apple } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { Button } from "../ui/button";

const serviceIcons: Record<string, React.ReactNode> = {
  weightTraining: <Dumbbell className="h-8 w-8" />,
  crossfit: <Zap className="h-8 w-8" />,
  cardio: <Heart className="h-8 w-8" />,
  personalCoaching: <User className="h-8 w-8" />,
  groupClasses: <Users className="h-8 w-8" />,
  nutrition: <Apple className="h-8 w-8" />,
};

const services = [
  "weightTraining",
  "crossfit",
  "cardio",
  "personalCoaching",
  "groupClasses",
  "nutrition",
];

export function Services() {
  const { t } = useTranslation();

  return (
    <section id="services" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("services.title")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("services.subtitle")}
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {serviceIcons[service]}
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {t(`services.${service}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {t(`services.${service}.description`)}
                </p>
                <Button
                  variant="ghost"
                  className="text-primary p-0 h-auto font-semibold hover:bg-transparent hover:text-primary/80"
                >
                  {t("services.learnMore")} →
                </Button>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
