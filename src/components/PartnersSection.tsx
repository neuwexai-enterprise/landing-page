import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const partners = [
  'TechCorp', 'InnovateLabs', 'FutureScale', 'DataDriven', 
  'CloudFirst', 'AIWorks', 'SmartSystems', 'NexGen'
];

const PartnersSection = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="text-gradient">{t.partners.title}</span>
          </h2>
        </motion.div>

        {/* Logo Carousel */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll hover:[animation-play-state:paused]" style={{ width: 'max-content' }}>
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner}-${index}`}
                className="mx-8 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
              >
                <div className="w-40 h-16 rounded-lg bg-secondary/50 flex items-center justify-center border border-border/50 hover:border-primary/30 transition-colors">
                  <span className="font-display font-semibold text-muted-foreground hover:text-foreground transition-colors">
                    {partner}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
