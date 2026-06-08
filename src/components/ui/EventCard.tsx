import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
interface EventCardProps {
  title: string;
  date: Date;
  location: string;
  time: string;
  category: string;
}
export function EventCard({
  title,
  date,
  location,
  time,
  category
}: EventCardProps) {
  const day = format(date, 'dd');
  const month = format(date, 'MMM', {
    locale: fr
  }).toUpperCase();
  return (
    <div className="flex bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow group cursor-pointer">
      {/* Date Block */}
      <div className="bg-primary-50 w-24 flex flex-col items-center justify-center border-r border-primary-100 p-4 group-hover:bg-primary group-hover:text-white transition-colors">
        <span className="text-3xl font-display font-bold text-primary group-hover:text-white">
          {day}
        </span>
        <span className="text-sm font-semibold text-primary-600 group-hover:text-primary-100">
          {month}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex-grow">
        <div className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
          {category}
        </div>
        <h3 className="font-display font-bold text-lg text-slate-900 mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-slate-500">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1.5 text-slate-400" />
            {time}
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300"></div>
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-1.5 text-slate-400" />
            {location}
          </div>
        </div>
      </div>
    </div>);

}