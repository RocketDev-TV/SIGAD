import React from 'react';
import { LogOut, Building2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const TopHeader: React.FC<{ section: string }> = ({ section }) => {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Building2 className="w-4 h-4 text-sigad-teal" />
        <span className="font-medium text-slate-700">
          {user.condominio.torre} - {user.condominio.nombre}
        </span>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{section}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-slate-900">{user.nombre}</p>
          <p className="text-xs text-slate-500">{user.rol}</p>
        </div>
        <button
          onClick={logout}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
        >
          <LogOut className="w-3.5 h-3.5" /> Salir
        </button>
      </div>
    </header>
  );
};
