import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, Search } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useLanguage } from '../../contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);
  const navLinks = [
  {
    name: t('nav.home'),
    path: '/'
  },
  {
    name: t('nav.governance'),
    path: '/gouvernance',
    dropdown: [
    {
      name: t('nav.mayor'),
      path: '/gouvernance/maire'
    },
    {
      name: t('nav.council'),
      path: '/gouvernance/conseil'
    }]

  },
  {
    name: t('nav.services'),
    path: '/services'
  },
  {
    name: t('nav.tourism'),
    path: '/tourisme'
  },
  {
    name: t('nav.invest'),
    path: '/investir'
  },
  {
    name: t('nav.news'),
    path: '/actualites'
  }];

  const isTransparent = isHomePage && !isScrolled && !mobileMenuOpen;
  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isTransparent ? 'bg-transparent py-6' : 'bg-white shadow-md py-4'
      )}>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 z-50">
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-xl transition-colors',
                isTransparent ?
                'bg-white text-primary' :
                'bg-primary text-white'
              )}>
              
              F
            </div>
            <div
              className={cn(
                'flex flex-col transition-colors',
                isTransparent ? 'text-white' : 'text-primary'
              )}>
              
              <span className="font-display font-bold text-lg leading-tight tracking-tight">
                Ville de Fougamou
              </span>
              <span className="text-xs font-medium opacity-80">
                République Gabonaise
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() =>
              link.dropdown && setActiveDropdown(link.name)
              }
              onMouseLeave={() => link.dropdown && setActiveDropdown(null)}>
              
                <Link
                to={link.path}
                className={cn(
                  'flex items-center gap-1 font-medium text-sm transition-colors',
                  isTransparent ?
                  'text-white hover:text-accent-300' :
                  'text-slate-700 hover:text-primary'
                )}>
                
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* Dropdown */}
                {link.dropdown &&
              <AnimatePresence>
                    {activeDropdown === link.name &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={{
                    opacity: 0,
                    y: 10
                  }}
                  transition={{
                    duration: 0.2
                  }}
                  className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-slate-100 overflow-hidden">
                  
                        <div className="py-2">
                          {link.dropdown.map((dropLink) =>
                    <Link
                      key={dropLink.name}
                      to={dropLink.path}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors">
                      
                              {dropLink.name}
                            </Link>
                    )}
                        </div>
                      </motion.div>
                }
                  </AnimatePresence>
              }
              </div>
            )}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              className={cn(
                'p-2 rounded-full transition-colors',
                isTransparent ?
                'text-white hover:bg-white/10' :
                'text-slate-600 hover:bg-slate-100'
              )}>
              
              <Search className="w-5 h-5" />
            </button>

            <div className="flex items-center bg-slate-100/20 rounded-full p-1 backdrop-blur-sm">
              <button
                onClick={() => setLanguage('fr')}
                className={cn(
                  'px-2 py-1 text-xs font-bold rounded-full transition-colors',
                  language === 'fr' ?
                  isTransparent ?
                  'bg-white text-primary' :
                  'bg-primary text-white' :
                  isTransparent ?
                  'text-white hover:bg-white/10' :
                  'text-slate-600 hover:bg-slate-100'
                )}>
                
                FR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={cn(
                  'px-2 py-1 text-xs font-bold rounded-full transition-colors',
                  language === 'en' ?
                  isTransparent ?
                  'bg-white text-primary' :
                  'bg-primary text-white' :
                  isTransparent ?
                  'text-white hover:bg-white/10' :
                  'text-slate-600 hover:bg-slate-100'
                )}>
                
                EN
              </button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            
            {mobileMenuOpen ?
            <X
              className={cn(
                'w-6 h-6',
                isTransparent ? 'text-white' : 'text-slate-900'
              )} /> :


            <Menu
              className={cn(
                'w-6 h-6',
                isTransparent ? 'text-white' : 'text-slate-900'
              )} />

            }
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: '100vh'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="fixed inset-0 bg-white z-40 pt-24 px-6 overflow-y-auto lg:hidden">
          
            <div className="flex flex-col gap-6">
              {navLinks.map((link) =>
            <div key={link.name} className="border-b border-slate-100 pb-4">
                  <Link
                to={link.path}
                className="text-lg font-display font-semibold text-slate-900 block mb-2">
                
                    {link.name}
                  </Link>
                  {link.dropdown &&
              <div className="pl-4 flex flex-col gap-3 mt-3 border-l-2 border-primary/20">
                      {link.dropdown.map((dropLink) =>
                <Link
                  key={dropLink.name}
                  to={dropLink.path}
                  className="text-slate-600">
                  
                          {dropLink.name}
                        </Link>
                )}
                    </div>
              }
                </div>
            )}

              <div className="flex items-center gap-4 pt-4">
                <span className="text-slate-500 text-sm">Langue:</span>
                <div className="flex gap-2">
                  <button
                  onClick={() => setLanguage('fr')}
                  className={cn(
                    'px-4 py-2 text-sm font-bold rounded-md',
                    language === 'fr' ?
                    'bg-primary text-white' :
                    'bg-slate-100 text-slate-600'
                  )}>
                  
                    Français
                  </button>
                  <button
                  onClick={() => setLanguage('en')}
                  className={cn(
                    'px-4 py-2 text-sm font-bold rounded-md',
                    language === 'en' ?
                    'bg-primary text-white' :
                    'bg-slate-100 text-slate-600'
                  )}>
                  
                    English
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}