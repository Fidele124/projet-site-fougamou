import React, { useState, createContext, useContext } from 'react';
type Language = 'fr' | 'en';
interface Translations {
  [key: string]: {
    fr: string;
    en: string;
  };
}
const translations: Translations = {
  // Navigation
  'nav.home': {
    fr: 'Accueil',
    en: 'Home'
  },
  'nav.about': {
    fr: 'À propos',
    en: 'About'
  },
  'nav.governance': {
    fr: 'Gouvernance',
    en: 'Governance'
  },
  'nav.mayor': {
    fr: 'Le Maire',
    en: 'The Mayor'
  },
  'nav.council': {
    fr: 'Conseil Municipal',
    en: 'City Council'
  },
  'nav.services': {
    fr: 'Services',
    en: 'Services'
  },
  'nav.tourism': {
    fr: 'Tourisme',
    en: 'Tourism'
  },
  'nav.invest': {
    fr: 'Investir',
    en: 'Invest'
  },
  'nav.news': {
    fr: 'Actualités',
    en: 'News'
  },
  'nav.events': {
    fr: 'Événements',
    en: 'Events'
  },
  'nav.contact': {
    fr: 'Contact',
    en: 'Contact'
  },
  // Hero
  'hero.title': {
    fr: 'Fougamou, Cœur du Développement de la Ngounié',
    en: "Fougamou, Heart of Ngounié's Development"
  },
  'hero.subtitle': {
    fr: 'Portail Numérique Officiel de la Ville de Fougamou',
    en: 'Official Digital Portal of the City of Fougamou'
  },
  'hero.btn.discover': {
    fr: 'Découvrir Fougamou',
    en: 'Discover Fougamou'
  },
  'hero.btn.invest': {
    fr: 'Investir à Fougamou',
    en: 'Invest in Fougamou'
  },
  // Stats
  'stat.population': {
    fr: 'Population',
    en: 'Population'
  },
  'stat.area': {
    fr: 'Superficie (km²)',
    en: 'Area (km²)'
  },
  'stat.sites': {
    fr: 'Sites Touristiques',
    en: 'Tourist Sites'
  },
  'stat.sectors': {
    fr: 'Secteurs Économiques',
    en: 'Economic Sectors'
  },
  // Sections
  'section.mayor.title': {
    fr: 'Mot du Maire',
    en: 'Message from the Mayor'
  },
  'section.mayor.read_more': {
    fr: 'Lire le message complet',
    en: 'Read full message'
  },
  'section.quick_access.title': {
    fr: 'Accès Rapides',
    en: 'Quick Access'
  },
  'section.discover.title': {
    fr: 'Découvrir Fougamou',
    en: 'Discover Fougamou'
  },
  'section.tourism.title': {
    fr: 'Tourisme & Patrimoine',
    en: 'Tourism & Heritage'
  },
  'section.invest.title': {
    fr: 'Investir à Fougamou',
    en: 'Invest in Fougamou'
  },
  'section.news.title': {
    fr: 'Actualités Municipales',
    en: 'Municipal News'
  },
  'section.events.title': {
    fr: 'Agenda de la Ville',
    en: 'City Calendar'
  },
  'section.map.title': {
    fr: 'Carte Interactive',
    en: 'Interactive Map'
  },
  'section.gallery.title': {
    fr: 'Galerie Multimédia',
    en: 'Multimedia Gallery'
  },
  // Footer
  'footer.contact': {
    fr: 'Coordonnées',
    en: 'Contact Info'
  },
  'footer.links': {
    fr: 'Liens Utiles',
    en: 'Useful Links'
  },
  'footer.emergency': {
    fr: 'Urgences',
    en: 'Emergencies'
  },
  'footer.newsletter': {
    fr: 'Newsletter',
    en: 'Newsletter'
  },
  'footer.newsletter.desc': {
    fr: 'Restez informé des actualités de la ville.',
    en: 'Stay informed about city news.'
  },
  'footer.newsletter.placeholder': {
    fr: 'Votre adresse email',
    en: 'Your email address'
  },
  'footer.newsletter.btn': {
    fr: "S'inscrire",
    en: 'Subscribe'
  },
  'footer.rights': {
    fr: 'Tous droits réservés.',
    en: 'All rights reserved.'
  }
};
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);
export function LanguageProvider({ children }: {children: ReactNode;}) {
  const [language, setLanguage] = useState<Language>('fr');
  const t = (key: string): string => {
    if (!translations[key]) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    return translations[key][language];
  };
  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t
      }}>
      
      {children}
    </LanguageContext.Provider>);

}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}