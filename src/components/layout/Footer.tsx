import { useTranslation } from "react-i18next";
import {
  Instagram,
  Facebook,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { gymConfig } from "../../config/gym";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const navItems = [
  "home",
  "about",
  "services",
  "trainers",
  "pricing",
  "schedule",
  "gallery",
  "contact",
];

export function Footer() {
  const { t } = useTranslation();
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="font-display text-2xl font-bold text-primary mb-4">
              {gymConfig.logo} {gymConfig.name}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={gymConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={gymConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={gymConfig.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-foreground mb-4">
              {t("footer.quickLinks")}
            </h3>
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
                >
                  {t(`nav.${item}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-foreground mb-4">
              {t("footer.contactInfo")}
            </h3>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                {gymConfig.address}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                {gymConfig.phone}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                {gymConfig.email}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-bold text-foreground mb-4">
              {t("footer.newsletter")}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t("footer.newsletterText")}
            </p>
            <div className="flex gap-2">
              <Input
                placeholder={t("footer.emailPlaceholder")}
                className="bg-background"
              />
              <Button className="shrink-0">{t("footer.subscribe")}</Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {gymConfig.name}. {t("footer.rights")}
          </p>
          <div className="flex gap-6">
            <button className="hover:text-primary transition-colors">
              {t("footer.privacy")}
            </button>
            <button className="hover:text-primary transition-colors">
              {t("footer.terms")}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
