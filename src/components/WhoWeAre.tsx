import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const WhoWeAre = () => {
  const { t } = useLanguage();

  const stats = [
    { value: t.whoWeAre.stat1, label: t.whoWeAre.stat1Label },
    { value: t.whoWeAre.stat2, label: t.whoWeAre.stat2Label },
    { value: t.whoWeAre.stat3, label: t.whoWeAre.stat3Label },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial opacity-50" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-gradient">{t.whoWeAre.title}</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              {t.whoWeAre.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="font-display text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent p-8 card-elevated">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-primary flex items-center justify-center glow-primary">
                    <span className="text-4xl font-display font-bold text-primary-foreground">N</span>
                  </div>
                  <span className="text-lg font-display font-semibold text-foreground">Neuwex AI</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
