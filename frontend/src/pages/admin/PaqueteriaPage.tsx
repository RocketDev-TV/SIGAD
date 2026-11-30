import React, { useEffect, useState } from 'react';
import { PackageCheck, Plus } from 'lucide-react';
import { sigadApi } from '../../services/api';
import { PaqueteItem } from '../../types/sigad.types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';

export const PaqueteriaPage: React.FC = () => {
  const [paquetes, setPaquetes] = useState<PaqueteItem[]>([]);
  const [form, setForm] = useState({ numeroDepto: '', empresa: 'AMAZON', observaciones: '' });
  const [entregaModal, setEntregaModal] = useState<PaqueteItem | null>(null);
  const [pin, setPin] = useState('');
  const [recibidoPor, setRecibidoPor] = useState('');

  const load = () => sigadApi.getPaquetes().then(setPaquetes).catch(() => null);
  useEffect(() => { load(); }, []);

  const handleRegistrar = async (e: React.FormEvent) => {
    e.preventDefault();
    await sigadApi.createPaquete(form);
    setForm({ numeroDepto: '', empresa: 'AMAZON', observaciones: '' });
    load();
  };

  const handleEntregar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!entregaModal) return;
    await sigadApi.entregarPaquete(entregaModal.id, pin, recibidoPor);
    setEntregaModal(null);
    setPin('');
    setRecibidoPor('');
    load();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl border border-slate-200 p-5 h-fit">
        <h2 className="text-lg font-bold text-slate-900">Registrar Paquete</h2>
        <p className="text-xs text-slate-500 mb-4">Completa los datos del destinatario y mensajería.</p>
        <form onSubmit={handleRegistrar} className="space-y-3">
          <input placeholder="Departamento (Ej. 302)" value={form.numeroDepto} onChange={(e) => setForm({ ...form, numeroDepto: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" required />
          <select value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm">
            {['AMAZON', 'MERCADOLIBRE', 'DHL', 'ESTAFETA', 'FEDEX', 'PAQUETEXPRESS'].map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <input placeholder="Observaciones (opcional)" value={form.observaciones} onChange={(e) => setForm({ ...form, observaciones: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-sigad-blue text-white text-sm font-medium py-2.5 rounded-xl">
            <Plus className="w-4 h-4" /> Registrar y Notificar
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Paquetes Recientes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Folio / Destinatario</th>
                <th className="px-4 py-3">Depto</th>
                <th className="px-4 py-3">Mensajería</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paquetes.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <p className="font-semibold">{p.destinatario?.nombre}</p>
                    <p className="text-xs text-slate-500">{p.folio}</p>
                  </td>
                  <td className="px-4 py-3 font-medium">{p.departamento?.numero}</td>
                  <td className="px-4 py-3">{p.empresa}</td>
                  <td className="px-4 py-3"><StatusBadge value={p.estado} /></td>
                  <td className="px-4 py-3">
                    {p.estado === 'PENDIENTE' && (
                      <button onClick={() => setEntregaModal(p)} className="inline-flex items-center gap-1 text-xs font-medium text-sigad-teal hover:underline">
                        <PackageCheck className="w-4 h-4" /> Entregar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!entregaModal} title={`Confirmar entrega ${entregaModal?.folio}`} subtitle="Valida el PIN de 6 dígitos del residente" onClose={() => setEntregaModal(null)}>
        <form onSubmit={handleEntregar} className="space-y-3">
          <input placeholder="PIN de recogida (6 dígitos)" value={pin} onChange={(e) => setPin(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" required />
          <input placeholder="Nombre de quien recibe" value={recibidoPor} onChange={(e) => setRecibidoPor(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" required />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setEntregaModal(null)} className="px-4 py-2 text-sm text-slate-600">Cancelar</button>
            <button type="submit" className="px-4 py-2 text-sm bg-sigad-teal text-white rounded-lg font-medium">Confirmar Entrega</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
