import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const leaders = [
  {
    name: 'Alex Chen',
    role: { en: 'CEO & Co-Founder', de: 'CEO & Mitgründer' },
    description: { en: 'Visionary leader with 15+ years in AI and enterprise software.', de: 'Visionärer Leiter mit über 15 Jahren Erfahrung in KI und Unternehmenssoftware.' },
    linkedin: '#',
  },
  {
    name: 'Sarah Mueller',
    role: { en: 'CTO', de: 'CTO' },
    description: { en: 'Expert in scalable architecture and machine learning systems.', de: 'Expertin für skalierbare Architekturen und maschinelle Lernsysteme.' },
    linkedin: '#',
  },
  {
    name: 'Raj Patel',
    role: { en: 'Head of Product', de: 'Produktleiter' },
    description: { en: 'Product strategist focused on user-centric AI solutions.', de: 'Produktstratege mit Fokus auf nutzerzentrierte KI-Lösungen.' },
    linkedin: '#',
  },
];

const LeadershipSection = () => {
  const { t, language } = useLanguage();

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-gradient">{t.leadership.title}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-glow rounded-2xl p-6 text-center"
            >
              {/* Avatar Placeholder */}
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 flex items-center justify-center">
                <span className="text-3xl font-display font-bold text-primary">
                  {leader.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-1">
                {leader.name}
              </h3>
              <p className="text-primary font-medium text-sm mb-3">{leader.role[language]}</p>
              <p className="text-muted-foreground text-sm mb-4">{leader.description[language]}</p>

              <a
                href={leader.linkedin}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label={`${leader.name} LinkedIn`}
              >
                <Linkedin size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
