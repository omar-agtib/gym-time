import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { gymConfig } from "../../config/gym";
import { Button } from "../ui/button";

export function Pricing() {
  const { t } = useTranslation();
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("pricing.title")}
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              {t("pricing.subtitle")}
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-4 bg-background rounded-full p-1 border border-border">
              <button
                onClick={() => setYearly(false)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${!yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {t("pricing.monthly")}
              </button>
              <button
                onClick={() => setYearly(true)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${yearly ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {t("pricing.yearly")}
              </button>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {gymConfig.pricingPlans.map((plan, i) => {
            const price = yearly
              ? Math.round(plan.yearlyPrice / 12)
              : plan.price;
            const features = t(`pricing.${plan.id}.features`, {
              returnObjects: true,
            }) as string[];

            return (
              <AnimatedSection key={plan.id} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className={`relative rounded-2xl p-8 border transition-all ${
                    plan.recommended
                      ? "bg-primary/5 border-primary shadow-xl shadow-primary/10 scale-105"
                      : "bg-background border-border hover:border-primary/30"
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="h-3 w-3" /> {t("pricing.recommended")}
                    </div>
                  )}

                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    {t(`pricing.${plan.id}.name`)}
                  </h3>

                  <div className="mb-6">
                    <span className="font-display text-5xl font-bold text-primary">
                      {price}
                    </span>
                    <span className="text-muted-foreground text-sm ml-1">
                      {gymConfig.currency}
                      {t("pricing.perMonth")}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {features.map((feature, j) => (
                      <li
                        key={j}
                        className="flex items-center gap-3 text-sm text-foreground"
                      >
                        <Check className="h-4 w-4 text-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${plan.recommended ? "" : "variant-outline"}`}
                    variant={plan.recommended ? "default" : "outline"}
                  >
                    {t("pricing.choosePlan")}
                  </Button>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
