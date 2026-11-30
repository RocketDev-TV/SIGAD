import React, { useEffect, useState } from 'react';
import { sigadApi } from '../../services/api';
import { PagoCuotaItem } from '../../types/sigad.types';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { KpiCard } from '../../components/ui/KpiCard';

export const FinanzasPage: React.FC = () => {
  const [cuotas, setCuotas] = useState<PagoCuotaItem[]>([]);

  const load = () => sigadApi.getCuotas('2026-10').then((res) => setCuotas(Array.isArray(res) ? res : res.items || [])).catch(() => null);
  useEffect(() => { load(); }, []);

  const handlePagar = async (id: string) => {
    await sigadApi.registrarPago(id, { metodoPago: 'TRANSFERENCIA' });
    load();
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Control de Cuotas</h1>
        <p className="text-sm text-slate-500">Consulta y administra las cuotas de mantenimiento.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard title="Total del mes" value="$117,600.00" subtitle="48 departamentos" />
        <KpiCard title="Monto recaudado" value="$98,000.00" subtitle="83.3% del total" />
        <KpiCard title="Monto pendiente" value="$19,600.00" subtitle="8 cuotas pendientes" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Departamento</th>
              <th className="px-4 py-3">Monto Mensual</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cuotas.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-semibold">{c.departamento?.numero}</td>
                <td className="px-4 py-3">${Number(c.monto).toFixed(2)}</td>
                <td className="px-4 py-3"><StatusBadge value={c.estado} /></td>
                <td className="px-4 py-3">
                  {c.estado !== 'PAGADO' && (
                    <button onClick={() => handlePagar(c.id)} className="text-xs font-medium text-sigad-teal hover:underline">
                      Registrar pago
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
