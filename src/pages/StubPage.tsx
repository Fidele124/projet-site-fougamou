import React from 'react';
import { useLocation } from 'react-router-dom';
import { Section } from '../components/ui/Section';
import { HardHat } from 'lucide-react';
import { useScreenInit } from '../useScreenInit';
export function StubPage() {
  useScreenInit();
  const location = useLocation();
  const path = location.pathname.replace('/', '').replace(/-/g, ' ');
  return (
    <div className="pt-32 pb-20 min-h-[70vh] flex items-center justify-center bg-slate-50">
      <Section align="center">
        <div className="flex flex-col items-center max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-primary-100 text-primary rounded-full flex items-center justify-center mb-6">
            <HardHat className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-4 capitalize">
            {path || 'Page'}
          </h1>
          <p className="text-slate-600 mb-8">
            Cette page est actuellement en cours de construction. Elle sera
            disponible prochainement dans le cadre du déploiement du portail
            numérique.
          </p>
        </div>
      </Section>
    </div>);

}