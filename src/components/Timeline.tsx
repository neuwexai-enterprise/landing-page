import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const Timeline = () => {
  const { t } = useLanguage();

  const milestones = [
    { year: t.timeline.year1, event: t.timeline.year1Event },
    { year: t.timeline.year2, event: t.timeline.year2Event },
    { year: t.timeline.year3, event: t.timeline.year3Event },
    { year: t.timeline.year4, event: t.timeline.year4Event },
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-gradient">{t.timeline.title}</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 hidden md:block" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center"
              >
                {/* Dot */}
                <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary glow-primary z-10" />

                {/* Content */}
                <div className="md:pt-12">
                  <div className="inline-flex flex-col items-center p-6 card-glow rounded-xl">
                    <span className="font-display text-2xl md:text-3xl font-bold text-gradient mb-2">
                      {milestone.year}
                    </span>
                    <span className="text-sm text-muted-foreground">{milestone.event}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
