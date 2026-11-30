import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { sigadApi } from '../../services/api';
import { IncidenciaItem } from '../../types/sigad.types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';

export const IncidenciasPage: React.FC = () => {
  const [incidencias, setIncidencias] = useState<IncidenciaItem[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ titulo: '', categoria: 'Plomería', ubicacion: '', prioridad: 'MEDIA', descripcion: '' });

  const load = () => sigadApi.getIncidencias().then(setIncidencias).catch(() => null);
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await sigadApi.createIncidencia(form);
    setOpen(false);
    setForm({ titulo: '', categoria: 'Plomería', ubicacion: '', prioridad: 'MEDIA', descripcion: '' });
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Mantenimiento e incidencias</h1>
          <p className="text-sm text-slate-500">Organiza los reportes y da seguimiento a cada solicitud.</p>
        </div>
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 bg-sigad-blue text-white text-sm font-medium px-4 py-2.5 rounded-xl">
          <Plus className="w-4 h-4" /> Nueva incidencia
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(['NUEVO', 'EN_PROCESO', 'RESUELTO'] as const).map((col) => (
          <div key={col} className="bg-slate-100/80 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-700">{col.replace('_', ' ')}</h3>
              <span className="text-xs bg-white px-2 py-0.5 rounded-full font-semibold">
                {incidencias.filter((i) => i.estado === col).length}
              </span>
            </div>
            {incidencias
              .filter((i) => i.estado === col)
              .map((inc) => (
                <div key={inc.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <StatusBadge value={inc.prioridad} />
                    <span className="text-xs text-slate-400">{inc.categoria}</span>
                  </div>
                  <h4 className="font-semibold text-sm text-slate-900">{inc.titulo}</h4>
                  <p className="text-xs text-slate-600">{inc.descripcion}</p>
                  <p className="text-xs text-slate-400">{inc.ubicacion}</p>
                </div>
              ))}
          </div>
        ))}
      </div>

      <Modal open={open} title="Reportar nueva incidencia" onClose={() => setOpen(false)}>
        <form onSubmit={handleCreate} className="space-y-3">
          <input placeholder="Título de la incidencia" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" required />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Ubicación (Ej. Pasillo piso 3)" value={form.ubicacion} onChange={(e) => setForm({ ...form, ubicacion: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" required />
            <select value={form.prioridad} onChange={(e) => setForm({ ...form, prioridad: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm">
              <option value="BAJA">Baja</option>
              <option value="MEDIA">Media</option>
              <option value="ALTA">Alta</option>
            </select>
          </div>
          <textarea placeholder="Descripción detallada" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" rows={3} required />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-slate-600">Cancelar</button>
            <button type="submit" className="px-4 py-2 text-sm bg-sigad-blue text-white rounded-lg font-medium">Crear Incidencia</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
