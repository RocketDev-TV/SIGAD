import React, { useEffect, useState } from 'react';
import { sigadApi } from '../../services/api';
import { PagoCuotaItem } from '../../types/sigad.types';
import { StatusBadge } from '../../components/ui/StatusBadge';

export const ResidentPagosPage: React.FC = () => {
  const [cuotas, setCuotas] = useState<PagoCuotaItem[]>([]);
  useEffect(() => { sigadApi.getCuotas('2026-10').then((res) => setCuotas(Array.isArray(res) ? res : res.items || [])).catch(() => null); }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Mis Pagos y Cuotas</h1>
      <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
        <p className="text-xs text-slate-500">CLABE Interbancaria del condominio</p>
        <p className="font-mono font-bold text-sm text-sigad-blue">012 180 00123456789 0</p>
      </div>
      {cuotas.map((c) => (
        <div key={c.id} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="font-semibold text-sm">{c.periodoEtiqueta}</p>
            <p className="text-xs text-slate-500">${Number(c.monto).toFixed(2)} MXN</p>
          </div>
          <StatusBadge value={c.estado} />
        </div>
      ))}
    </div>
  );
};
