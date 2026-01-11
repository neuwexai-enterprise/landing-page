import { motion } from 'framer-motion';
import { Sparkles, Target, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const VisionSection = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Sparkles, label: { en: 'Innovation', de: 'Innovation' } },
    { icon: Target, label: { en: 'Integrity', de: 'Integrität' } },
    { icon: Heart, label: { en: 'Impact', de: 'Wirkung' } },
  ];

  const { language } = useLanguage();

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            <span className="text-gradient">{t.vision.title}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground mb-12"
          >
            {t.vision.description}
          </motion.p>

          {/* Values */}
          <div className="flex flex-wrap justify-center gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.label.en}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20"
              >
                <value.icon size={20} className="text-primary" />
                <span className="font-medium text-foreground">{value.label[language]}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
