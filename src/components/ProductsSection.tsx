import { motion } from 'framer-motion';
import { 
  Brain, TrendingUp, Users,
  Building2, BookOpen,
  Clock, Stethoscope, GraduationCap, Briefcase,
  Home, Plane, BookMarked, Headphones, Dumbbell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

const featuredProducts = [
  {
    name: 'Lunerm',
    description: { en: 'Laundry operations & billing platform', de: 'Wäschereiplattform & Abrechnungssystem' },
    icon: Building2,
    capabilities: ['Demand Forecasting', 'Smart Pricing', 'Customer Analytics', 'Revenue Prediction'],
  },
  {
    name: 'Stayern',
    description: { en: 'Hotel booking & property management system', de: 'Hotelbuchungs- & Immobilienverwaltungssystem' },
    icon: Home,
    capabilities: ['Dynamic Pricing', 'Occupancy Prediction', 'Guest Insights', 'Intelligent Assistance'],
  },
  {
    name: 'Commerly',
    description: { en: 'Unified digital commerce platform', de: 'Einheitliche digitale Handelsplattform' },
    icon: TrendingUp,
    capabilities: ['Product Recommendations', 'Inventory Forecasting', 'Sales Prediction', 'Personalization'],
  },
  {
    name: 'Edunest',
    description: { en: 'Education & academic management system', de: 'Bildungs- & Schulverwaltungssystem' },
    icon: GraduationCap,
    capabilities: ['Performance Analytics', 'Learning Pattern Detection', 'Automated Reports', 'Attendance Intelligence'],
  },
];

const additionalProducts = [
  { name: 'Timelogic', description: { en: 'Project time & productivity system', de: 'Projektzeit- & Produktivitätssystem' }, icon: Clock },
  { name: 'Medisync', description: { en: 'Healthcare scheduling platform', de: 'Gesundheitsplanungsplattform' }, icon: Stethoscope },
  { name: 'Learnory', description: { en: 'Digital learning ecosystem', de: 'Digitales Lernökosystem' }, icon: BookOpen },
  { name: 'RISE', description: { en: 'Project execution & CRM', de: 'Projektdurchführung & CRM' }, icon: Briefcase },
  { name: 'Peopleware', description: { en: 'HR & workforce system', de: 'HR- & Personalsystem' }, icon: Users },
  { name: 'Estateflow', description: { en: 'Real estate engagement platform', de: 'Immobilien-Engagement-Plattform' }, icon: Building2 },
  { name: 'Airnest', description: { en: 'Flight booking platform', de: 'Flugbuchungsplattform' }, icon: Plane },
  { name: 'Readwell', description: { en: 'Digital publishing platform', de: 'Digitale Veröffentlichungsplattform' }, icon: BookMarked },
  { name: 'Helpdeskly', description: { en: 'Customer support platform', de: 'Kundensupportplattform' }, icon: Headphones },
  { name: 'Fitcore', description: { en: 'Fitness & wellness platform', de: 'Fitness- & Wellnessplattform' }, icon: Dumbbell },
];

const ProductsSection = () => {
  const { language, t } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="products" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient">{t.products.title}</span>
          </h2>
        </motion.div>

        {/* Featured Products Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-glow rounded-2xl p-6"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
                  <product.icon size={24} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-1">{product.name}</h3>
                  <p className="text-muted-foreground text-sm">{product.description[language]}</p>
                </div>
              </div>
              
              {/* AI Capabilities */}
              <div className="flex flex-wrap gap-2">
                {product.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                  >
                    <Brain size={12} />
                    {cap}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Products Carousel */}
        <div 
          className="relative overflow-hidden mb-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            className="flex gap-4"
            style={{
              animation: isPaused ? 'none' : 'scroll 40s linear infinite',
              width: 'max-content',
            }}
          >
            {[...additionalProducts, ...additionalProducts].map((product, index) => (
              <div
                key={`${product.name}-${index}`}
                className="w-64 shrink-0 card-glow rounded-xl p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <product.icon size={20} className="text-primary" />
                  </div>
                  <h4 className="font-display font-semibold text-foreground">{product.name}</h4>
                </div>
                <p className="text-muted-foreground text-sm">{product.description[language]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button variant="hero" size="lg" asChild>
            <a href="#contact">{t.products.exploreAll}</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
