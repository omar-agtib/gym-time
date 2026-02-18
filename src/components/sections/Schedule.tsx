import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatedSection } from "../AnimatedSection";
import { gymConfig } from "../../config/gym";
import { Button } from "../ui/button";

export function Schedule() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const [activeDay, setActiveDay] = useState("monday");

  const filteredClasses = gymConfig.schedule.classes.filter(
    (c) => c.day === activeDay && (filter === "all" || c.classType === filter),
  );

  return (
    <section id="schedule" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("schedule.title")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("schedule.subtitle")}
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          {/* Class type filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {gymConfig.schedule.classTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {type === "all"
                  ? t("schedule.filterAll")
                  : t(`schedule.${type}`)}
              </button>
            ))}
          </div>

          {/* Day tabs */}
          <div className="flex overflow-x-auto gap-2 mb-8 pb-2">
            {gymConfig.schedule.days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-6 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeDay === day
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {t(`schedule.${day}`)}
              </button>
            ))}
          </div>

          {/* Classes grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredClasses.length === 0 ? (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                No classes scheduled
              </div>
            ) : (
              filteredClasses.map((cls, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="text-2xl font-display font-bold text-foreground mb-1">
                    {cls.time}
                  </div>
                  <div className="text-primary font-semibold mb-1">
                    {t(`schedule.${cls.classType}`)}
                  </div>
                  <div className="text-muted-foreground text-sm mb-4">
                    {t(`trainers.${cls.trainer}.name`)}
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    {t("schedule.book")}
                  </Button>
                </div>
              ))
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
