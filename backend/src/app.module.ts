import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ComunicadosModule } from './comunicados/comunicados.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { FinanzasModule } from './finanzas/finanzas.module';
import { IncidenciasModule } from './incidencias/incidencias.module';
import { PaqueteriaModule } from './paqueteria/paqueteria.module';
import { PrismaModule } from './prisma/prisma.module';
import { ResidentesModule } from './residentes/residentes.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    DashboardModule,
    ResidentesModule,
    PaqueteriaModule,
    IncidenciasModule,
    ComunicadosModule,
    FinanzasModule,
  ],
})
export class AppModule {}