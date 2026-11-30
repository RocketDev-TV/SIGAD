import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, Package, Wrench, Megaphone, CreditCard, User } from 'lucide-react';
import { TopHeader } from './TopHeader';

const TABS = [
  { to: '/residente', label: 'Inicio', icon: Home, end: true },
  { to: '/residente/paquetes', label: 'Paquetes', icon: Package },
  { to: '/residente/incidencias', label: 'Incidencias', icon: Wrench },
  { to: '/residente/avisos', label: 'Avisos', icon: Megaphone },
  { to: '/residente/pagos', label: 'Pagos', icon: CreditCard },
  { to: '/residente/perfil', label: 'Mi Depto', icon: User },
];

export const ResidentLayout: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-slate-50 pb-16 md:pb-0">
    <TopHeader section="Portal del Residente" />
    <div className="bg-white border-b border-slate-200 hidden md:block">
      <div className="max-w-5xl mx-auto px-6 flex gap-6">
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-2 py-3.5 text-sm font-medium border-b-2 transition ${
                isActive ? 'border-sigad-teal text-sigad-blue' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </div>
    </div>
    <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-6">
      <Outlet />
    </main>
    <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex justify-around py-2 md:hidden z-40">
      {TABS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-col items-center text-[11px] font-medium ${isActive ? 'text-sigad-teal' : 'text-slate-500'}`
          }
        >
          <Icon className="w-5 h-5 mb-0.5" />
          {label}
        </NavLink>
      ))}
    </nav>
  </div>
);
