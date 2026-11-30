import {
  PrismaClient,
  RolUsuario,
  TipoResidente,
  EmpresaMensajeria,
  EstadoPaquete,
  PrioridadIncidencia,
  EstadoIncidencia,
  CategoriaComunicado,
  DestinatarioComunicado,
  EstadoCuota,
  MetodoPago,
} from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('sigad2026', 10);

  // 1. Condominio base de los wireframes
  const condominio = await prisma.condominio.upsert({
    where: { id: 'condo-los-olivos-01' },
    update: {},
    create: {
      id: 'condo-los-olivos-01',
      nombre: 'Los Olivos',
      torre: 'Torre A',
      direccion: 'Av. Insurgentes Sur 1420, CDMX',
      totalUnidades: 48,
      cuotaBase: 2450.0,
      clabePago: '012 180 00123456789 0',
      telefonoCaseta: '55 5500 2040',
    },
  });

  // 2. Departamentos
  const deptosData = [
    { id: 'depto-103', numero: '103', piso: 1, cajon: 'E-103', vehiculo: null, placa: null },
    { id: 'depto-201', numero: '201', piso: 2, cajon: 'E-201', vehiculo: null, placa: null },
    { id: 'depto-204', numero: '204', piso: 2, cajon: 'E-204', vehiculo: 'Nissan Sentra 2022', placa: 'ABC-204-D' },
    { id: 'depto-302', numero: '302', piso: 3, cajon: 'E-302', vehiculo: 'Mazda 3 2023', placa: 'XYZ-302-A' },
    { id: 'depto-305', numero: '305', piso: 3, cajon: 'E-305', vehiculo: null, placa: null },
    { id: 'depto-401', numero: '401', piso: 4, cajon: 'E-401', vehiculo: null, placa: null },
    { id: 'depto-501', numero: '501', piso: 5, cajon: 'E-501', vehiculo: null, placa: null },
    { id: 'depto-602', numero: '602', piso: 6, cajon: 'E-602', vehiculo: null, placa: null },
  ];

  for (const d of deptosData) {
    await prisma.departamento.upsert({
      where: { id: d.id },
      update: {},
      create: {
        id: d.id,
        condominioId: condominio.id,
        numero: d.numero,
        torre: 'Torre A',
        piso: d.piso,
        cajonEstac: d.cajon,
        vehiculoInfo: d.vehiculo,
        vehiculoPlaca: d.placa,
      },
    });
  }

  // 3. Administradora y Vigilante
  const adminLaura = await prisma.usuario.upsert({
    where: { email: 'laura@sigad.mx' },
    update: {},
    create: {
      id: 'user-admin-laura',
      condominioId: condominio.id,
      nombre: 'Laura Martínez',
      email: 'laura@sigad.mx',
      passwordHash,
      telefono: '55 5500 1000',
      rol: RolUsuario.ADMIN,
    },
  });

  await prisma.usuario.upsert({
    where: { email: 'caseta@sigad.mx' },
    update: {},
    create: {
      id: 'user-vigilante-01',
      condominioId: condominio.id,
      nombre: 'Recepción Torre A',
      email: 'caseta@sigad.mx',
      passwordHash,
      telefono: '55 5500 2040',
      rol: RolUsuario.VIGILANTE,
    },
  });

  // 4. Residentes (Directorio wireframe)
  const carlos = await prisma.usuario.upsert({
    where: { email: 'carlos.lopez@correo.com' },
    update: {},
    create: {
      id: 'user-res-carlos',
      condominioId: condominio.id,
      departamentoId: 'depto-204',
      nombre: 'Carlos López',
      email: 'carlos.lopez@correo.com',
      passwordHash,
      telefono: '55 3194 8265',
      rol: RolUsuario.RESIDENTE,
      tipoResidente: TipoResidente.INQUILINO,
      parentesco: 'Titular',
      contactoEmergencia: 'Elena López',
      telefonoEmergencia: '55 3194 8270',
    },
  });

  await prisma.usuario.upsert({
    where: { email: 'mariana.lopez@correo.com' },
    update: {},
    create: {
      condominioId: condominio.id,
      departamentoId: 'depto-204',
      nombre: 'Mariana López',
      email: 'mariana.lopez@correo.com',
      passwordHash,
      telefono: '55 3194 8266',
      rol: RolUsuario.RESIDENTE,
      tipoResidente: TipoResidente.INQUILINO,
      parentesco: 'Cónyuge',
    },
  });

  const ana = await prisma.usuario.upsert({
    where: { email: 'ana.garcia@correo.com' },
    update: {},
    create: {
      id: 'user-res-ana',
      condominioId: condominio.id,
      departamentoId: 'depto-302',
      nombre: 'Ana García',
      email: 'ana.garcia@correo.com',
      passwordHash,
      telefono: '55 4821 7390',
      rol: RolUsuario.RESIDENTE,
      tipoResidente: TipoResidente.PROPIETARIO,
      parentesco: 'Titular',
    },
  });

  const otrosResidentes = [
    { nombre: 'María Rodríguez', email: 'maria.rodriguez@correo.com', depto: 'depto-501', tel: '55 6278 4139', tipo: TipoResidente.PROPIETARIO },
    { nombre: 'José Hernández', email: 'jose.hernandez@correo.com', depto: 'depto-103', tel: '55 2136 9084', tipo: TipoResidente.PROPIETARIO },
    { nombre: 'Lucía Fernández', email: 'lucia.fernandez@correo.com', depto: 'depto-401', tel: '55 7462 1850', tipo: TipoResidente.INQUILINO },
    { nombre: 'Miguel Torres', email: 'miguel.torres@correo.com', depto: 'depto-602', tel: '55 8931 5627', tipo: TipoResidente.PROPIETARIO },
    { nombre: 'Sofía Ramírez', email: 'sofia.ramirez@correo.com', depto: 'depto-201', tel: '55 1649 3072', tipo: TipoResidente.INQUILINO },
    { nombre: 'Diego Sánchez', email: 'diego.sanchez@correo.com', depto: 'depto-305', tel: '55 5328 6419', tipo: TipoResidente.PROPIETARIO },
  ];

  for (const r of otrosResidentes) {
    await prisma.usuario.upsert({
      where: { email: r.email },
      update: {},
      create: {
        condominioId: condominio.id,
        departamentoId: r.depto,
        nombre: r.nombre,
        email: r.email,
        passwordHash,
        telefono: r.tel,
        rol: RolUsuario.RESIDENTE,
        tipoResidente: r.tipo,
        parentesco: 'Titular',
      },
    });
  }

  // 5. Paquetería (PK-1048, PK-1047 con PIN 482619, PK-1044 entregado)
  await prisma.paquete.upsert({
    where: { condominioId_folio: { condominioId: condominio.id, folio: 'PK-1048' } },
    update: {},
    create: {
      folio: 'PK-1048',
      condominioId: condominio.id,
      departamentoId: 'depto-302',
      destinatarioId: ana.id,
      registradoPor: adminLaura.id,
      empresa: EmpresaMensajeria.ESTAFETA,
      codigoPin: '739104',
      observaciones: 'Caja mediana, recibida en buen estado.',
      estado: EstadoPaquete.PENDIENTE,
    },
  });

  await prisma.paquete.upsert({
    where: { condominioId_folio: { condominioId: condominio.id, folio: 'PK-1047' } },
    update: {},
    create: {
      folio: 'PK-1047',
      condominioId: condominio.id,
      departamentoId: 'depto-204',
      destinatarioId: carlos.id,
      registradoPor: adminLaura.id,
      empresa: EmpresaMensajeria.DHL,
      codigoPin: '482619',
      observaciones: 'Sobre acolchado urgente.',
      estado: EstadoPaquete.PENDIENTE,
    },
  });

  // 6. Incidencias (INC-104 Fuga de agua, Puerta atascada, Luminaria resuelta)
  await prisma.incidencia.upsert({
    where: { condominioId_folio: { condominioId: condominio.id, folio: 'INC-104' } },
    update: {},
    create: {
      folio: 'INC-104',
      condominioId: condominio.id,
      departamentoId: 'depto-204',
      reportanteId: carlos.id,
      titulo: 'Fuga de agua',
      categoria: 'Plomería',
      ubicacion: 'Departamento 204',
      descripcion: 'Goteo constante bajo el lavabo del baño principal.',
      prioridad: PrioridadIncidencia.ALTA,
      estado: EstadoIncidencia.EN_PROCESO,
      responsable: 'Roberto Díaz',
    },
  });

  await prisma.incidencia.upsert({
    where: { condominioId_folio: { condominioId: condominio.id, folio: 'INC-105' } },
    update: {},
    create: {
      folio: 'INC-105',
      condominioId: condominio.id,
      reportanteId: adminLaura.id,
      titulo: 'Puerta de acceso atascada',
      categoria: 'Seguridad',
      ubicacion: 'Acceso principal',
      descripcion: 'La cerradura no permite cerrar la puerta correctamente.',
      prioridad: PrioridadIncidencia.ALTA,
      estado: EstadoIncidencia.NUEVO,
    },
  });

  // 7. Comunicados
  await prisma.comunicado.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'com-01',
        condominioId: condominio.id,
        autorId: adminLaura.id,
        titulo: 'Corte programado de agua',
        mensaje: 'El miércoles 14 de octubre, de 09:00 a 13:00, se realizará la limpieza de la cisterna. Les recomendamos almacenar agua con anticipación.',
        categoria: CategoriaComunicado.MANTENIMIENTO,
        destinatarios: DestinatarioComunicado.TODOS,
        fijado: true,
      },
      {
        id: 'com-02',
        condominioId: condominio.id,
        autorId: adminLaura.id,
        titulo: 'Asamblea de residentes de octubre',
        mensaje: 'Les invitamos a la asamblea del sábado 17 de octubre a las 18:00 en el salón de usos múltiples. Revisaremos el presupuesto y las mejoras del condominio.',
        categoria: CategoriaComunicado.COMUNIDAD,
        destinatarios: DestinatarioComunicado.TODOS,
        fijado: false,
      },
    ],
  });

  // 8. Cuotas de mantenimiento
  await prisma.pagoCuota.upsert({
    where: {
      condominioId_departamentoId_periodo: {
        condominioId: condominio.id,
        departamentoId: 'depto-302',
        periodo: '2026-10',
      },
    },
    update: {},
    create: {
      condominioId: condominio.id,
      departamentoId: 'depto-302',
      periodo: '2026-10',
      periodoEtiqueta: 'Octubre de 2026',
      monto: 2450.0,
      estado: EstadoCuota.PAGADO,
      metodoPago: MetodoPago.TRANSFERENCIA,
      fechaVencimiento: new Date('2026-10-10T23:59:59Z'),
      fechaPago: new Date('2026-10-05T14:30:00Z'),
    },
  });

  await prisma.pagoCuota.upsert({
    where: {
      condominioId_departamentoId_periodo: {
        condominioId: condominio.id,
        departamentoId: 'depto-204',
        periodo: '2026-10',
      },
    },
    update: {},
    create: {
      condominioId: condominio.id,
      departamentoId: 'depto-204',
      periodo: '2026-10',
      periodoEtiqueta: 'Octubre de 2026',
      monto: 2450.0,
      estado: EstadoCuota.PENDIENTE,
      fechaVencimiento: new Date('2026-10-10T23:59:59Z'),
    },
  });

  // 9. Próximos eventos
  await prisma.evento.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'evt-01',
        condominioId: condominio.id,
        titulo: 'Corte programado de agua',
        descripcion: 'Limpieza de cisterna y revisión de la red de suministro.',
        ubicacion: 'Cisterna Torre A',
        fechaInicio: new Date('2026-10-14T09:00:00-06:00'),
        fechaFin: new Date('2026-10-14T13:00:00-06:00'),
      },
      {
        id: 'evt-02',
        condominioId: condominio.id,
        titulo: 'Asamblea de residentes',
        descripcion: 'Revisión de presupuesto y mejoras del condominio.',
        ubicacion: 'Salón de usos múltiples Planta baja',
        fechaInicio: new Date('2026-10-17T18:00:00-06:00'),
        fechaFin: new Date('2026-10-17T20:00:00-06:00'),
      },
    ],
  });

  console.log('Seed de SIGAD (Torre A - Los Olivos) completado con éxito.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });