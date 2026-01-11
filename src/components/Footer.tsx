import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, Instagram, Facebook, Twitter, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  const { t, language } = useLanguage();

  const socialLinks = [
    { icon: MessageCircle, href: '#', label: 'WhatsApp' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'X' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Send, href: '#', label: 'Telegram' },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Social Links */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">
              {t.footer.followUs}
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">
              {t.footer.legal}
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.neuwexai.com/privacy-policy"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a
                  href="https://www.neuwexai.com/terms-and-conditions"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t.footer.terms}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">
              {t.footer.contactUs}
            </h3>
            <address className="not-italic text-muted-foreground space-y-2 text-sm">
              <p>
                <a href="tel:+917200417645" className="hover:text-foreground transition-colors">
                  +91-7200417645
                </a>
              </p>
              <p>
                <a href="mailto:support@neuwexai.com" className="hover:text-foreground transition-colors">
                  support@neuwexai.com
                </a>
              </p>
              <p>
                <a href="https://www.neuwexai.com" className="hover:text-foreground transition-colors">
                  www.neuwexai.com
                </a>
              </p>
              <p className="pt-2">
                Neuwex AI<br />
                TVH Belicia Towers<br />
                Raja Annamalai Puram<br />
                Chennai, Tamil Nadu 600028<br />
                India
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-secondary/50 border-t border-border">
        <div className="container-custom py-4">
          <p className="text-center text-sm text-muted-foreground">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
