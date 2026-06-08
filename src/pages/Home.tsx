import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Map as MapIcon,
  Camera,
  TrendingUp,
  ArrowRight,
  FileText,
  Building2,
  TreePine,
  Briefcase,
  Phone,
  Landmark,
  Sprout,
  ShoppingCart,
  Home as HomeIcon,
  HardHat } from
'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { StatCard } from '../components/ui/StatCard';
import { NewsCard } from '../components/ui/NewsCard';
import { TourismCard } from '../components/ui/TourismCard';
import { EventCard } from '../components/ui/EventCard';
import { InvestmentCard } from '../components/ui/InvestmentCard';
import { InteractiveMap } from '../components/map/InteractiveMap';
import { useScreenInit } from '../useScreenInit';
export function Home() {
  useScreenInit();
  const { t } = useLanguage();
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=2572&auto=format&fit=crop"
            alt="Forêt équatoriale et rivière"
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950/90 via-primary-900/70 to-primary-800/40"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.6
              }}>
              
              <span className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent/30 text-accent-300 font-semibold text-sm tracking-wider uppercase mb-6 backdrop-blur-sm">
                {t('hero.subtitle')}
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-8">
                {t('hero.title')}
              </h1>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  variant="primary"
                  className="bg-primary hover:bg-primary-600 border border-primary-400/30">
                  
                  {t('hero.btn.discover')}
                </Button>
                <Button size="lg" variant="accent">
                  {t('hero.btn.invest')}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Row at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-950 to-transparent pt-20 pb-8 z-10 hidden md:block">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <StatCard
                value={15000}
                label={t('stat.population')}
                icon={<Users className="w-6 h-6" />}
                prefix="~" />
              
              <StatCard
                value={3500}
                label={t('stat.area')}
                icon={<MapIcon className="w-6 h-6" />} />
              
              <StatCard
                value={12}
                label={t('stat.sites')}
                icon={<Camera className="w-6 h-6" />}
                prefix="+" />
              
              <StatCard
                value={5}
                label={t('stat.sectors')}
                icon={<TrendingUp className="w-6 h-6" />} />
              
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Stats (visible only on small screens) */}
      <section className="bg-primary-950 py-8 md:hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4">
            <StatCard
              value={15000}
              label={t('stat.population')}
              prefix="~"
              className="p-4" />
            
            <StatCard value={3500} label={t('stat.area')} className="p-4" />
          </div>
        </div>
      </section>

      {/* 2. MOT DU MAIRE */}
      <Section bgClass="bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="relative">
            
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                alt="Maire de Fougamou"
                className="w-full h-full object-cover" />
              
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 bg-accent rounded-2xl z-0"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary-100 rounded-full z-0"></div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}>
            
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
              {t('section.mayor.title')}
            </h2>
            <div className="prose prose-lg text-slate-600 mb-8">
              <p className="italic text-xl text-slate-700 border-l-4 border-accent pl-6 mb-6">
                "Notre ambition est de faire de Fougamou un modèle de
                développement durable au cœur de la Ngounié, alliant
                modernisation de nos infrastructures et préservation de notre
                riche patrimoine naturel."
              </p>
              <p>Chères citoyennes, chers citoyens, chers visiteurs,</p>
              <p>
                C'est avec une immense fierté que je vous accueille sur le
                nouveau portail numérique officiel de la Ville de Fougamou.
                Cette plateforme s'inscrit dans notre volonté de transparence,
                de proximité et de modernisation de nos services publics.
              </p>
            </div>

            <div className="flex items-center gap-6 mb-8">
              <div>
                <div className="font-display font-bold text-lg text-slate-900">
                  Jean-Pierre M.
                </div>
                <div className="text-sm text-slate-500">
                  Maire de la Commune de Fougamou
                </div>
              </div>
              {/* Placeholder for signature */}
              <div className="h-12 w-32 opacity-60 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/John_Hancock_signature.svg/1200px-John_Hancock_signature.svg.png')] bg-contain bg-no-repeat bg-center"></div>
            </div>

            <Button
              variant="outline"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right">
              
              {t('section.mayor.read_more')}
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* 3. ACCÈS RAPIDES */}
      <Section
        bgClass="bg-slate-50"
        title={t('section.quick_access.title')}
        align="center">
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {[
          {
            icon: FileText,
            label: 'État Civil',
            color: 'bg-blue-50 text-blue-600'
          },
          {
            icon: Building2,
            label: 'Services',
            color: 'bg-primary-50 text-primary'
          },
          {
            icon: TreePine,
            label: 'Tourisme',
            color: 'bg-secondary-50 text-secondary'
          },
          {
            icon: Briefcase,
            label: 'Investir',
            color: 'bg-accent-50 text-accent-600'
          },
          {
            icon: Users,
            label: 'Actualités',
            color: 'bg-purple-50 text-purple-600'
          },
          {
            icon: Phone,
            label: 'Contact',
            color: 'bg-slate-100 text-slate-600'
          }].
          map((item, i) =>
          <motion.a
            key={i}
            href="#"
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
            className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all group">
            
              <div
              className={`w-14 h-14 rounded-full ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              
                <item.icon className="w-6 h-6" />
              </div>
              <span className="font-medium text-slate-800 text-sm text-center">
                {item.label}
              </span>
            </motion.a>
          )}
        </div>
      </Section>

      {/* 4. DÉCOUVRIR FOUGAMOU */}
      <Section
        bgClass="bg-white"
        title={t('section.discover.title')}
        subtitle="Une ville carrefour, riche de son histoire et tournée vers l'avenir."
        align="center">
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden group h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?q=80&w=2000&auto=format&fit=crop"
              alt="Histoire"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8">
              <h3 className="text-2xl font-display font-bold text-white mb-2">
                Histoire & Culture
              </h3>
              <p className="text-white/80 mb-4 max-w-md">
                Découvrez les racines profondes de Fougamou, carrefour des
                peuples de la Ngounié.
              </p>
              <Button variant="primary" size="sm">
                Explorer
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="relative rounded-2xl overflow-hidden group h-[184px]">
              <img
                src="https://images.unsplash.com/photo-1518182170546-076616fdacbc?q=80&w=1000&auto=format&fit=crop"
                alt="Géographie"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="text-lg font-display font-bold text-white">
                  Géographie
                </h3>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden group h-[184px]">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop"
                alt="Infrastructures"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="text-lg font-display font-bold text-white">
                  Infrastructures
                </h3>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 5. TOURISME & PATRIMOINE */}
      <Section
        bgClass="bg-primary-950"
        title={t('section.tourism.title')}
        subtitle="Explorez les merveilles naturelles et le patrimoine exceptionnel de la région."
        align="center">
        
        {/* Force text colors for dark section */}
        <style>{`
          #tourisme-section h2 { color: white !important; }
          #tourisme-section p { color: #cbd5e1 !important; }
        `}</style>
        <div
          id="tourisme-section"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <TourismCard
            id="chutes-imperatrice"
            title="Chutes de l'Impératrice"
            location="Sur le fleuve Ngounié"
            category="Nature"
            imageUrl="https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1000&auto=format&fit=crop" />
          
          <TourismCard
            id="parc-waka"
            title="Parc National de Waka"
            location="À proximité de Fougamou"
            category="Parc National"
            imageUrl="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop" />
          
          <TourismCard
            id="grottes"
            title="Grottes de Bongolo"
            location="Région de la Ngounié"
            category="Exploration"
            imageUrl="https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=1000&auto=format&fit=crop" />
          
        </div>
        <div className="mt-12 text-center">
          <Button variant="accent" size="lg">
            Voir toutes les destinations
          </Button>
        </div>
      </Section>

      {/* 6. INVESTIR À FOUGAMOU */}
      <Section
        bgClass="bg-slate-50"
        title={t('section.invest.title')}
        subtitle="Un pôle économique stratégique en pleine croissance au centre du Gabon."
        align="center">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <InvestmentCard
            title="Agriculture"
            description="Terres fertiles et climat propice au développement de cultures de rente et vivrières."
            icon={<Sprout className="w-6 h-6" />}
            kpi="+15%"
            kpiLabel="Croissance annuelle" />
          
          <InvestmentCard
            title="Commerce"
            description="Position de carrefour stratégique sur la Nationale 1 facilitant les échanges."
            icon={<ShoppingCart className="w-6 h-6" />}
            kpi="2ème"
            kpiLabel="Pôle de la province" />
          
          <InvestmentCard
            title="Immobilier"
            description="Forte demande en logements et infrastructures commerciales modernes."
            icon={<HomeIcon className="w-6 h-6" />}
            kpi="120+"
            kpiLabel="Projets en cours" />
          
          <InvestmentCard
            title="Infrastructures"
            description="Opportunités dans le développement urbain, l'énergie et l'assainissement."
            icon={<HardHat className="w-6 h-6" />}
            kpi="5M FCFA"
            kpiLabel="Budget d'investissement" />
          
        </div>
      </Section>

      {/* 7 & 8. ACTUALITÉS ET AGENDA (Split Section) */}
      <Section bgClass="bg-white">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Actualités (Takes 2/3) */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-display font-bold text-primary">
                {t('section.news.title')}
              </h2>
              <Button variant="ghost" className="hidden sm:flex">
                Toutes les actualités
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <NewsCard
                id="1"
                title="Lancement des travaux de réhabilitation du marché central"
                excerpt="Le Maire a procédé ce matin au lancement officiel des travaux de modernisation du grand marché de Fougamou, un projet financé à hauteur de 200 millions."
                date={new Date(2026, 5, 1)}
                category="Travaux Publics"
                imageUrl="https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=1000&auto=format&fit=crop"
                featured={true} />
              
              <NewsCard
                id="2"
                title="Campagne de vaccination gratuite dans les écoles"
                excerpt="La mairie en partenariat avec le centre médical organise une vaste campagne."
                date={new Date(2026, 4, 28)}
                category="Santé"
                imageUrl="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1000&auto=format&fit=crop" />
              
              <NewsCard
                id="3"
                title="Nouveau partenariat pour l'éclairage public solaire"
                excerpt="Signature d'un accord pour l'installation de 500 lampadaires solaires."
                date={new Date(2026, 4, 25)}
                category="Développement"
                imageUrl="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop" />
              
            </div>
          </div>

          {/* Agenda (Takes 1/3) */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-display font-bold text-primary">
                {t('section.events.title')}
              </h2>
            </div>

            <div className="space-y-4">
              <EventCard
                title="Conseil Municipal Ordinaire"
                date={new Date(2026, 5, 15)}
                location="Hôtel de Ville"
                time="09:00 - 14:00"
                category="Gouvernance" />
              
              <EventCard
                title="Festival des Cultures de la Ngounié"
                date={new Date(2026, 6, 10)}
                location="Place de l'Indépendance"
                time="Toute la journée"
                category="Culture" />
              
              <EventCard
                title="Tournoi de Football de la Jeunesse"
                date={new Date(2026, 6, 20)}
                location="Stade Municipal"
                time="15:00"
                category="Sport" />
              
              <Button variant="outline" className="w-full mt-4">
                Voir tout l'agenda
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 9. CARTE INTERACTIVE */}
      <Section
        bgClass="bg-slate-50"
        title={t('section.map.title')}
        subtitle="Trouvez facilement les services publics, écoles, centres de santé et sites touristiques."
        align="center">
        
        <InteractiveMap />
      </Section>

      {/* 10. GALERIE MULTIMÉDIA (Teaser) */}
      <Section
        bgClass="bg-white"
        title={t('section.gallery.title')}
        align="center">
        
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          <img
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop"
            className="w-full rounded-lg"
            alt="Galerie 1" />
          
          <img
            src="https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?q=80&w=600&auto=format&fit=crop"
            className="w-full rounded-lg"
            alt="Galerie 2" />
          
          <img
            src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=600&auto=format&fit=crop"
            className="w-full rounded-lg"
            alt="Galerie 3" />
          
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"
            className="w-full rounded-lg"
            alt="Galerie 4" />
          
          <img
            src="https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=600&auto=format&fit=crop"
            className="w-full rounded-lg"
            alt="Galerie 5" />
          
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop"
            className="w-full rounded-lg"
            alt="Galerie 6" />
          
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline">Découvrir la médiathèque</Button>
        </div>
      </Section>
    </div>);

}