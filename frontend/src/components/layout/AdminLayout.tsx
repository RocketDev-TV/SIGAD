import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Home, Users, Package, Wrench, Megaphone, DollarSign } from 'lucide-react';
import { TopHeader } from './TopHeader';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/admin', label: 'Inicio', icon: Home, end: true },
  { to: '/admin/residentes', label: 'Residentes', icon: Users },
  { to: '/admin/paqueteria', label: 'Paquetería', icon: Package },
  { to: '/admin/incidencias', label: 'Incidencias', icon: Wrench },
  { to: '/admin/comunicados', label: 'Comunicados', icon: Megaphone },
  { to: '/admin/finanzas', label: 'Finanzas', icon: DollarSign },
];

export const AdminLayout: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const current = NAV_ITEMS.find((i) => i.to === location.pathname)?.label || 'Administración';

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 bg-sigad-navy text-white hidden md:flex flex-col">
        <div className="p-6 border-b border-white/10">
          <span className="text-xl font-bold tracking-tight text-teal-400">SIGAD</span>
          <p className="text-xs text-slate-300 mt-1">
            {user?.condominio.torre} - {user?.condominio.nombre}
          </p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive ? 'bg-teal-500/20 text-teal-300' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex-1 flex flex-col">
        <TopHeader section={current} />
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
