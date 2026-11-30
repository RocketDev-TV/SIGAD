import React from 'react';
import { Link } from 'react-router-dom';
import { Package, CreditCard, Megaphone } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const ResidentHomePage: React.FC = () => {
  const { user } = useAuth();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Hola, {user?.nombre.split(' ')[0]}</h1>
        <p className="text-sm text-slate-500">
          {user?.condominio.nombre} • Departamento {user?.departamento?.numero}
        </p>
      </div>

      <div className="bg-sigad-blue text-white rounded-2xl p-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-teal-300 font-semibold">Paquetería en caseta</p>
          <p className="text-lg font-bold mt-1">Tienes 1 paquete listo para recoger</p>
          <p className="text-xs text-slate-300 mt-0.5">PIN de recogida: 482619</p>
        </div>
        <Link to="/residente/paquetes" className="bg-teal-500 text-slate-950 font-semibold text-xs px-4 py-2 rounded-xl">
          Ver PIN / QR
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/residente/paquetes" className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
          <Package className="w-5 h-5 text-sigad-teal" />
          <div>
            <p className="font-semibold text-sm">Mis Paquetes</p>
            <p className="text-xs text-slate-500">1 pendiente en recepción</p>
          </div>
        </Link>
        <Link to="/residente/pagos" className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
          <CreditCard className="w-5 h-5 text-sigad-teal" />
          <div>
            <p className="font-semibold text-sm">Saldo actual</p>
            <p className="text-xs text-slate-500">$2,450.00 MXN</p>
          </div>
        </Link>
        <Link to="/residente/avisos" className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
          <Megaphone className="w-5 h-5 text-sigad-teal" />
          <div>
            <p className="font-semibold text-sm">Comunicados</p>
            <p className="text-xs text-slate-500">Avisos de administración</p>
          </div>
        </Link>
      </div>
    </div>
  );
};
