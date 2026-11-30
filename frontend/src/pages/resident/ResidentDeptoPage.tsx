import React from 'react';
import { useAuth } from '../../context/AuthContext';

export const ResidentDeptoPage: React.FC = () => {
  const { user } = useAuth();
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
      <h1 className="text-xl font-bold text-slate-900">Mi Perfil / Departamento</h1>
      <p className="text-sm text-slate-700"><span className="font-semibold">Titular:</span> {user?.nombre}</p>
      <p className="text-sm text-slate-700"><span className="font-semibold">Correo:</span> {user?.email}</p>
      <p className="text-sm text-slate-700"><span className="font-semibold">Condominio:</span> {user?.condominio.torre} - {user?.condominio.nombre}</p>
      <p className="text-sm text-slate-700"><span className="font-semibold">Departamento:</span> {user?.departamento?.numero || 'N/A'}</p>
    </div>
  );
};
