# SIGAD — Sistema Integral de Gestión y Administración de Condominios

> *"Orden y tranquilidad para tu hogar."*

Plataforma **SaaS multi-tenant** diseñada para digitalizar la operación diaria de condominios y conjuntos habitacionales (control de paquetería con PIN/QR, gestión de incidencias de mantenimiento, muro de avisos con confirmación de lectura, directorio de residentes y control de cuotas de mantenimiento).

---

## Arquitectura y Stack Tecnológico

El sistema está estructurado como un **Monolito Modular** con aislamiento estricto por condominio (`condominioId`):

- **Base de Datos:** PostgreSQL 16 + Prisma ORM (`backend/prisma/schema.prisma`)
- **Backend API:** Node.js + NestJS + TypeScript + Passport JWT + RBAC (`ADMIN`, `VIGILANTE`, `RESIDENTE`, `SUPERADMIN`)
- **Frontend Web & Mobile-First:** React 18 + TypeScript + Vite + Tailwind CSS + Lucide Icons
- **Infraestructura Local:** Docker Compose (PostgreSQL)

### Estructura del proyecto

    sigad/
    ├── docker-compose.yml       # Contenedor PostgreSQL 16
    ├── .env.example             # Plantilla de variables de entorno
    ├── backend/                 # API REST NestJS + Prisma ORM
    │   ├── prisma/
    │   │   ├── schema.prisma    # Modelo relacional multi-tenant (9 entidades)
    │   │   └── seed.ts          # Datos demo (Torre A - Los Olivos)
    │   └── src/
    │       ├── auth/            # Autenticación JWT y validación de sesión
    │       ├── common/          # Guards (JwtAuthGuard, RolesGuard) y decoradores
    │       ├── prisma/          # Servicio global de conexión a BD
    │       ├── dashboard/       # KPIs, actividad reciente y próximos eventos
    │       ├── residentes/      # Directorio y alta de residentes/departamentos
    │       ├── paqueteria/      # Recepción, generación de PIN y entrega en caseta
    │       ├── incidencias/     # Reportes de mantenimiento y flujo de estados
    │       ├── comunicados/     # Avisos oficiales y tracking de lecturas
    │       └── finanzas/        # Control de cuotas mensuales y comprobantes
    └── frontend/                # Interfaz unificada (Panel Admin + Portal Residente)
        └── src/
            ├── context/         # Estado global de autenticación (AuthContext)
            ├── services/        # Cliente HTTP tipado (sigadApi)
            ├── types/           # Contratos TypeScript alineados con Prisma
            ├── components/      # Layouts responsivos y componentes UI reutilizables
            └── pages/           # Vistas de Login, Administración y Residente

---

## Instalación y Arranque Local

### 1. Requisitos previos
- Node.js >= 20
- Docker y Docker Compose (para levantar PostgreSQL)

### 2. Configurar variables de entorno y base de datos

    cp .env.example .env
    cp .env.example backend/.env
    docker compose up -d

### 3. Inicializar Backend y poblar datos de prueba

    cd backend
    npm install
    npx prisma generate
    npx prisma migrate dev --name init
    npx prisma db seed
    npm run start:dev

El servidor API quedará disponible en `http://localhost:3000/api`.

### 4. Inicializar Frontend

    cd frontend
    npm install
    npm run dev

La aplicación web quedará disponible en `http://localhost:5173`.

---

## Credenciales de Prueba (Seed: Torre A - Los Olivos)

| Rol | Usuario | Correo | Contraseña |
| :--- | :--- | :--- | :--- |
| **Administradora** | Laura Martínez | `laura@sigad.mx` | `sigad2026` |
| **Vigilante / Caseta** | Recepción Torre A | `caseta@sigad.mx` | `sigad2026` |
| **Residente (Depto 204)** | Carlos López | `carlos.lopez@correo.com` | `sigad2026` |
| **Residente (Depto 302)** | Ana García | `ana.garcia@correo.com` | `sigad2026` |

---

## Flujo de Trabajo en Git

- `main`: Versión estable lista para demostración.
- `dev`: Rama de integración continua del equipo.
- `feat/<modulo>`: Ramas individuales por funcionalidad (`feat/backend-modules`, `feat/frontend-ui`).
