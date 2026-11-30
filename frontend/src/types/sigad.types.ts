export type RolUsuario = 'SUPERADMIN' | 'ADMIN' | 'VIGILANTE' | 'RESIDENTE';
export type TipoResidente = 'PROPIETARIO' | 'INQUILINO';
export type EmpresaMensajeria = 'AMAZON' | 'MERCADOLIBRE' | 'DHL' | 'ESTAFETA' | 'FEDEX' | 'PAQUETEXPRESS' | 'OTRA';
export type EstadoPaquete = 'PENDIENTE' | 'ENTREGADO';
export type PrioridadIncidencia = 'BAJA' | 'MEDIA' | 'ALTA';
export type EstadoIncidencia = 'NUEVO' | 'EN_PROCESO' | 'RESUELTO';
export type CategoriaComunicado = 'MANTENIMIENTO' | 'COMUNIDAD' | 'FINANZAS' | 'CONVIVENCIA';
export type EstadoCuota = 'PENDIENTE' | 'EN_VALIDACION' | 'PAGADO';
export type MetodoPago = 'TRANSFERENCIA' | 'EFECTIVO' | 'TARJETA';

export interface AuthUser {
  id: string;
  nombre: string;
  email: string;
  rol: RolUsuario;
  tipoResidente?: TipoResidente | null;
  condominio: {
    id: string;
    nombre: string;
    torre: string;
    totalUnidades: number;
  };
  departamento?: {
    id: string;
    numero: string;
    torre: string;
  } | null;
}

export interface ResidenteItem {
  id: string;
  nombre: string;
  email: string;
  telefono: string | null;
  tipoResidente: TipoResidente;
  parentesco: string | null;
  departamento: {
    id: string;
    numero: string;
    torre: string;
  };
}

export interface PaqueteItem {
  id: string;
  folio: string;
  empresa: EmpresaMensajeria;
  codigoPin: string;
  observaciones?: string | null;
  estado: EstadoPaquete;
  recibidoPor?: string | null;
  fechaRecepcion: string;
  fechaEntrega?: string | null;
  departamento: { numero: string; torre: string };
  destinatario: { id: string; nombre: string };
}

export interface IncidenciaItem {
  id: string;
  folio: string;
  titulo: string;
  categoria: string;
  ubicacion: string;
  descripcion: string;
  prioridad: PrioridadIncidencia;
  estado: EstadoIncidencia;
  responsable?: string | null;
  evidenciaUrl?: string | null;
  createdAt: string;
  departamento?: { numero: string } | null;
  reportante: { nombre: string };
}

export interface ComunicadoItem {
  id: string;
  titulo: string;
  mensaje: string;
  categoria: CategoriaComunicado;
  destinatarios: 'TODOS' | 'PROPIETARIOS';
  fijado: boolean;
  createdAt: string;
  autor: { nombre: string };
  totalLecturas: number;
  leidoPorMi?: boolean;
}

export interface PagoCuotaItem {
  id: string;
  periodo: string;
  periodoEtiqueta: string;
  monto: number;
  estado: EstadoCuota;
  metodoPago?: MetodoPago | null;
  comprobanteUrl?: string | null;
  fechaVencimiento: string;
  fechaPago?: string | null;
  departamento: {
    id: string;
    numero: string;
    usuarios: { nombre: string }[];
  };
}
