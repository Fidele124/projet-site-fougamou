import React from 'react';
import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
interface TourismCardProps {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  category: string;
}
export function TourismCard({
  id,
  title,
  location,
  imageUrl,
  category
}: TourismCardProps) {
  return (
    <Link
      to={`/tourisme/${id}`}
      className="group relative h-[400px] rounded-2xl overflow-hidden block">
      
      <img
        src={imageUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      
      <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-900/40 to-transparent transition-opacity duration-300"></div>

      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mb-3 border border-white/30">
          {category}
        </div>
        <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-accent-300 transition-colors">
          {title}
        </h3>
        <div className="flex items-center text-white/80 text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </div>
      </div>
    </Link>);

}