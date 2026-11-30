import React, { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { sigadApi } from '../../services/api';
import { ResidenteItem } from '../../types/sigad.types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';

export const ResidentesPage: React.FC = () => {
  const [residentes, setResidentes] = useState<ResidenteItem[]>([]);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', numeroDepto: '', tipoResidente: 'PROPIETARIO' });

  const load = () => sigadApi.getResidentes(q).then(setResidentes).catch(() => null);
  useEffect(() => { load(); }, [q]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await sigadApi.createResidente(form);
    setOpen(false);
    setForm({ nombre: '', email: '', telefono: '', numeroDepto: '', tipoResidente: 'PROPIETARIO' });
    load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Directorio de residentes</h1>
          <p className="text-sm text-slate-500">Consulta y administra la información de quienes viven en el condominio.</p>
        </div>
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 bg-sigad-blue text-white text-sm font-medium px-4 py-2.5 rounded-xl">
          <Plus className="w-4 h-4" /> Añadir Residente
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar nombre o departamento..."
            className="text-sm w-full focus:outline-none"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Departamento</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Teléfono</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {residentes.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold">{r.departamento?.numero || 'N/A'}</td>
                  <td className="px-4 py-3">{r.nombre}</td>
                  <td className="px-4 py-3"><StatusBadge value={r.tipoResidente || 'PROPIETARIO'} /></td>
                  <td className="px-4 py-3 text-slate-600">{r.telefono || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} title="Añadir nuevo residente" subtitle="Agrega un residente al directorio de tu condominio." onClose={() => setOpen(false)}>
        <form onSubmit={handleCreate} className="space-y-3">
          <input placeholder="Nombre completo" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" required />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Departamento (Ej. 302)" value={form.numeroDepto} onChange={(e) => setForm({ ...form, numeroDepto: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" required />
            <select value={form.tipoResidente} onChange={(e) => setForm({ ...form, tipoResidente: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm">
              <option value="PROPIETARIO">Propietario</option>
              <option value="INQUILINO">Inquilino</option>
            </select>
          </div>
          <input placeholder="Teléfono (Ej. 55 4821 7390)" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
          <input type="email" placeholder="Correo electrónico" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" required />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-slate-600">Cancelar</button>
            <button type="submit" className="px-4 py-2 text-sm bg-sigad-blue text-white rounded-lg font-medium">Guardar Residente</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
