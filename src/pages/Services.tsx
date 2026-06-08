import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  FileText,
  Building2,
  Home,
  Calculator,
  Car,
  HeartPulse,
  ChevronDown,
  Clock,
  AlertCircle } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { useScreenInit } from '../useScreenInit';
import { cn } from '../lib/utils';
export function Services() {
  useScreenInit();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const categories = ['Tous', 'État Civil', 'Urbanisme', 'Social', 'Taxes'];
  const services = [
  {
    id: 1,
    title: 'Acte de Naissance',
    category: 'État Civil',
    icon: FileText,
    desc: 'Déclaration et demande de copie intégrale ou extrait.'
  },
  {
    id: 2,
    title: 'Acte de Mariage',
    category: 'État Civil',
    icon: HeartPulse,
    desc: 'Constitution du dossier et célébration.'
  },
  {
    id: 3,
    title: 'Acte de Décès',
    category: 'État Civil',
    icon: FileText,
    desc: 'Déclaration de décès et demande de copie.'
  },
  {
    id: 4,
    title: 'Permis de Construire',
    category: 'Urbanisme',
    icon: Home,
    desc: "Dépôt et suivi des dossiers d'autorisation d'urbanisme."
  },
  {
    id: 5,
    title: 'Légalisation de Documents',
    category: 'État Civil',
    icon: FileText,
    desc: "Certification conforme à l'original et légalisation de signature."
  },
  {
    id: 6,
    title: 'Taxes Municipales',
    category: 'Taxes',
    icon: Calculator,
    desc: 'Paiement des taxes locales et redevances.'
  },
  {
    id: 7,
    title: 'Aide Sociale',
    category: 'Social',
    icon: Building2,
    desc: 'Accompagnement des personnes vulnérables.'
  },
  {
    id: 8,
    title: 'Stationnement',
    category: 'Urbanisme',
    icon: Car,
    desc: 'Demande de carte de stationnement résidentiel.'
  }];

  const filteredServices = services.filter((service) => {
    const matchesSearch =
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
    activeCategory === 'Tous' || service.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  const faqs = [
  {
    q: "Quels sont les horaires d'ouverture de la Mairie ?",
    a: 'La Mairie de Fougamou est ouverte du lundi au vendredi, de 07h30 à 15h30 en journée continue.'
  },
  {
    q: 'Comment obtenir un acte de naissance ?',
    a: "Vous devez vous présenter au service de l'État Civil muni de votre pièce d'identité et du livret de famille. La démarche est gratuite pour une première demande."
  },
  {
    q: 'Où payer mes taxes municipales ?',
    a: "Les taxes peuvent être réglées au guichet de la Recette Municipale situé au rez-de-chaussée de l'Hôtel de Ville, du lundi au vendredi de 08h00 à 14h00."
  }];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Services aux Citoyens"
        subtitle="Retrouvez toutes les informations et démarches administratives de la Mairie de Fougamou."
        breadcrumbs={[
        {
          label: 'Services'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1577493340887-b7bfff550145?q=80&w=2572&auto=format&fit=crop" />
      

      {/* Search & Filter */}
      <Section bgClass="bg-slate-50" className="pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center mb-8">
            <Search className="w-6 h-6 text-slate-400 ml-2 mr-4" />
            <input
              type="text"
              placeholder="Rechercher une démarche (ex: Acte de naissance, Permis...)"
              className="flex-grow bg-transparent border-none focus:ring-0 text-slate-800 text-lg placeholder:text-slate-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} />
            
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) =>
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                activeCategory === cat ?
                'bg-primary text-white' :
                'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              )}>
              
                {cat}
              </button>
            )}
          </div>
        </div>
      </Section>

      {/* Services Grid */}
      <Section bgClass="bg-slate-50" className="pt-0">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredServices.map((service) =>
            <motion.div
              key={service.id}
              layout
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.9
              }}
              transition={{
                duration: 0.2
              }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-primary/30 transition-all group cursor-pointer">
              
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-2 block">
                  {service.category}
                </span>
                <h3 className="font-bold text-slate-900 mb-2 text-lg">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4">{service.desc}</p>
                <span className="text-primary text-sm font-medium flex items-center group-hover:underline">
                  Voir la démarche
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {filteredServices.length === 0 &&
        <div className="text-center py-12 text-slate-500">
            Aucun service ne correspond à votre recherche.
          </div>
        }
      </Section>

      {/* Practical Info & FAQ */}
      <Section bgClass="bg-white">
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">
              Informations Pratiques
            </h2>

            <div className="bg-primary-50 p-6 rounded-xl border border-primary-100 mb-6">
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">
                    Horaires d'ouverture
                  </h4>
                  <p className="text-slate-700 text-sm">
                    Lundi au Vendredi : 07h30 - 15h30
                  </p>
                  <p className="text-slate-500 text-sm mt-1">
                    Fermé les week-ends et jours fériés.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">
                    Pièces d'identité
                  </h4>
                  <p className="text-slate-700 text-sm">
                    Pour toute démarche administrative, munissez-vous toujours
                    d'une pièce d'identité en cours de validité (CNI, Passeport)
                    et, le cas échéant, de votre livret de famille.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">
              Questions Fréquentes
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) =>
              <div
                key={index}
                className="border border-slate-200 rounded-xl overflow-hidden">
                
                  <button
                  className="w-full px-6 py-4 text-left bg-white hover:bg-slate-50 flex items-center justify-between font-medium text-slate-900 transition-colors"
                  onClick={() =>
                  setExpandedFaq(expandedFaq === index ? null : index)
                  }>
                  
                    {faq.q}
                    <ChevronDown
                    className={cn(
                      'w-5 h-5 text-slate-400 transition-transform',
                      expandedFaq === index && 'rotate-180'
                    )} />
                  
                  </button>
                  <AnimatePresence>
                    {expandedFaq === index &&
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0
                    }}
                    animate={{
                      height: 'auto',
                      opacity: 1
                    }}
                    exit={{
                      height: 0,
                      opacity: 0
                    }}
                    className="overflow-hidden">
                    
                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-slate-600 text-sm leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                  }
                  </AnimatePresence>
                </div>
              )}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline">Voir toutes les questions</Button>
            </div>
          </div>
        </div>
      </Section>
    </div>);

}