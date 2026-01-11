export type Language = 'en' | 'de';

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      products: 'Products',
      blogs: 'Blogs',
      about: 'About Us',
      contact: 'Contact Us',
      careers: 'Careers',
      requestDemo: 'Request Demo',
    },
    // Hero
    hero: {
      title: 'New Intelligence.',
      titleHighlight: 'Next Generation.',
      subtitle: 'Intelligent software platforms designed to streamline operations, improve decision-making, and scale businesses across industries.',
      cta1: 'Request a Demo',
      cta2: 'Contact Us',
    },
    // Trust Strip
    trust: {
      item1: 'Intelligent software platforms',
      item2: 'Secure & scalable architecture',
      item3: 'Industry-ready systems',
      item4: 'Cloud-native solutions',
    },
    // Who We Are
    whoWeAre: {
      title: 'Who We Are',
      description: 'Neuwex AI builds intelligent systems that help organizations work smarter, reduce complexity, and unlock growth.',
      stat1: '14+',
      stat1Label: 'Products',
      stat2: '2024',
      stat2Label: 'Founded',
      stat3: 'Multi-Industry',
      stat3Label: 'Focus',
    },
    // Our Story
    ourStory: {
      title: 'Our Story',
      item1: 'Building AI-first software platforms',
      item2: 'Driving automation and efficiency',
      item3: 'Engineering scalable systems',
      item4: 'Innovation meets enterprise reliability',
    },
    // Leadership
    leadership: {
      title: 'Leadership Team',
    },
    // Timeline
    timeline: {
      title: 'Our Journey',
      year1: '2024',
      year1Event: 'Founded',
      year2: '2025',
      year2Event: 'Product Expansion',
      year3: '2026',
      year3Event: 'Platform Growth',
      year4: 'Today',
      year4Event: 'Multi-Industry Solutions',
    },
    // Products
    products: {
      title: 'Our Products',
      exploreAll: 'Explore All Products',
    },
    // Partners
    partners: {
      title: 'Our Hiring Partners',
    },
    // Vision
    vision: {
      title: 'Vision & Culture',
      description: 'We believe in building intelligent systems with integrity, innovation, and long-term impact.',
    },
    // Contact
    contact: {
      title: 'Contact Us',
      cta: "Let's Build Intelligent Systems Together",
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
    },
    // Footer
    footer: {
      followUs: 'Follow us on:',
      legal: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      contactUs: 'Contact Us',
      copyright: 'Copyright © 2026 Neuwex AI. All rights reserved.',
    },
  },
  de: {
    // Navigation
    nav: {
      home: 'Startseite',
      products: 'Produkte',
      blogs: 'Blog',
      about: 'Über Uns',
      contact: 'Kontakt',
      careers: 'Karriere',
      requestDemo: 'Demo Anfragen',
    },
    // Hero
    hero: {
      title: 'Neue Intelligenz.',
      titleHighlight: 'Nächste Generation.',
      subtitle: 'Intelligente Softwareplattformen zur Optimierung von Abläufen, besseren Entscheidungen und skalierbarem Wachstum.',
      cta1: 'Demo Anfragen',
      cta2: 'Kontakt',
    },
    // Trust Strip
    trust: {
      item1: 'Intelligente Softwareplattformen',
      item2: 'Sichere & skalierbare Architektur',
      item3: 'Branchenfertige Systeme',
      item4: 'Cloud-native Lösungen',
    },
    // Who We Are
    whoWeAre: {
      title: 'Wer Wir Sind',
      description: 'Neuwex AI entwickelt intelligente Systeme zur Effizienzsteigerung und nachhaltigem Unternehmenswachstum.',
      stat1: '14+',
      stat1Label: 'Produkte',
      stat2: '2024',
      stat2Label: 'Gegründet',
      stat3: 'Multi-Industrie',
      stat3Label: 'Fokus',
    },
    // Our Story
    ourStory: {
      title: 'Unsere Geschichte',
      item1: 'Entwicklung intelligenter Softwareplattformen',
      item2: 'Automatisierung und Effizienzsteigerung',
      item3: 'Skalierbare Systemarchitekturen',
      item4: 'Innovation trifft Unternehmenssicherheit',
    },
    // Leadership
    leadership: {
      title: 'Führungsteam',
    },
    // Timeline
    timeline: {
      title: 'Unsere Reise',
      year1: '2024',
      year1Event: 'Gegründet',
      year2: '2025',
      year2Event: 'Produkterweiterung',
      year3: '2026',
      year3Event: 'Plattformwachstum',
      year4: 'Heute',
      year4Event: 'Multi-Industrie Lösungen',
    },
    // Products
    products: {
      title: 'Unsere Produkte',
      exploreAll: 'Alle Produkte Entdecken',
    },
    // Partners
    partners: {
      title: 'Unsere Einstellungspartner',
    },
    // Vision
    vision: {
      title: 'Vision & Kultur',
      description: 'Wir glauben an intelligente Systeme mit Integrität, Innovation und nachhaltiger Wirkung.',
    },
    // Contact
    contact: {
      title: 'Kontakt',
      cta: 'Lassen Sie uns intelligente Systeme entwickeln',
      name: 'Name',
      email: 'E-Mail',
      message: 'Nachricht',
      send: 'Nachricht Senden',
    },
    // Footer
    footer: {
      followUs: 'Folgen Sie uns auf:',
      legal: 'Rechtliches',
      privacy: 'Datenschutzrichtlinie',
      terms: 'Allgemeine Geschäftsbedingungen',
      contactUs: 'Kontakt',
      copyright: 'Copyright © 2026 Neuwex AI. Alle Rechte vorbehalten.',
    },
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
