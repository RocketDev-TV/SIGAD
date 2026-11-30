import React, { useEffect, useState } from 'react';
import { Package, Wrench, DollarSign, Users } from 'lucide-react';
import { KpiCard } from '../../components/ui/KpiCard';
import { useAuth } from '../../context/AuthContext';
import { sigadApi } from '../../services/api';

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    sigadApi.getDashboard().then(setStats).catch(() => null);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Buen día, {user?.nombre.split(' ')[0]}</h1>
        <p className="text-sm text-slate-500">Esto es lo que sucede hoy en tu condominio.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Paquetes Pendientes" value={stats?.paquetesPendientes ?? 12} subtitle="Por entregar en recepción" icon={<Package className="w-5 h-5" />} />
        <KpiCard title="Incidencias Abiertas" value={stats?.incidenciasAbiertas ?? 6} subtitle="En seguimiento operativo" icon={<Wrench className="w-5 h-5" />} />
        <KpiCard title="Cuotas Vencidas" value={stats?.cuotasVencidas ?? 8} subtitle="$19,600.00 pendientes" icon={<DollarSign className="w-5 h-5" />} />
        <KpiCard title="Residentes Registrados" value={stats?.totalResidentes ?? 72} subtitle={`${user?.condominio.totalUnidades ?? 48} departamentos`} icon={<Users className="w-5 h-5" />} />
      </div>
    </div>
  );
};
