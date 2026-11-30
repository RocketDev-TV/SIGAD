import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('laura@sigad.mx');
  const [password, setPassword] = useState('sigad2026');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      const saved = JSON.parse(localStorage.getItem('sigad_user') || '{}');
      navigate(saved.rol === 'RESIDENTE' ? '/residente' : '/admin');
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-lg border border-slate-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-sigad-blue text-teal-300">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">SIGAD</h1>
            <p className="text-xs text-slate-500">Orden y tranquilidad para tu hogar</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Correo electrónico</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sigad-teal"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sigad-teal"
              required
            />
          </div>
          {error && <p className="text-xs text-rose-600 bg-rose-50 p-2.5 rounded-lg">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sigad-blue hover:bg-sigad-navy text-white font-semibold py-2.5 rounded-xl text-sm transition"
          >
            {loading ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1">
          <p className="font-semibold text-slate-700">Accesos demo (Seed Los Olivos):</p>
          <button type="button" onClick={() => { setEmail('laura@sigad.mx'); setPassword('sigad2026'); }} className="block text-sigad-teal hover:underline">
            Admin: laura@sigad.mx / sigad2026
          </button>
          <button type="button" onClick={() => { setEmail('carlos.lopez@correo.com'); setPassword('sigad2026'); }} className="block text-sigad-teal hover:underline">
            Residente: carlos.lopez@correo.com / sigad2026
          </button>
        </div>
      </div>
    </div>
  );
};
