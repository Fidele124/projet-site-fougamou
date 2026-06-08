import React from 'react';
import { motion } from 'framer-motion';
import {
  Sprout,
  ShoppingCart,
  Home as HomeIcon,
  HardHat,
  TrendingUp,
  ShieldCheck,
  Map,
  ArrowRight } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { InvestmentCard } from '../components/ui/InvestmentCard';
import { Button } from '../components/ui/Button';
import { useScreenInit } from '../useScreenInit';
export function Invest() {
  useScreenInit();
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Investir à Fougamou"
        subtitle="Un pôle économique stratégique en pleine croissance au centre du Gabon, offrant de multiples opportunités."
        breadcrumbs={[
        {
          label: 'Investir'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2572&auto=format&fit=crop" />
      

      {/* Why Invest */}
      <Section bgClass="bg-white">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-primary mb-6">
            Pourquoi choisir Fougamou ?
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Idéalement située sur la route nationale 1, Fougamou est un
            carrefour incontournable reliant la capitale Libreville au sud du
            pays. Cette position stratégique, couplée à des ressources
            naturelles abondantes et une volonté politique forte, en fait une
            destination de choix pour les investisseurs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center">
            <div className="w-16 h-16 mx-auto bg-accent-50 text-accent-600 rounded-full flex items-center justify-center mb-6">
              <Map className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Position Stratégique
            </h3>
            <p className="text-slate-600 text-sm">
              Un hub logistique naturel sur le corridor N1, facilitant le
              transport de marchandises vers le nord et le sud du Gabon.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center">
            <div className="w-16 h-16 mx-auto bg-accent-50 text-accent-600 rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Croissance Démographique
            </h3>
            <p className="text-slate-600 text-sm">
              Une population jeune et dynamique, offrant à la fois un marché de
              consommation en expansion et une main-d'œuvre disponible.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center">
            <div className="w-16 h-16 mx-auto bg-accent-50 text-accent-600 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Soutien Institutionnel
            </h3>
            <p className="text-slate-600 text-sm">
              La Mairie offre un accompagnement personnalisé aux porteurs de
              projets et facilite les démarches d'installation.
            </p>
          </div>
        </div>
      </Section>

      {/* Sectors */}
      <Section
        bgClass="bg-primary-950"
        title="Secteurs Porteurs"
        subtitle="Découvrez les domaines offrant les meilleures perspectives de rentabilité."
        align="center">
        
        {/* Force text colors for dark section */}
        <style>{`
          #secteurs-section h2 { color: white !important; }
          #secteurs-section p { color: #cbd5e1 !important; }
        `}</style>
        <div
          id="secteurs-section"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <InvestmentCard
            title="Agriculture"
            description="Terres fertiles et climat propice au développement de cultures de rente (palmier à huile, hévéa) et vivrières."
            icon={<Sprout className="w-6 h-6" />}
            kpi="+15%"
            kpiLabel="Croissance annuelle" />
          
          <InvestmentCard
            title="Commerce"
            description="Position de carrefour stratégique facilitant les échanges et la création de centres de distribution."
            icon={<ShoppingCart className="w-6 h-6" />}
            kpi="2ème"
            kpiLabel="Pôle de la province" />
          
          <InvestmentCard
            title="Immobilier"
            description="Forte demande en logements résidentiels, espaces commerciaux et infrastructures hôtelières."
            icon={<HomeIcon className="w-6 h-6" />}
            kpi="120+"
            kpiLabel="Projets en cours" />
          
          <InvestmentCard
            title="Infrastructures"
            description="Opportunités dans le développement urbain, les énergies renouvelables et l'assainissement."
            icon={<HardHat className="w-6 h-6" />}
            kpi="5M FCFA"
            kpiLabel="Budget d'investissement" />
          
        </div>
      </Section>

      {/* CTA */}
      <Section bgClass="bg-accent" className="py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">
            Prêt à investir à Fougamou ?
          </h2>
          <p className="text-lg text-slate-800 mb-8">
            Notre cellule de développement économique est à votre disposition
            pour étudier votre projet et vous accompagner dans vos démarches.
          </p>
          <Button
            variant="primary"
            size="lg"
            className="bg-slate-900 hover:bg-slate-800 text-white border-none"
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right">
            
            Contacter la cellule investisseurs
          </Button>
        </div>
      </Section>
    </div>);

}