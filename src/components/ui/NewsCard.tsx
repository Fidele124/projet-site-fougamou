import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { cn } from '../../lib/utils';
interface NewsCardProps {
  id: string;
  title: string;
  excerpt: string;
  date: Date;
  category: string;
  imageUrl: string;
  featured?: boolean;
}
export function NewsCard({
  id,
  title,
  excerpt,
  date,
  category,
  imageUrl,
  featured = false
}: NewsCardProps) {
  return (
    <Link
      to={`/actualites/${id}`}
      className={cn(
        'group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300',
        featured ? 'md:flex-row md:col-span-2 lg:col-span-3' : ''
      )}>
      
      <div
        className={cn(
          'relative overflow-hidden',
          featured ? 'md:w-1/2 lg:w-3/5' : 'aspect-video'
        )}>
        
        <div className="absolute top-4 left-4 z-10 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {category}
        </div>
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        
      </div>

      <div
        className={cn(
          'flex flex-col justify-between p-6',
          featured ? 'md:w-1/2 lg:w-2/5' : 'flex-grow'
        )}>
        
        <div>
          <div className="flex items-center text-slate-500 text-sm mb-3">
            <Calendar className="w-4 h-4 mr-2" />
            {format(date, 'dd MMMM yyyy', {
              locale: fr
            })}
          </div>
          <h3
            className={cn(
              'font-display font-bold text-primary group-hover:text-accent transition-colors mb-3',
              featured ? 'text-2xl' : 'text-xl line-clamp-2'
            )}>
            
            {title}
          </h3>
          <p
            className={cn(
              'text-slate-600 mb-6',
              featured ? 'text-base' : 'text-sm line-clamp-3'
            )}>
            
            {excerpt}
          </p>
        </div>

        <div className="flex items-center text-primary font-semibold text-sm group-hover:text-accent transition-colors mt-auto">
          Lire l'article{' '}
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>);

}