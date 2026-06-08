import React, { useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { Section } from '../components/ui/Section';
import { Search, FileText, Download, File, FileArchive } from 'lucide-react';
import { useScreenInit } from '../useScreenInit';
import { cn } from '../lib/utils';
const CATEGORIES = [
'Tous',
'Arrêtés municipaux',
'Comptes-rendus',
'Budgets',
'Formulaires'];

const MOCK_DOCS = [
{
  id: 1,
  title: 'Arrêté municipal portant réglementation de la circulation',
  category: 'Arrêtés municipaux',
  date: '12 Mai 2026',
  size: '2.4 MB',
  type: 'pdf'
},
{
  id: 2,
  title: 'Compte-rendu du Conseil Municipal du 15 Avril 2026',
  category: 'Comptes-rendus',
  date: '18 Avr 2026',
  size: '1.1 MB',
  type: 'pdf'
},
{
  id: 3,
  title: 'Budget Primitif 2026',
  category: 'Budgets',
  date: '10 Jan 2026',
  size: '5.6 MB',
  type: 'pdf'
},
{
  id: 4,
  title: "Formulaire de demande d'acte de naissance",
  category: 'Formulaires',
  date: '01 Jan 2026',
  size: '450 KB',
  type: 'doc'
},
{
  id: 5,
  title: "Plan Local d'Urbanisme (PLU) - Règlement",
  category: 'Arrêtés municipaux',
  date: '20 Mar 2026',
  size: '12.8 MB',
  type: 'pdf'
},
{
  id: 6,
  title: 'Dossier de demande de subvention aux associations',
  category: 'Formulaires',
  date: '05 Fév 2026',
  size: '800 KB',
  type: 'doc'
}];

export function Documentation() {
  useScreenInit();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tous');
  const filteredDocs = MOCK_DOCS.filter((doc) => {
    const matchesSearch = doc.title.
    toLowerCase().
    includes(searchQuery.toLowerCase());
    const matchesCategory =
    activeCategory === 'Tous' || doc.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-8 h-8 text-red-500" />;
      case 'doc':
        return <File className="w-8 h-8 text-blue-500" />;
      default:
        return <FileArchive className="w-8 h-8 text-slate-500" />;
    }
  };
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <PageHeader
        title="Centre Documentaire"
        subtitle="Consultez et téléchargez les documents officiels, formulaires et publications de la Mairie."
        breadcrumbs={[
        {
          label: 'Documentation'
        }]
        }
        imageUrl="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2572&auto=format&fit=crop" />
      

      <Section>
        <div className="max-w-5xl mx-auto">
          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-6 mb-10">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher un document..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
              
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) =>
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
                  activeCategory === category ?
                  'bg-primary text-white' :
                  'bg-white text-slate-600 hover:bg-primary-50 hover:text-primary border border-slate-200'
                )}>
                
                  {category}
                </button>
              )}
            </div>
          </div>

          {/* List */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {filteredDocs.length > 0 ?
            <div className="divide-y divide-slate-100">
                {filteredDocs.map((doc) =>
              <div
                key={doc.id}
                className="p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-slate-50 transition-colors group">
                
                    <div className="flex-shrink-0 bg-slate-100 p-3 rounded-lg">
                      {getIcon(doc.type)}
                    </div>
                    <div className="flex-grow">
                      <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">
                        {doc.category}
                      </div>
                      <h3 className="font-display font-semibold text-slate-900 mb-1 group-hover:text-primary transition-colors">
                        {doc.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span>{doc.date}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span className="uppercase">
                          {doc.type} • {doc.size}
                        </span>
                      </div>
                    </div>
                    <button className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary-50 text-primary hover:bg-primary hover:text-white transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
              )}
              </div> :

            <div className="p-12 text-center">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-display font-semibold text-slate-900 mb-2">
                  Aucun document trouvé
                </h3>
                <p className="text-slate-500">
                  Essayez de modifier vos critères de recherche.
                </p>
              </div>
            }
          </div>
        </div>
      </Section>
    </div>);

}