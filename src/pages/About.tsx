import React from 'react';
import { motion } from 'framer-motion';
import {
  Map,
  Users,
  TrendingUp,
  BookOpen,
  Building,
  TreePine } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { StatCard } from '../components/ui/StatCard';
import { useScreenInit } from '../useScreenInit';
export function About() {
  useScreenInit();
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="À propos de Fougamou"
        subtitle="Découvrez l'histoire, la géographie et le dynamisme de notre belle cité, carrefour stratégique de la province de la Ngounié."
        breadcrumbs={[
        {
          label: 'À propos'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?q=80&w=2572&auto=format&fit=crop" />
      

      {/* Introduction & Quote */}
      <Section bgClass="bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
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
            }}>
            
            <h2 className="text-3xl font-display font-bold text-primary mb-6">
              Une Ville Carrefour au Cœur du Gabon
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-10">
              Située dans la province de la Ngounié, Fougamou est bien plus
              qu'une simple étape sur la route nationale 1. C'est une ville
              vibrante, riche de sa diversité culturelle, de son patrimoine
              naturel exceptionnel et de son potentiel économique grandissant.
              Nichée au bord du fleuve Ngounié, elle offre un cadre de vie
              paisible tout en se tournant résolument vers l'avenir.
            </p>
            <blockquote className="border-l-4 border-accent bg-slate-50 p-6 rounded-r-lg text-left italic text-slate-700 text-lg shadow-sm">
              "Fougamou est le reflet de notre nation : une terre d'accueil, de
              traditions et d'opportunités, où la nature majestueuse côtoie
              l'ambition d'un développement harmonieux."
            </blockquote>
          </motion.div>
        </div>
      </Section>

      {/* Key Stats */}
      <Section bgClass="bg-primary-950" className="py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard
            value={15000}
            label="Habitants"
            icon={<Users className="w-6 h-6" />}
            prefix="~" />
          
          <StatCard
            value={3500}
            label="Superficie (km²)"
            icon={<Map className="w-6 h-6" />} />
          
          <StatCard
            value={1911}
            label="Fondation"
            icon={<Building className="w-6 h-6" />} />
          
          <StatCard
            value={5}
            label="Quartiers Principaux"
            icon={<BookOpen className="w-6 h-6" />} />
          
        </div>
      </Section>

      {/* History Timeline */}
      <Section bgClass="bg-slate-50" title="Notre Histoire" align="center">
        <div className="max-w-3xl mx-auto relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
          {[
          {
            year: '1911',
            title: 'Fondation du Poste',
            desc: 'Création du premier poste administratif colonial sur les rives de la Ngounié.'
          },
          {
            year: '1960',
            title: 'Indépendance',
            desc: "Fougamou devient un centre névralgique pour le commerce régional après l'indépendance du Gabon."
          },
          {
            year: '1996',
            title: 'Érection en Commune',
            desc: 'Fougamou obtient le statut de commune de plein exercice, marquant une nouvelle ère de gouvernance locale.'
          },
          {
            year: '2020+',
            title: 'Modernisation',
            desc: 'Lancement de vastes programmes de développement des infrastructures urbaines et touristiques.'
          }].
          map((item, i) =>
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
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-8">
            
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white shadow-sm border border-slate-100 group-hover:shadow-md transition-shadow">
                <span className="font-display font-bold text-accent text-xl mb-1 block">
                  {item.year}
                </span>
                <h3 className="font-bold text-slate-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </Section>

      {/* Geography & Economy Grid */}
      <Section bgClass="bg-white">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary-50 text-secondary flex items-center justify-center shrink-0">
                <TreePine className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-2">
                  Géographie et Climat
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Traversée par le fleuve Ngounié, la ville est entourée d'une
                  forêt équatoriale luxuriante. Le climat y est de type
                  équatorial, chaud et humide, favorisant une biodiversité
                  exceptionnelle et des paysages verdoyants tout au long de
                  l'année. Les célèbres chutes de l'Impératrice Eugénie se
                  trouvent à proximité.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-2">
                  Économie Locale
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  L'économie de Fougamou repose historiquement sur l'agriculture
                  (banane, manioc, arachide), l'exploitation forestière et la
                  pêche. Aujourd'hui, le commerce, les services et le tourisme
                  émergent comme de nouveaux moteurs de croissance, portés par
                  la position stratégique de la ville sur la Nationale 1.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1518182170546-076616fdacbc?q=80&w=800&auto=format&fit=crop"
              alt="Paysage de Fougamou"
              className="w-full h-48 object-cover rounded-xl" />
            
            <img
              src="https://images.unsplash.com/photo-1528277342758-f1d7613953a2?q=80&w=800&auto=format&fit=crop"
              alt="Agriculture locale"
              className="w-full h-48 object-cover rounded-xl mt-8" />
            
            <img
              src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=800&auto=format&fit=crop"
              alt="Fleuve Ngounié"
              className="w-full h-48 object-cover rounded-xl" />
            
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=800&auto=format&fit=crop"
              alt="Marché de Fougamou"
              className="w-full h-48 object-cover rounded-xl mt-8" />
            
          </div>
        </div>
      </Section>
    </div>);

}