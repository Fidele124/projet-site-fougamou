import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  ArrowRight } from
'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/Button';
export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary-950 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center font-display font-bold text-2xl">
                F
              </div>
              <div className="flex flex-col text-white">
                <span className="font-display font-bold text-xl leading-tight">
                  Ville de Fougamou
                </span>
                <span className="text-sm text-primary-200">
                  Province de la Ngounié
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Portail numérique officiel de la Mairie de Fougamou. Retrouvez
              toutes les informations sur les services municipaux, le tourisme
              et les opportunités d'investissement.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-900 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-900 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-900 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-6">
              {t('footer.contact')}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm">
                  Hôtel de Ville de Fougamou
                  <br />
                  BP 123, Fougamou
                  <br />
                  Gabon
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">+241 11 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">contact@mairie-fougamou.ga</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-6">
              {t('footer.links')}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/gouvernance"
                  className="text-sm hover:text-accent transition-colors">
                  
                  Gouvernance
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm hover:text-accent transition-colors">
                  
                  Services aux Citoyens
                </Link>
              </li>
              <li>
                <Link
                  to="/tourisme"
                  className="text-sm hover:text-accent transition-colors">
                  
                  Découvrir le Tourisme
                </Link>
              </li>
              <li>
                <Link
                  to="/investir"
                  className="text-sm hover:text-accent transition-colors">
                  
                  Opportunités d'Investissement
                </Link>
              </li>
              <li>
                <Link
                  to="/actualites"
                  className="text-sm hover:text-accent transition-colors">
                  
                  Actualités Municipales
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm hover:text-accent transition-colors">
                  
                  Nous Contacter
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-6">
              {t('footer.newsletter')}
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              {t('footer.newsletter.desc')}
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t('footer.newsletter.placeholder')}
                className="w-full px-4 py-3 bg-primary-900 border border-primary-800 rounded-md text-white placeholder:text-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors text-sm" />
              
              <Button
                variant="accent"
                className="w-full"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right">
                
                {t('footer.newsletter.btn')}
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} Mairie de Fougamou. {t('footer.rights')}
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <Link
              to="/mentions-legales"
              className="hover:text-white transition-colors">
              
              Mentions Légales
            </Link>
            <Link
              to="/confidentialite"
              className="hover:text-white transition-colors">
              
              Politique de Confidentialité
            </Link>
            <Link
              to="/accessibilite"
              className="hover:text-white transition-colors">
              
              Accessibilité
            </Link>
          </div>
        </div>
      </div>
    </footer>);

}