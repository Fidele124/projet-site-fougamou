import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Newspaper,
  CalendarDays,
  FileText,
  Images,
  ArrowLeft,
  Menu,
  X,
  LogOut,
  Settings } from
'lucide-react';
import { cn } from '../../lib/utils';
const navItems = [
{
  to: '/admin',
  label: 'Tableau de bord',
  icon: LayoutDashboard,
  end: true
},
{
  to: '/admin/actualites',
  label: 'Actualités',
  icon: Newspaper
},
{
  to: '/admin/evenements',
  label: 'Événements',
  icon: CalendarDays
},
{
  to: '/admin/documents',
  label: 'Documents',
  icon: FileText
},
{
  to: '/admin/galerie',
  label: 'Galerie',
  icon: Images
}];

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const SidebarContent = () =>
  <>
      <div className="px-6 py-6 border-b border-primary-800">
        <Link
        to="/admin"
        className="flex items-center gap-3"
        onClick={() => setMobileOpen(false)}>
        
          <div className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center font-display font-bold text-xl">
            F
          </div>
          <div className="text-white">
            <div className="font-display font-bold leading-tight">Fougamou</div>
            <div className="text-xs text-primary-200">Administration</div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map((item) =>
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        onClick={() => setMobileOpen(false)}
        className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
          isActive ?
          'bg-white text-primary' :
          'text-primary-100 hover:bg-primary-800 hover:text-white'
        )
        }>
        
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
      )}
      </nav>

      <div className="px-3 py-4 border-t border-primary-800 space-y-1">
        <Link
        to="/"
        onClick={() => setMobileOpen(false)}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-100 hover:bg-primary-800 hover:text-white transition-colors">
        
          <ArrowLeft className="w-5 h-5" />
          Retour au site
        </Link>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-100 hover:bg-primary-800 hover:text-white transition-colors">
          <LogOut className="w-5 h-5" />
          Déconnexion
        </button>
      </div>
    </>;

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-primary-950 flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen &&
      <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
          className="absolute inset-0 bg-ink/50"
          onClick={() => setMobileOpen(false)} />
        
          <aside className="relative w-64 bg-primary-950 flex flex-col">
            <button
            className="absolute top-5 right-4 text-white p-1"
            onClick={() => setMobileOpen(false)}
            aria-label="Fermer le menu">
            
              <X className="w-6 h-6" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      }

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
          <button
            className="lg:hidden p-2 -ml-2 text-slate-600"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu">
            
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden lg:block text-sm text-slate-500">
            Espace d'administration municipale
          </div>
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors"
              aria-label="Paramètres">
              
              <Settings className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-semibold text-ink leading-tight">
                  Administrateur
                </div>
                <div className="text-xs text-slate-500">Mairie de Fougamou</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-sm">
                AD
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>);

}