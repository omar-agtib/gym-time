import { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useInView } from "framer-motion";
import { AnimatedSection } from "../AnimatedSection";
import { gymConfig } from "../../config/gym";
import gymImo from "../../assets/gym-imo.jpg";

function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl sm:text-5xl font-bold text-primary">
        {count}+
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

export function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("about.title")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("about.subtitle")}
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <AnimatedSection>
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
              <img
                src={gymImo}
                alt="IRONFORGE Gym"
                className="w-full h-full object-cover"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              <p className="text-foreground leading-relaxed text-lg">
                {t("about.description")}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.philosophy")}
              </p>
              <button
                onClick={() =>
                  document
                    .getElementById("trainers")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-primary font-semibold hover:underline inline-flex items-center gap-2"
              >
                {t("about.meetTrainers")} →
              </button>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-2xl bg-card border border-border">
            <AnimatedCounter
              target={gymConfig.stats.years}
              label={t("about.years")}
            />
            <AnimatedCounter
              target={gymConfig.stats.members}
              label={t("about.members")}
            />
            <AnimatedCounter
              target={gymConfig.stats.trainers}
              label={t("about.trainers")}
            />
            <AnimatedCounter
              target={gymConfig.stats.classes}
              label={t("about.classes")}
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
