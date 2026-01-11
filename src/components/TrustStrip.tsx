import { motion } from 'framer-motion';
import { Cpu, Shield, Building2, Cloud } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TrustStrip = () => {
  const { t } = useLanguage();

  const items = [
    { icon: Cpu, text: t.trust.item1 },
    { icon: Shield, text: t.trust.item2 },
    { icon: Building2, text: t.trust.item3 },
    { icon: Cloud, text: t.trust.item4 },
  ];

  return (
    <section className="py-12 border-y border-border bg-secondary/30">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon size={20} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
