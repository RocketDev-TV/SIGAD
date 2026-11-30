import React, { useEffect, useState } from 'react';
import { sigadApi } from '../../services/api';
import { IncidenciaItem } from '../../types/sigad.types';
import { StatusBadge } from '../../components/ui/StatusBadge';

export const ResidentIncidenciasPage: React.FC = () => {
  const [items, setItems] = useState<IncidenciaItem[]>([]);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const load = () => sigadApi.getIncidencias().then(setItems).catch(() => null);
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sigadApi.createIncidencia({ titulo, categoria: 'Mantenimiento', ubicacion: 'Mi Departamento', prioridad: 'MEDIA', descripcion });
    setTitulo('');
    setDescripcion('');
    load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
        <h2 className="font-bold text-slate-900">Reportar Incidencia</h2>
        <input placeholder="Ej. Fuga de agua en el baño" value={titulo} onChange={(e) => setTitulo(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" required />
        <textarea placeholder="Describe el problema..." value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" rows={3} required />
        <button type="submit" className="bg-sigad-blue text-white text-sm font-medium px-4 py-2 rounded-xl">Enviar reporte</button>
      </form>

      <div className="space-y-3">
        {items.map((i) => (
          <div key={i.id} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">{i.titulo}</p>
              <p className="text-xs text-slate-500">{i.descripcion}</p>
            </div>
            <StatusBadge value={i.estado} />
          </div>
        ))}
      </div>
    </div>
  );
};
