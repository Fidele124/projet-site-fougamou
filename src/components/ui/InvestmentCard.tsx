import React from 'react';
import { ArrowRight } from 'lucide-react';
interface InvestmentCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  kpi: string;
  kpiLabel: string;
}
export function InvestmentCard({
  title,
  description,
  icon,
  kpi,
  kpiLabel
}: InvestmentCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
      <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-display font-bold text-slate-900 mb-3">
        {title}
      </h3>
      <p className="text-slate-600 text-sm leading-relaxed mb-6">
        {description}
      </p>

      <div className="pt-6 border-t border-slate-100 flex items-end justify-between">
        <div>
          <div className="text-2xl font-display font-bold text-secondary mb-1">
            {kpi}
          </div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            {kpiLabel}
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-colors">
          <ArrowRight className="w-5 h-5" />
        </div>
      </div>
    </div>);

}