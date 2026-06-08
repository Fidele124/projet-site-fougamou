import React, { useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { useScreenInit } from '../useScreenInit';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { cn } from '../lib/utils';
const CATEGORIES = [
'Toutes',
'Nature',
'Événements',
'Infrastructures',
'Culture'];

const MOCK_MEDIA = [
{
  id: 1,
  url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop',
  category: 'Nature',
  title: 'Forêt équatoriale',
  span: 'col-span-1 row-span-2'
},
{
  id: 2,
  url: 'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?q=80&w=1000&auto=format&fit=crop',
  category: 'Culture',
  title: 'Danse traditionnelle',
  span: 'col-span-1 row-span-1'
},
{
  id: 3,
  url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1000&auto=format&fit=crop',
  category: 'Nature',
  title: "Chutes d'eau",
  span: 'col-span-2 row-span-2'
},
{
  id: 4,
  url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
  category: 'Événements',
  title: 'Cérémonie officielle',
  span: 'col-span-1 row-span-1'
},
{
  id: 5,
  url: 'https://images.unsplash.com/photo-1519011985187-444d62641929?q=80&w=1000&auto=format&fit=crop',
  category: 'Nature',
  title: 'Grottes',
  span: 'col-span-1 row-span-1'
},
{
  id: 6,
  url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop',
  category: 'Infrastructures',
  title: 'Nouvelle route',
  span: 'col-span-2 row-span-1'
},
{
  id: 7,
  url: 'https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=1000&auto=format&fit=crop',
  category: 'Infrastructures',
  title: 'Marché central',
  span: 'col-span-1 row-span-1'
}];

export function Gallery() {
  useScreenInit();
  const [activeCategory, setActiveCategory] = useState('Toutes');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const filteredMedia = MOCK_MEDIA.filter(
    (m) => activeCategory === 'Toutes' || m.category === activeCategory
  );
  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null)
    setLightboxIndex((lightboxIndex + 1) % filteredMedia.length);
  };
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null)
    setLightboxIndex(
      (lightboxIndex - 1 + filteredMedia.length) % filteredMedia.length
    );
  };
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <PageHeader
        title="Galerie Média"
        subtitle="Découvrez Fougamou en images : ses paysages, son patrimoine et ses événements."
        breadcrumbs={[
        {
          label: 'Galerie'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=2572&auto=format&fit=crop" />
      

      <Section>
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {CATEGORIES.map((category) =>
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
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

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          <AnimatePresence mode="popLayout">
            {filteredMedia.map((media, index) =>
            <motion.div
              key={media.id}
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
                duration: 0.3
              }}
              className={cn(
                'relative rounded-xl overflow-hidden group cursor-pointer',
                media.span
              )}
              onClick={() => openLightbox(index)}>
              
                <img
                src={media.url}
                alt={media.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              
                <div className="absolute inset-0 bg-primary-950/0 group-hover:bg-primary-950/40 transition-colors duration-300 flex items-center justify-center">
                  <Maximize2 className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-50 group-hover:scale-100" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-medium text-sm">
                    {media.title}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-sm"
          onClick={closeLightbox}>
          
            <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={closeLightbox}>
            
              <X className="w-8 h-8" />
            </button>

            <button
            className="absolute left-6 text-white/70 hover:text-white transition-colors p-2"
            onClick={prevImage}>
            
              <ChevronLeft className="w-10 h-10" />
            </button>

            <motion.img
            key={lightboxIndex}
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            exit={{
              opacity: 0,
              x: -20
            }}
            src={filteredMedia[lightboxIndex].url}
            alt={filteredMedia[lightboxIndex].title}
            className="max-h-[85vh] max-w-[85vw] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()} />
          

            <button
            className="absolute right-6 text-white/70 hover:text-white transition-colors p-2"
            onClick={nextImage}>
            
              <ChevronRight className="w-10 h-10" />
            </button>

            <div className="absolute bottom-6 left-0 right-0 text-center text-white/80">
              <p className="font-display font-medium text-lg">
                {filteredMedia[lightboxIndex].title}
              </p>
              <p className="text-sm">
                {lightboxIndex + 1} / {filteredMedia.length}
              </p>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}