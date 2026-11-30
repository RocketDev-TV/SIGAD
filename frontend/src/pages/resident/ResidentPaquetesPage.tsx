import React, { useEffect, useState } from 'react';
import { sigadApi } from '../../services/api';
import { PaqueteItem } from '../../types/sigad.types';
import { StatusBadge } from '../../components/ui/StatusBadge';

export const ResidentPaquetesPage: React.FC = () => {
  const [paquetes, setPaquetes] = useState<PaqueteItem[]>([]);
  useEffect(() => { sigadApi.getPaquetes().then(setPaquetes).catch(() => null); }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Mis Paquetes</h1>
      {paquetes.map((p) => (
        <div key={p.id} className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between">
          <div>
            <p className="font-bold text-slate-900">{p.empresa} • {p.folio}</p>
            <p className="text-xs text-slate-500">PIN de entrega: <span className="font-mono font-bold text-sigad-blue">{p.codigoPin}</span></p>
          </div>
          <StatusBadge value={p.estado} />
        </div>
      ))}
    </div>
  );
};
