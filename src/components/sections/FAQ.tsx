import { useTranslation } from "react-i18next";
import { AnimatedSection } from "../AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { gymConfig } from "../../config/gym";

export function FAQ() {
  const { t } = useTranslation();

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {t("faq.title")}
            </h2>
            <p className="text-muted-foreground text-lg">{t("faq.subtitle")}</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {gymConfig.faqs.map((faqId) => (
                <AccordionItem
                  key={faqId}
                  value={faqId}
                  className="border border-border rounded-xl px-6 data-[state=open]:bg-card"
                >
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                    {t(`faq.${faqId}.question`)}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {t(`faq.${faqId}.answer`)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
