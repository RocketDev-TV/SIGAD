import React, { useEffect, useState } from 'react';
import { sigadApi } from '../../services/api';
import { ComunicadoItem } from '../../types/sigad.types';

export const ResidentComunicadosPage: React.FC = () => {
  const [items, setItems] = useState<ComunicadoItem[]>([]);
  useEffect(() => { sigadApi.getComunicados().then(setItems).catch(() => null); }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Avisos oficiales</h1>
      {items.map((c) => (
        <div key={c.id} className="bg-white p-5 rounded-xl border border-slate-200 space-y-1.5">
          <span className="text-xs font-semibold text-sigad-teal">{c.categoria}</span>
          <h3 className="font-bold text-slate-900">{c.titulo}</h3>
          <p className="text-sm text-slate-600">{c.mensaje}</p>
        </div>
      ))}
    </div>
  );
};
