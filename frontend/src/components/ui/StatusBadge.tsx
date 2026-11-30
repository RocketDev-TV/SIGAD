import React from 'react';

const STYLES: Record<string, string> = {
  PENDIENTE: 'bg-amber-100 text-amber-800 border-amber-200',
  EN_VALIDACION: 'bg-blue-100 text-blue-800 border-blue-200',
  ENTREGADO: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  PAGADO: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  NUEVO: 'bg-sky-100 text-sky-800 border-sky-200',
  EN_PROCESO: 'bg-amber-100 text-amber-800 border-amber-200',
  RESUELTO: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  ALTA: 'bg-rose-100 text-rose-800 border-rose-200',
  MEDIA: 'bg-amber-100 text-amber-800 border-amber-200',
  BAJA: 'bg-slate-100 text-slate-700 border-slate-200',
  PROPIETARIO: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  INQUILINO: 'bg-teal-100 text-teal-800 border-teal-200',
};

export const StatusBadge: React.FC<{ value: string }> = ({ value }) => {
  const cls = STYLES[value] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}`}>
      {value.replace('_', ' ')}
    </span>
  );
};
