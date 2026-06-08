import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  User,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  ArrowLeft } from
'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Section } from '../components/ui/Section';
import { NewsCard } from '../components/ui/NewsCard';
import { useScreenInit } from '../useScreenInit';
const MOCK_ARTICLE = {
  id: '1',
  title: 'Lancement des travaux de réhabilitation du marché central',
  date: new Date(2026, 5, 1),
  category: 'Travaux publics',
  author: 'Service Communication',
  imageUrl:
  'https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=2572&auto=format&fit=crop',
  content: `
    <p>Le Maire de la Commune de Fougamou a procédé ce matin au lancement officiel des travaux de modernisation du grand marché, un projet structurant pour l'économie locale financé à hauteur de 200 millions de FCFA.</p>
    
    <h2>Un marché moderne et sécurisé</h2>
    <p>Cette réhabilitation vise à offrir aux commerçants et aux populations un espace d'échanges répondant aux normes modernes de sécurité et d'hygiène. Les travaux, prévus pour durer 6 mois, comprendront :</p>
    <ul>
      <li>La construction de 50 nouveaux box commerciaux</li>
      <li>L'aménagement d'une zone dédiée aux produits frais avec chambre froide</li>
      <li>La réfection totale de la toiture et du système d'évacuation des eaux</li>
      <li>L'installation d'un éclairage public solaire</li>
    </ul>

    <h2>Impact économique</h2>
    <p>Ce projet s'inscrit dans la vision de l'équipe municipale de redynamiser l'économie locale. "Le marché est le cœur battant de notre ville. En le modernisant, nous soutenons nos commerçants et nous renforçons l'attractivité de Fougamou", a déclaré le Maire lors de son discours.</p>
    
    <p>Pendant la durée des travaux, un site de relogement temporaire a été aménagé à proximité pour permettre la continuité des activités commerciales.</p>
  `
};
const RELATED_ARTICLES = [
{
  id: '2',
  title: 'Campagne de vaccination gratuite dans les écoles',
  excerpt:
  'La mairie en partenariat avec le centre médical organise une vaste campagne.',
  date: new Date(2026, 4, 28),
  category: 'Communiqués',
  imageUrl:
  'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '3',
  title: "Nouveau partenariat pour l'éclairage public solaire",
  excerpt:
  "Signature d'un accord pour l'installation de 500 lampadaires solaires.",
  date: new Date(2026, 4, 25),
  category: 'Développement',
  imageUrl:
  'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop'
}];

export function NewsDetail() {
  useScreenInit();
  const { id } = useParams();
  // In a real app, fetch article by id. Using mock for now.
  const article = MOCK_ARTICLE;
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Article Hero */}
      <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-900/80 to-primary-800/40"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/actualites"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors text-sm font-medium">
              
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux actualités
            </Link>

            <div className="mb-6">
              <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                {article.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-white/80 text-sm">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {format(article.date, 'dd MMMM yyyy', {
                  locale: fr
                })}
              </div>
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                {article.author}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <Section bgClass="bg-white" className="py-12 md:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Share Sidebar */}
            <div className="md:w-16 flex-shrink-0">
              <div className="sticky top-32 flex md:flex-col gap-4">
                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2 hidden md:block text-center">
                  Partager
                </div>
                <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#1877F2] hover:text-white transition-colors">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#1DA1F2] hover:text-white transition-colors">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#0A66C2] hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:text-primary prose-a:text-accent hover:prose-a:text-accent-600">
              <div
                dangerouslySetInnerHTML={{
                  __html: article.content
                }} />
              
            </div>
          </div>
        </div>
      </Section>

      {/* Related Articles */}
      <Section bgClass="bg-slate-50" title="À lire également">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {RELATED_ARTICLES.map((related) =>
          <NewsCard key={related.id} {...related} />
          )}
        </div>
      </Section>
    </div>);

}