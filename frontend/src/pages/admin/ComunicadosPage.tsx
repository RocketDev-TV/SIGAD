import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { sigadApi } from '../../services/api';
import { ComunicadoItem } from '../../types/sigad.types';
import { Modal } from '../../components/ui/Modal';

export const ComunicadosPage: React.FC = () => {
  const [comunicados, setComunicados] = useState<ComunicadoItem[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ titulo: '', mensaje: '', categoria: 'COMUNIDAD', destinatarios: 'TODOS' });

  const load = () => sigadApi.getComunicados().then(setComunicados).catch(() => null);
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await sigadApi.createComunicado(form);
    setOpen(false);
    setForm({ titulo: '', mensaje: '', categoria: 'COMUNIDAD', destinatarios: 'TODOS' });
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Muro de avisos</h1>
          <p className="text-sm text-slate-500">Mantén informada a la comunidad con los avisos del condominio.</p>
        </div>
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 bg-sigad-blue text-white text-sm font-medium px-4 py-2.5 rounded-xl">
          <Plus className="w-4 h-4" /> Nuevo Comunicado
        </button>
      </div>

      <div className="space-y-3">
        {comunicados.map((c) => (
          <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-sigad-teal">{c.categoria}</span>
              <span>•</span>
              <span>{c.destinatarios}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">{c.titulo}</h3>
            <p className="text-sm text-slate-600">{c.mensaje}</p>
          </div>
        ))}
      </div>

      <Modal open={open} title="Nuevo Comunicado" onClose={() => setOpen(false)}>
        <form onSubmit={handleCreate} className="space-y-3">
          <input placeholder="Título" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" required />
          <textarea placeholder="Mensaje para la comunidad" value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" rows={4} required />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-slate-600">Cancelar</button>
            <button type="submit" className="px-4 py-2 text-sm bg-sigad-blue text-white rounded-lg font-medium">Publicar</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
