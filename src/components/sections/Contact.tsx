import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { gymConfig } from "../../config/gym";

export function Contact() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("contact.title")}
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("contact.subtitle")}
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Form */}
          <AnimatedSection>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  placeholder={t("contact.name")}
                  required
                  className="bg-background"
                />
                <Input
                  type="email"
                  placeholder={t("contact.email")}
                  required
                  className="bg-background"
                />
              </div>
              <Input
                type="tel"
                placeholder={t("contact.phone")}
                className="bg-background"
              />
              <Textarea
                placeholder={t("contact.message")}
                required
                rows={5}
                className="bg-background resize-none"
              />
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={sent}
              >
                {sent ? t("contact.success") : t("contact.send")}
              </Button>
            </form>
          </AnimatedSection>

          {/* Info + Map */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {t("contact.address")}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      {gymConfig.address}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Phone</div>
                    <div className="text-muted-foreground text-sm">
                      {gymConfig.phone}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Email</div>
                    <div className="text-muted-foreground text-sm">
                      {gymConfig.email}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {t("contact.hours")}
                    </div>
                    {gymConfig.openingHours.map((h) => (
                      <div
                        key={h.days}
                        className="text-muted-foreground text-sm"
                      >
                        {t(`contact.${h.days}`)}: {h.hours}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-border h-64">
                <iframe
                  src={gymConfig.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gym Location"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
