import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext';

interface SEOHeadProps {
  title?: string;
  description?: string;
}

const SEOHead = ({ title, description }: SEOHeadProps) => {
  const { language } = useLanguage();

  const defaultTitle = language === 'en' 
    ? 'Neuwex AI | Intelligent Software Platforms' 
    : 'Neuwex AI | Intelligente Softwareplattformen';
  
  const defaultDescription = language === 'en'
    ? 'Neuwex AI builds intelligent software platforms that automate operations, enhance decision-making, and scale businesses across industries.'
    : 'Neuwex AI entwickelt intelligente Softwareplattformen zur Automatisierung von Abläufen, Verbesserung von Entscheidungen und Skalierung von Unternehmen.';

  const pageTitle = title || defaultTitle;
  const pageDescription = description || defaultDescription;

  return (
    <Helmet>
      <html lang={language} />
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      
      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.neuwexai.com" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:site_name" content="Neuwex AI" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      
      {/* hreflang */}
      <link rel="alternate" hrefLang="en" href="https://www.neuwexai.com?lang=en" />
      <link rel="alternate" hrefLang="de" href="https://www.neuwexai.com?lang=de" />
      <link rel="alternate" hrefLang="x-default" href="https://www.neuwexai.com" />
      
      {/* Canonical */}
      <link rel="canonical" href="https://www.neuwexai.com" />
    </Helmet>
  );
};

export default SEOHead;
