import React, { useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { NewsCard } from '../components/ui/NewsCard';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { useScreenInit } from '../useScreenInit';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
const CATEGORIES = [
'Tous',
'Communiqués',
'Développement',
'Travaux publics',
'Culture',
'Événements'];

const MOCK_NEWS = [
{
  id: '1',
  title: 'Lancement des travaux de réhabilitation du marché central',
  excerpt:
  'Le Maire a procédé ce matin au lancement officiel des travaux de modernisation du grand marché de Fougamou, un projet financé à hauteur de 200 millions.',
  date: new Date(2026, 5, 1),
  category: 'Travaux publics',
  imageUrl:
  'https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=1000&auto=format&fit=crop',
  featured: true
},
{
  id: '2',
  title: 'Campagne de vaccination gratuite dans les écoles',
  excerpt:
  'La mairie en partenariat avec le centre médical organise une vaste campagne de vaccination pour les enfants de 0 à 5 ans.',
  date: new Date(2026, 4, 28),
  category: 'Communiqués',
  imageUrl:
  'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '3',
  title: "Nouveau partenariat pour l'éclairage public solaire",
  excerpt:
  "Signature d'un accord pour l'installation de 500 lampadaires solaires dans les quartiers périphériques.",
  date: new Date(2026, 4, 25),
  category: 'Développement',
  imageUrl:
  'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '4',
  title: 'Festival des Cultures de la Ngounié : Programme dévoilé',
  excerpt:
  "Découvrez le programme complet de la 5ème édition du festival qui mettra à l'honneur les danses traditionnelles.",
  date: new Date(2026, 4, 20),
  category: 'Culture',
  imageUrl:
  'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '5',
  title: 'Réunion du Conseil Municipal : Les résolutions',
  excerpt:
  "Compte-rendu de la session ordinaire du conseil municipal tenue ce jeudi à l'Hôtel de Ville.",
  date: new Date(2026, 4, 15),
  category: 'Communiqués',
  imageUrl:
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '6',
  title: 'Inauguration du nouveau centre de santé',
  excerpt:
  'Le nouveau centre de santé de proximité a ouvert ses portes ce matin en présence des autorités locales.',
  date: new Date(2026, 4, 10),
  category: 'Développement',
  imageUrl:
  'https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '7',
  title: 'Tournoi de football inter-quartiers',
  excerpt:
  'Les inscriptions pour le grand tournoi estival de football sont désormais ouvertes.',
  date: new Date(2026, 4, 5),
  category: 'Événements',
  imageUrl:
  'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?q=80&w=1000&auto=format&fit=crop'
}];

export function News() {
  useScreenInit();
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [visibleCount, setVisibleCount] = useState(6);
  const filteredNews = MOCK_NEWS.filter(
    (news) => activeCategory === 'Tous' || news.category === activeCategory
  );
  const featuredArticle = filteredNews.find((n) => n.featured);
  const gridArticles = filteredNews.
  filter((n) => !n.featured).
  slice(0, visibleCount);
  const hasMore =
  gridArticles.length < filteredNews.filter((n) => !n.featured).length;
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <PageHeader
        title="Actualités Municipales"
        subtitle="Restez informé des dernières nouvelles, projets et événements de la Ville de Fougamou."
        breadcrumbs={[
        {
          label: 'Actualités'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=2572&auto=format&fit=crop" />
      

      <Section>
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          {CATEGORIES.map((category) =>
          <button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setVisibleCount(6);
            }}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-colors',
              activeCategory === category ?
              'bg-primary text-white' :
              'bg-white text-slate-600 hover:bg-primary-50 hover:text-primary border border-slate-200'
            )}>
            
              {category}
            </button>
          )}
        </div>

        {/* Featured Article */}
        {featuredArticle && activeCategory === 'Tous' &&
        <div className="mb-12">
            <NewsCard {...featuredArticle} />
          </div>
        }

        {/* Grid */}
        {gridArticles.length > 0 ?
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridArticles.map((article, i) =>
          <motion.div
            key={article.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: i * 0.1
            }}>
            
                <NewsCard {...article} />
              </motion.div>
          )}
          </div> :

        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
            <p className="text-slate-500 text-lg">
              Aucune actualité trouvée pour cette catégorie.
            </p>
          </div>
        }

        {/* Load More */}
        {hasMore &&
        <div className="mt-12 text-center">
            <Button
            variant="outline"
            onClick={() => setVisibleCount((prev) => prev + 6)}>
            
              Charger plus d'actualités
            </Button>
          </div>
        }
      </Section>
    </div>);

}