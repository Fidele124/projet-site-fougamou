import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Camera, Compass, Info } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { TourismCard } from '../components/ui/TourismCard';
import { InteractiveMap } from '../components/map/InteractiveMap';
import { useScreenInit } from '../useScreenInit';
import { cn } from '../lib/utils';
export function Tourism() {
  useScreenInit();
  const [activeFilter, setActiveFilter] = useState('Tous');
  const filters = ['Tous', 'Nature', 'Culture', 'Aventure'];
  const destinations = [
  {
    id: 'chutes-imperatrice',
    title: "Chutes de l'Impératrice",
    location: 'Sur le fleuve Ngounié',
    category: 'Nature',
    imageUrl:
    'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'parc-waka',
    title: 'Parc National de Waka',
    location: 'À proximité de Fougamou',
    category: 'Nature',
    imageUrl:
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'grottes-bongolo',
    title: 'Grottes de Bongolo',
    location: 'Région de la Ngounié',
    category: 'Aventure',
    imageUrl:
    'https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'marche-central',
    title: 'Marché Central',
    location: 'Centre-ville',
    category: 'Culture',
    imageUrl:
    'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'village-artisanal',
    title: 'Village Artisanal',
    location: 'Quartier Sud',
    category: 'Culture',
    imageUrl:
    'https://images.unsplash.com/photo-1528277342758-f1d7613953a2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'randonnee-foret',
    title: 'Sentiers Forestiers',
    location: 'Périphérie',
    category: 'Aventure',
    imageUrl:
    'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?q=80&w=1000&auto=format&fit=crop'
  }];

  const filteredDestinations =
  activeFilter === 'Tous' ?
  destinations :
  destinations.filter((d) => d.category === activeFilter);
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Découvrir Fougamou"
        subtitle="Explorez les merveilles naturelles, la richesse culturelle et le patrimoine exceptionnel de la région de la Ngounié."
        breadcrumbs={[
        {
          label: 'Tourisme'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=2572&auto=format&fit=crop" />
      

      {/* Intro Stats */}
      <Section bgClass="bg-white" className="pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-secondary-50 text-secondary rounded-full flex items-center justify-center mb-3">
              <Camera className="w-6 h-6" />
            </div>
            <div className="font-display font-bold text-2xl text-slate-900">
              12+
            </div>
            <div className="text-sm text-slate-500">Sites Majeurs</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-secondary-50 text-secondary rounded-full flex items-center justify-center mb-3">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="font-display font-bold text-2xl text-slate-900">
              1
            </div>
            <div className="text-sm text-slate-500">Parc National</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-secondary-50 text-secondary rounded-full flex items-center justify-center mb-3">
              <Compass className="w-6 h-6" />
            </div>
            <div className="font-display font-bold text-2xl text-slate-900">
              5
            </div>
            <div className="text-sm text-slate-500">Circuits Guidés</div>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-secondary-50 text-secondary rounded-full flex items-center justify-center mb-3">
              <Info className="w-6 h-6" />
            </div>
            <div className="font-display font-bold text-2xl text-slate-900">
              1
            </div>
            <div className="text-sm text-slate-500">Office de Tourisme</div>
          </div>
        </div>
      </Section>

      {/* Destinations Grid */}
      <Section
        bgClass="bg-slate-50"
        title="Sites Incontournables"
        align="center">
        
        <div className="flex justify-center gap-2 mb-10">
          {filters.map((filter) =>
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              'px-5 py-2 rounded-full text-sm font-medium transition-colors',
              activeFilter === filter ?
              'bg-secondary text-white' :
              'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            )}>
            
              {filter}
            </button>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((dest, i) =>
          <motion.div
            key={dest.id}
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
            }}>
            
              <TourismCard {...dest} />
            </motion.div>
          )}
        </div>
      </Section>

      {/* Map Section */}
      <Section
        bgClass="bg-white"
        title="Carte Touristique"
        subtitle="Localisez les points d'intérêt pour préparer votre visite."
        align="center">
        
        <InteractiveMap />
      </Section>
    </div>);

}