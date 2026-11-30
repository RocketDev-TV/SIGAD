// backend/src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.usuario.findUnique({
      where: { email: dto.email },
      include: { condominio: true, departamento: true },
    });

    if (!user || !user.activo) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      rol: user.rol,
      condominioId: user.condominioId,
      departamentoId: user.departamentoId,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      usuario: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
        tipoResidente: user.tipoResidente,
        condominio: {
          id: user.condominio.id,
          nombre: user.condominio.nombre,
          torre: user.condominio.torre,
          totalUnidades: user.condominio.totalUnidades,
        },
        departamento: user.departamento
          ? { id: user.departamento.id, numero: user.departamento.numero, torre: user.departamento.torre }
          : null,
      },
    };
  }
}