const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'\;

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('sigad_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `Error HTTP ${response.status}`);
  }

  return response.json();
}

export const sigadApi = {
  login: (email: string, password: string) =>
    request<{ accessToken: string; usuario: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  getDashboard: () => request<any>('/dashboard'),
  getResidentes: (q = '') => request<any[]>(`/residentes?q=${encodeURIComponent(q)}`),
  createResidente: (data: any) =>
    request<any>('/residentes', { method: 'POST', body: JSON.stringify(data) }),
  getPaquetes: () => request<any[]>('/paqueteria'),
  createPaquete: (data: any) =>
    request<any>('/paqueteria', { method: 'POST', body: JSON.stringify(data) }),
  entregarPaquete: (id: string, codigoPin: string, recibidoPor: string) =>
    request<any>(`/paqueteria/${id}/entregar`, {
      method: 'PATCH',
      body: JSON.stringify({ codigoPin, recibidoPor }),
    }),
  getIncidencias: () => request<any[]>('/incidencias'),
  createIncidencia: (data: any) =>
    request<any>('/incidencias', { method: 'POST', body: JSON.stringify(data) }),
  updateIncidencia: (id: string, data: any) =>
    request<any>(`/incidencias/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  getComunicados: () => request<any[]>('/comunicados'),
  createComunicado: (data: any) =>
    request<any>('/comunicados', { method: 'POST', body: JSON.stringify(data) }),
  marcarComunicadoLeido: (id: string) =>
    request<any>(`/comunicados/${id}/leer`, { method: 'POST' }),
  getCuotas: (periodo = '2026-10') => request<any>(`/finanzas?periodo=${periodo}`),
  registrarPago: (id: string, data: any) =>
    request<any>(`/finanzas/${id}/pagar`, { method: 'PATCH', body: JSON.stringify(data) }),
};
