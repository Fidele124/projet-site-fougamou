import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, Users } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { useScreenInit } from '../useScreenInit';
export function Council() {
  useScreenInit();
  const councilMembers = [
  {
    name: 'Jean-Pierre M.',
    role: 'Maire de la Commune',
    image:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Marie-Claire O.',
    role: '1ère Adjointe au Maire',
    portfolio: 'Affaires Sociales & Éducation',
    image:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Alain N.',
    role: '2ème Adjoint au Maire',
    portfolio: 'Travaux Publics & Urbanisme',
    image:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Sylvie B.',
    role: '3ème Adjointe au Maire',
    portfolio: 'Économie & Tourisme',
    image:
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Paul K.',
    role: 'Conseiller Municipal',
    portfolio: 'Jeunesse & Sports',
    image:
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Jeanne D.',
    role: 'Conseillère Municipale',
    portfolio: 'Culture & Patrimoine',
    image:
    'https://images.unsplash.com/photo-1531123897727-8f129e1bfa8ea?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Marc M.',
    role: 'Conseiller Municipal',
    portfolio: 'Environnement',
    image:
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Sophie T.',
    role: 'Conseillère Municipale',
    portfolio: 'Santé Publique',
    image:
    'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?q=80&w=400&auto=format&fit=crop'
  }];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Conseil Municipal"
        subtitle="L'assemblée délibérante qui représente les citoyens et vote les décisions importantes pour l'avenir de Fougamou."
        breadcrumbs={[
        {
          label: 'Gouvernance',
          path: '/gouvernance'
        },
        {
          label: 'Conseil Municipal'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2572&auto=format&fit=crop" />
      

      {/* Role of the Council */}
      <Section bgClass="bg-white">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-primary mb-6">
            Le Rôle du Conseil
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Élu au suffrage universel direct, le Conseil Municipal règle par ses
            délibérations les affaires de la commune. Il vote le budget,
            approuve les comptes, décide des travaux à réaliser, gère le
            patrimoine communal et accorde des aides favorisant le développement
            économique et social de Fougamou.
          </p>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {councilMembers.map((member, i) =>
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: i * 0.1
            }}
            className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 group">
            
              <div className="aspect-square overflow-hidden relative">
                <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-5 text-center">
                <h3 className="font-display font-bold text-lg text-slate-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-2">
                  {member.role}
                </p>
                {member.portfolio &&
              <p className="text-slate-500 text-xs uppercase tracking-wider">
                    {member.portfolio}
                  </p>
              }
              </div>
            </motion.div>
          )}
        </div>
      </Section>

      {/* Meetings & Reports */}
      <Section
        bgClass="bg-slate-50"
        title="Fonctionnement et Réunions"
        align="center">
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary-50 text-primary rounded-full flex items-center justify-center mb-6">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Séances Publiques
            </h3>
            <p className="text-slate-600 mb-6">
              Le Conseil Municipal se réunit au moins une fois par trimestre à
              l'Hôtel de Ville. Ces séances sont publiques : tous les citoyens
              peuvent y assister.
            </p>
            <Button variant="outline" className="mt-auto">
              Voir le calendrier
            </Button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-secondary-50 text-secondary rounded-full flex items-center justify-center mb-6">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Comptes Rendus
            </h3>
            <p className="text-slate-600 mb-6">
              Dans un souci de transparence, les procès-verbaux et délibérations
              de chaque conseil sont consultables en ligne et affichés à la
              Mairie.
            </p>
            <Button variant="outline" className="mt-auto">
              Consulter les archives
            </Button>
          </div>
        </div>
      </Section>
    </div>);

}