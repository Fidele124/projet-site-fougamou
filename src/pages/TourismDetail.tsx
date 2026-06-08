import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Calendar,
  Activity,
  ArrowLeft,
  Info } from
'lucide-react';
import { Section } from '../components/ui/Section';
import { TourismCard } from '../components/ui/TourismCard';
import { InteractiveMap } from '../components/map/InteractiveMap';
import { useScreenInit } from '../useScreenInit';
const MOCK_DESTINATION = {
  id: 'chutes-imperatrice',
  title: "Chutes de l'Impératrice",
  category: 'Nature',
  location: 'Sur le fleuve Ngounié, à 15km de Fougamou',
  description: `
    <p>Les Chutes de l'Impératrice figurent parmi les sites naturels les plus spectaculaires de la province de la Ngounié. Situées sur le fleuve du même nom, ces impressionnantes cascades offrent un spectacle saisissant, particulièrement en saison des pluies où le débit de l'eau est à son maximum.</p>
    
    <h3>Un site chargé d'histoire</h3>
    <p>Le site doit son nom à l'explorateur Paul Du Chaillu qui, lors de son passage dans la région au 19ème siècle, fut émerveillé par la beauté des lieux. Aujourd'hui, c'est un lieu de pèlerinage pour les amoureux de la nature et un site sacré pour les populations locales.</p>
    
    <h3>La biodiversité environnante</h3>
    <p>Les abords des chutes abritent une flore et une faune exceptionnelles. Il n'est pas rare d'y observer diverses espèces d'oiseaux aquatiques, des singes dans la canopée environnante, et une végétation luxuriante typique de la forêt équatoriale gabonaise.</p>
  `,
  images: [
  'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=2572&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=1000&auto=format&fit=crop'],

  practical: {
    access: 'Piste carrossable (4x4 recommandé en saison des pluies)',
    season: "Toute l'année (spectaculaire de Novembre à Mai)",
    duration: 'Prévoir une demi-journée',
    difficulty: "Facile (marche d'approche de 15 min)"
  }
};
const NEARBY = [
{
  id: 'parc-waka',
  title: 'Parc National de Waka',
  location: 'À proximité de Fougamou',
  category: 'Parc National',
  imageUrl:
  'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop'
},
{
  id: 'grottes',
  title: 'Grottes de Bongolo',
  location: 'Région de la Ngounié',
  category: 'Exploration',
  imageUrl:
  'https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=1000&auto=format&fit=crop'
}];

export function TourismDetail() {
  useScreenInit();
  const { id } = useParams();
  // Mock fetch
  const dest = MOCK_DESTINATION;
  const [mainImage, setMainImage] = useState(dest.images[0]);
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero */}
      <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={mainImage}
            alt={dest.title}
            className="w-full h-full object-cover transition-all duration-500" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-900/60 to-primary-800/30"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/tourisme"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors text-sm font-medium">
              
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux destinations
            </Link>

            <div className="mb-4">
              <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                {dest.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 leading-tight">
              {dest.title}
            </h1>

            <div className="flex items-center text-white/90 text-lg">
              <MapPin className="w-5 h-5 mr-2 text-accent" />
              {dest.location}
            </div>
          </div>
        </div>
      </div>

      <Section className="py-12 md:py-20">
        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Gallery Thumbnails */}
            <div className="flex gap-4 overflow-x-auto pb-2">
              {dest.images.map((img, i) =>
              <button
                key={i}
                onClick={() => setMainImage(img)}
                className={`relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${mainImage === img ? 'border-accent' : 'border-transparent'}`}>
                
                  <img
                  src={img}
                  alt="Thumbnail"
                  className="w-full h-full object-cover" />
                
                </button>
              )}
            </div>

            {/* Description */}
            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:text-primary">
              <div
                dangerouslySetInnerHTML={{
                  __html: dest.description
                }} />
              
            </div>

            {/* Map Snippet */}
            <div>
              <h3 className="text-2xl font-display font-bold text-primary mb-6">
                Localisation
              </h3>
              <div className="h-[300px] rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <InteractiveMap />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 sticky top-32">
              <h3 className="text-xl font-display font-bold text-primary mb-6 flex items-center">
                <Info className="w-5 h-5 mr-2 text-accent" />
                Informations Pratiques
              </h3>

              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 mb-1">
                      Accès
                    </div>
                    <div className="text-sm text-slate-600">
                      {dest.practical.access}
                    </div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 mb-1">
                      Meilleure saison
                    </div>
                    <div className="text-sm text-slate-600">
                      {dest.practical.season}
                    </div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 mb-1">
                      Durée conseillée
                    </div>
                    <div className="text-sm text-slate-600">
                      {dest.practical.duration}
                    </div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-primary">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 mb-1">
                      Difficulté
                    </div>
                    <div className="text-sm text-slate-600">
                      {dest.practical.difficulty}
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Nearby */}
      <Section bgClass="bg-slate-50" title="À découvrir aux alentours">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {NEARBY.map((item) =>
          <TourismCard key={item.id} {...item} />
          )}
        </div>
      </Section>
    </div>);

}