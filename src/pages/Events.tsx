import React, { useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { EventCard } from '../components/ui/EventCard';
import { Section } from '../components/ui/Section';
import { useScreenInit } from '../useScreenInit';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday } from
'date-fns';
import { fr } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
const CATEGORIES = [
'Tous',
'Festivals',
'Réunions municipales',
'Manifestations culturelles',
'Événements sportifs'];

const MOCK_EVENTS = [
{
  id: '1',
  title: 'Conseil Municipal Ordinaire',
  date: new Date(2026, 5, 15),
  location: 'Hôtel de Ville',
  time: '09:00 - 14:00',
  category: 'Réunions municipales'
},
{
  id: '2',
  title: 'Festival des Cultures de la Ngounié',
  date: new Date(2026, 6, 10),
  location: "Place de l'Indépendance",
  time: 'Toute la journée',
  category: 'Festivals'
},
{
  id: '3',
  title: 'Tournoi de Football de la Jeunesse',
  date: new Date(2026, 6, 20),
  location: 'Stade Municipal',
  time: '15:00',
  category: 'Événements sportifs'
},
{
  id: '4',
  title: 'Exposition Artisanale',
  date: new Date(2026, 5, 25),
  location: 'Centre Culturel',
  time: '10:00 - 18:00',
  category: 'Manifestations culturelles'
}];

export function Events() {
  useScreenInit();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // Mocking June 2026
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({
    start: monthStart,
    end: monthEnd
  });
  const filteredEvents = MOCK_EVENTS.filter((event) => {
    const matchesCategory =
    activeCategory === 'Tous' || event.category === activeCategory;
    const matchesDate = !selectedDate || isSameDay(event.date, selectedDate);
    return matchesCategory && matchesDate;
  }).sort((a, b) => a.date.getTime() - b.date.getTime());
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <PageHeader
        title="Agenda de la Ville"
        subtitle="Ne manquez aucun événement à Fougamou : réunions, festivals, sport et culture."
        breadcrumbs={[
        {
          label: 'Événements'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=2572&auto=format&fit=crop" />
      

      <Section>
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Calendar Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-32">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold text-slate-900 capitalize">
                  {format(currentDate, 'MMMM yyyy', {
                    locale: fr
                  })}
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={prevMonth}
                    className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                    
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextMonth}
                    className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
                    
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day) =>
                <div
                  key={day}
                  className="text-xs font-bold text-slate-400 py-2">
                  
                    {day}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {/* Empty cells for start of month offset */}
                {Array.from({
                  length: (monthStart.getDay() + 6) % 7
                }).map((_, i) =>
                <div key={`empty-${i}`} className="aspect-square" />
                )}

                {daysInMonth.map((day, i) => {
                  const hasEvent = MOCK_EVENTS.some((e) =>
                  isSameDay(e.date, day)
                  );
                  const isSelected =
                  selectedDate && isSameDay(day, selectedDate);
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedDate(isSelected ? null : day)}
                      className={cn(
                        'aspect-square flex flex-col items-center justify-center rounded-full text-sm transition-all relative',
                        !isSameMonth(day, currentDate) ?
                        'text-slate-300' :
                        'text-slate-700 hover:bg-slate-100',
                        isToday(day) &&
                        !isSelected &&
                        'bg-primary-50 text-primary font-bold',
                        isSelected &&
                        'bg-primary text-white font-bold shadow-md'
                      )}>
                      
                      <span>{format(day, 'd')}</span>
                      {hasEvent &&
                      <span
                        className={cn(
                          'absolute bottom-1 w-1 h-1 rounded-full',
                          isSelected ? 'bg-white' : 'bg-accent'
                        )} />

                      }
                    </button>);

                })}
              </div>

              {selectedDate &&
              <div className="mt-6 pt-6 border-t border-slate-100">
                  <button
                  onClick={() => setSelectedDate(null)}
                  className="text-sm text-primary font-medium hover:text-primary-700">
                  
                    Voir tous les événements
                  </button>
                </div>
              }
            </div>
          </div>

          {/* Events List */}
          <div className="lg:col-span-2">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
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

            <div className="space-y-4">
              {filteredEvents.length > 0 ?
              filteredEvents.map((event) =>
              <EventCard key={event.id} {...event} />
              ) :

              <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
                  <p className="text-slate-500 text-lg">
                    Aucun événement prévu pour cette sélection.
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </Section>
    </div>);

}