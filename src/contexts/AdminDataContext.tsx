import React, { useState, createContext, useContext } from 'react';
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO yyyy-mm-dd
  imageUrl: string;
  status: 'published' | 'draft';
}
export interface EventItem {
  id: string;
  title: string;
  category: string;
  date: string; // ISO
  time: string;
  location: string;
}
export interface DocItem {
  id: string;
  title: string;
  category: string;
  date: string;
  size: string;
  type: 'pdf' | 'doc';
}
export interface MediaItem {
  id: string;
  title: string;
  category: string;
  url: string;
}
interface AdminData {
  news: NewsItem[];
  events: EventItem[];
  documents: DocItem[];
  media: MediaItem[];
  addNews: (n: Omit<NewsItem, 'id'>) => void;
  updateNews: (id: string, n: Omit<NewsItem, 'id'>) => void;
  deleteNews: (id: string) => void;
  addEvent: (e: Omit<EventItem, 'id'>) => void;
  updateEvent: (id: string, e: Omit<EventItem, 'id'>) => void;
  deleteEvent: (id: string) => void;
  addDocument: (d: Omit<DocItem, 'id'>) => void;
  deleteDocument: (id: string) => void;
  addMedia: (m: Omit<MediaItem, 'id'>) => void;
  deleteMedia: (id: string) => void;
}
const uid = () => Math.random().toString(36).slice(2, 9);
const initialNews: NewsItem[] = [
{
  id: 'n1',
  title: 'Lancement des travaux de réhabilitation du marché central',
  excerpt:
  'Le Maire a procédé au lancement officiel des travaux de modernisation du grand marché de Fougamou.',
  category: 'Travaux publics',
  date: '2026-06-01',
  imageUrl:
  'https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=1000&auto=format&fit=crop',
  status: 'published'
},
{
  id: 'n2',
  title: 'Campagne de vaccination gratuite dans les écoles',
  excerpt:
  'La mairie en partenariat avec le centre médical organise une vaste campagne.',
  category: 'Communiqués',
  date: '2026-05-28',
  imageUrl:
  'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1000&auto=format&fit=crop',
  status: 'published'
},
{
  id: 'n3',
  title: "Nouveau partenariat pour l'éclairage public solaire",
  excerpt:
  "Signature d'un accord pour l'installation de 500 lampadaires solaires.",
  category: 'Développement',
  date: '2026-05-25',
  imageUrl:
  'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop',
  status: 'draft'
}];

const initialEvents: EventItem[] = [
{
  id: 'e1',
  title: 'Conseil Municipal Ordinaire',
  category: 'Réunions municipales',
  date: '2026-06-15',
  time: '09:00 - 14:00',
  location: 'Hôtel de Ville'
},
{
  id: 'e2',
  title: 'Festival des Cultures de la Ngounié',
  category: 'Festivals',
  date: '2026-07-10',
  time: 'Toute la journée',
  location: "Place de l'Indépendance"
},
{
  id: 'e3',
  title: 'Tournoi de Football de la Jeunesse',
  category: 'Événements sportifs',
  date: '2026-07-20',
  time: '15:00',
  location: 'Stade Municipal'
}];

const initialDocs: DocItem[] = [
{
  id: 'd1',
  title: 'Arrêté municipal portant réglementation de la circulation',
  category: 'Arrêtés municipaux',
  date: '2026-05-12',
  size: '2.4 MB',
  type: 'pdf'
},
{
  id: 'd2',
  title: 'Compte-rendu du Conseil Municipal du 15 Avril 2026',
  category: 'Comptes-rendus',
  date: '2026-04-18',
  size: '1.1 MB',
  type: 'pdf'
},
{
  id: 'd3',
  title: 'Budget Primitif 2026',
  category: 'Budgets',
  date: '2026-01-10',
  size: '5.6 MB',
  type: 'pdf'
},
{
  id: 'd4',
  title: "Formulaire de demande d'acte de naissance",
  category: 'Formulaires',
  date: '2026-01-01',
  size: '450 KB',
  type: 'doc'
}];

const initialMedia: MediaItem[] = [
{
  id: 'm1',
  title: 'Forêt équatoriale',
  category: 'Nature',
  url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop'
},
{
  id: 'm2',
  title: 'Danse traditionnelle',
  category: 'Culture',
  url: 'https://images.unsplash.com/photo-1547471080-7cb2cb6a5a36?q=80&w=1000&auto=format&fit=crop'
},
{
  id: 'm3',
  title: "Chutes d'eau",
  category: 'Nature',
  url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1000&auto=format&fit=crop'
},
{
  id: 'm4',
  title: 'Marché central',
  category: 'Infrastructures',
  url: 'https://images.unsplash.com/photo-1541888087525-efb8a4248ce8?q=80&w=1000&auto=format&fit=crop'
}];

const AdminDataContext = createContext<AdminData | undefined>(undefined);
export function AdminDataProvider({ children }: {children: ReactNode;}) {
  const [news, setNews] = useState<NewsItem[]>(initialNews);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [documents, setDocuments] = useState<DocItem[]>(initialDocs);
  const [media, setMedia] = useState<MediaItem[]>(initialMedia);
  const value: AdminData = {
    news,
    events,
    documents,
    media,
    addNews: (n) =>
    setNews((p) => [
    {
      ...n,
      id: uid()
    },
    ...p]
    ),
    updateNews: (id, n) =>
    setNews((p) =>
    p.map((it) =>
    it.id === id ?
    {
      ...n,
      id
    } :
    it
    )
    ),
    deleteNews: (id) => setNews((p) => p.filter((it) => it.id !== id)),
    addEvent: (e) =>
    setEvents((p) => [
    {
      ...e,
      id: uid()
    },
    ...p]
    ),
    updateEvent: (id, e) =>
    setEvents((p) =>
    p.map((it) =>
    it.id === id ?
    {
      ...e,
      id
    } :
    it
    )
    ),
    deleteEvent: (id) => setEvents((p) => p.filter((it) => it.id !== id)),
    addDocument: (d) =>
    setDocuments((p) => [
    {
      ...d,
      id: uid()
    },
    ...p]
    ),
    deleteDocument: (id) => setDocuments((p) => p.filter((it) => it.id !== id)),
    addMedia: (m) =>
    setMedia((p) => [
    {
      ...m,
      id: uid()
    },
    ...p]
    ),
    deleteMedia: (id) => setMedia((p) => p.filter((it) => it.id !== id))
  };
  return (
    <AdminDataContext.Provider value={value}>
      {children}
    </AdminDataContext.Provider>);

}
export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx)
  throw new Error('useAdminData must be used within AdminDataProvider');
  return ctx;
}