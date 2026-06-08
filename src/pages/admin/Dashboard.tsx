import React from 'react';
import { Link } from 'react-router-dom';
import {
  Newspaper,
  CalendarDays,
  FileText,
  Images,
  Plus,
  ArrowUpRight,
  TrendingUp } from
'lucide-react';
import { useAdminData } from '../../contexts/AdminDataContext';
import { useScreenInit } from '../../useScreenInit';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
export function Dashboard() {
  useScreenInit();
  const { news, events, documents, media } = useAdminData();
  const stats = [
  {
    label: 'Actualités',
    value: news.length,
    icon: Newspaper,
    to: '/admin/actualites',
    color: 'bg-primary-50 text-primary'
  },
  {
    label: 'Événements à venir',
    value: events.length,
    icon: CalendarDays,
    to: '/admin/evenements',
    color: 'bg-secondary-50 text-secondary'
  },
  {
    label: 'Documents',
    value: documents.length,
    icon: FileText,
    to: '/admin/documents',
    color: 'bg-accent-50 text-accent-600'
  },
  {
    label: 'Médias',
    value: media.length,
    icon: Images,
    to: '/admin/galerie',
    color: 'bg-purple-50 text-purple-600'
  }];

  const quickActions = [
  {
    label: 'Nouvelle actualité',
    to: '/admin/actualites',
    icon: Newspaper
  },
  {
    label: 'Nouvel événement',
    to: '/admin/evenements',
    icon: CalendarDays
  },
  {
    label: 'Ajouter un document',
    to: '/admin/documents',
    icon: FileText
  },
  {
    label: 'Ajouter un média',
    to: '/admin/galerie',
    icon: Images
  }];

  const recent = news.slice(0, 4);
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-ink">
          Tableau de bord
        </h1>
        <p className="text-slate-500 mt-1">
          Bienvenue dans l'espace d'administration de la Ville de Fougamou.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {stats.map((s) =>
        <Link
          key={s.label}
          to={s.to}
          className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition-all group">
          
            <div className="flex items-start justify-between mb-4">
              <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color}`}>
              
                <s.icon className="w-6 h-6" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
            </div>
            <div className="text-3xl font-display font-bold text-ink">
              {s.value}
            </div>
            <div className="text-sm text-slate-500 mt-1">{s.label}</div>
          </Link>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent News */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-display font-bold text-ink">
              Dernières actualités
            </h2>
            <Link
              to="/admin/actualites"
              className="text-sm text-primary font-medium hover:underline">
              
              Voir tout
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recent.map((n) =>
            <div
              key={n.id}
              className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
              
                <img
                src={n.imageUrl}
                alt=""
                className="w-14 h-14 rounded-lg object-cover shrink-0" />
              
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-ink truncate">{n.title}</div>
                  <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                    <span>
                      {format(parseISO(n.date), 'dd MMM yyyy', {
                      locale: fr
                    })}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>{n.category}</span>
                  </div>
                </div>
                <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${n.status === 'published' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                
                  {n.status === 'published' ? 'Publié' : 'Brouillon'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display font-bold text-ink mb-4">
              Actions rapides
            </h2>
            <div className="space-y-2">
              {quickActions.map((a) =>
              <Link
                key={a.label}
                to={a.to}
                className="flex items-center gap-3 px-4 py-3 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary transition-colors">
                
                  <Plus className="w-4 h-4" />
                  {a.label}
                </Link>
              )}
            </div>
          </div>

          <div className="bg-primary-950 rounded-2xl p-6 text-white">
            <TrendingUp className="w-8 h-8 text-accent mb-3" />
            <div className="text-2xl font-display font-bold">+12%</div>
            <div className="text-sm text-primary-100 mt-1">
              de fréquentation du portail ce mois-ci.
            </div>
          </div>
        </div>
      </div>
    </div>);

}