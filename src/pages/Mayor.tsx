import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Target } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { useScreenInit } from '../useScreenInit';
export function Mayor() {
  useScreenInit();
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Le Maire"
        subtitle="Découvrez le parcours et la vision du premier magistrat de la commune de Fougamou."
        breadcrumbs={[
        {
          label: 'Gouvernance',
          path: '/gouvernance'
        },
        {
          label: 'Le Maire'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1577493340887-b7bfff550145?q=80&w=2572&auto=format&fit=crop" />
      

      {/* Profile & Welcome Message */}
      <Section bgClass="bg-white">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="sticky top-32">
              
              <div className="rounded-2xl overflow-hidden shadow-2xl mb-6 relative">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                  alt="Portrait officiel du Maire"
                  className="w-full aspect-[3/4] object-cover" />
                
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-950 to-transparent p-6">
                  <h2 className="text-2xl font-display font-bold text-white">
                    Jean-Pierre M.
                  </h2>
                  <p className="text-accent-300 font-medium">
                    Maire de Fougamou
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Award className="w-5 h-5 mr-2 text-accent" />
                  Mandat Actuel
                </h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex justify-between border-b border-slate-200 pb-2">
                    <span>Élection</span>
                    <span className="font-medium text-slate-900">2023</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-200 pb-2">
                    <span>Fin de mandat</span>
                    <span className="font-medium text-slate-900">2028</span>
                  </li>
                  <li className="flex justify-between pb-2">
                    <span>Parti Politique</span>
                    <span className="font-medium text-slate-900">
                      Indépendant
                    </span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: 0.2
              }}>
              
              <h2 className="text-3xl font-display font-bold text-primary mb-6">
                Mot de Bienvenue
              </h2>

              <div className="prose prose-lg text-slate-600 max-w-none mb-12">
                <p className="text-xl text-slate-800 font-medium italic border-l-4 border-accent pl-6 mb-8">
                  "Notre ambition est de faire de Fougamou un modèle de
                  développement durable au cœur de la Ngounié, alliant
                  modernisation de nos infrastructures et préservation de notre
                  riche patrimoine naturel."
                </p>

                <p>Chères citoyennes, chers citoyens, chers visiteurs,</p>

                <p>
                  C'est avec une immense fierté et un profond sens des
                  responsabilités que je m'adresse à vous via ce nouveau portail
                  numérique officiel de la Ville de Fougamou. Cette plateforme
                  s'inscrit dans notre volonté inébranlable de transparence, de
                  proximité et de modernisation de nos services publics.
                </p>

                <p>
                  Fougamou est à la croisée des chemins. Notre ville, forte de
                  son histoire et de sa position stratégique sur la Nationale 1,
                  possède un potentiel extraordinaire. Mon engagement, partagé
                  par l'ensemble du Conseil Municipal, est de transformer ce
                  potentiel en réalités tangibles pour l'amélioration du
                  quotidien de chaque habitant.
                </p>

                <p>
                  Nous travaillons sans relâche pour attirer de nouveaux
                  investissements, valoriser notre patrimoine touristique
                  exceptionnel comme les chutes de l'Impératrice, et doter nos
                  quartiers des infrastructures essentielles à un cadre de vie
                  digne et attractif.
                </p>

                <p>
                  Ce site internet est le vôtre. Il a été conçu pour faciliter
                  vos démarches administratives, vous tenir informés de
                  l'actualité de notre belle cité et vous permettre d'interagir
                  plus facilement avec vos élus. Ensemble, bâtissons le Fougamou
                  de demain.
                </p>

                <div className="mt-8">
                  <div className="h-16 w-48 opacity-80 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/John_Hancock_signature.svg/1200px-John_Hancock_signature.svg.png')] bg-contain bg-no-repeat bg-left"></div>
                  <p className="font-bold text-slate-900 mt-2">
                    Jean-Pierre M.
                  </p>
                  <p className="text-sm text-slate-500">
                    Maire de la Commune de Fougamou
                  </p>
                </div>
              </div>

              {/* Vision Pillars */}
              <h2 className="text-2xl font-display font-bold text-primary mb-6 flex items-center">
                <Target className="w-6 h-6 mr-3 text-accent" />
                Piliers de la Vision Municipale
              </h2>

              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {[
                {
                  title: 'Développement Économique',
                  desc: "Soutenir l'entrepreneuriat local et attirer des investisseurs dans l'agriculture et le tourisme."
                },
                {
                  title: 'Infrastructures Modernes',
                  desc: "Améliorer la voirie urbaine, l'éclairage public et l'accès à l'eau potable dans tous les quartiers."
                },
                {
                  title: 'Cohésion Sociale',
                  desc: "Renforcer les programmes d'aide aux populations vulnérables et promouvoir l'éducation."
                },
                {
                  title: 'Gouvernance Participative',
                  desc: 'Impliquer les citoyens dans les prises de décision à travers des consultations régulières.'
                }].
                map((pillar, i) =>
                <div
                  key={i}
                  className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                  
                    <h4 className="font-bold text-slate-900 mb-2 flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-secondary mr-2 shrink-0 mt-0.5" />
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-slate-600 pl-7">{pillar.desc}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </Section>
    </div>);

}