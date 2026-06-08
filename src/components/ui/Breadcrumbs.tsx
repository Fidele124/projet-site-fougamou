import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '../../lib/utils';
interface BreadcrumbItem {
  label: string;
  path?: string;
}
interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  light?: boolean;
}
export function Breadcrumbs({
  items,
  className,
  light = false
}: BreadcrumbsProps) {
  return (
    <nav className={cn('flex text-sm', className)} aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        <li className="inline-flex items-center">
          <Link
            to="/"
            className={cn(
              'inline-flex items-center hover:text-accent transition-colors',
              light ?
              'text-white/80 hover:text-white' :
              'text-slate-500 hover:text-slate-900'
            )}>
            
            <Home className="w-4 h-4 mr-2" />
            Accueil
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index}>
              <div className="flex items-center">
                <ChevronRight
                  className={cn(
                    'w-4 h-4 mx-1',
                    light ? 'text-white/50' : 'text-slate-400'
                  )} />
                
                {isLast || !item.path ?
                <span
                  className={cn(
                    'ml-1 md:ml-2 font-medium',
                    light ? 'text-white' : 'text-slate-800'
                  )}
                  aria-current="page">
                  
                    {item.label}
                  </span> :

                <Link
                  to={item.path}
                  className={cn(
                    'ml-1 md:ml-2 hover:text-accent transition-colors',
                    light ?
                    'text-white/80 hover:text-white' :
                    'text-slate-500 hover:text-slate-900'
                  )}>
                  
                    {item.label}
                  </Link>
                }
              </div>
            </li>);

        })}
      </ol>
    </nav>);

}