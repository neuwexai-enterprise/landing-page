import { motion } from 'framer-motion';
import { Brain, Zap, Boxes, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const OurStory = () => {
  const { t } = useLanguage();

  const items = [
    { icon: Brain, text: t.ourStory.item1 },
    { icon: Zap, text: t.ourStory.item2 },
    { icon: Boxes, text: t.ourStory.item3 },
    { icon: ShieldCheck, text: t.ourStory.item4 },
  ];

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-video rounded-2xl overflow-hidden card-elevated">
              <div className="w-full h-full bg-gradient-to-br from-primary/10 via-accent/5 to-transparent flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 p-8">
                  {items.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center"
                    >
                      <item.icon size={32} className="text-primary" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
              <span className="text-gradient">{t.ourStory.title}</span>
            </h2>

            <div className="space-y-6">
              {items.map((item, index) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon size={24} className="text-primary" />
                  </div>
                  <p className="text-muted-foreground pt-2">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
