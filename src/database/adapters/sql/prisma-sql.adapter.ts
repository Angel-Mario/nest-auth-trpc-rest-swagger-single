// oxlint-disable typescript/no-explicit-any require-await
import { Injectable, Inject } from '@nestjs/common';
import { ISqlAdapter } from '../interfaces/db-adapter.interface.js';
import type { PrismaClient } from '../../orm/prisma/generated/client.js';



@Injectable()
export class PrismaSqlAdapter implements ISqlAdapter<PrismaClient> {
  constructor(
    @Inject('PRISMA_SQL_CLIENT') private readonly prisma: PrismaClient
  ) {}

  async query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
    return this.prisma.$queryRawUnsafe(sql, ...params);
  }

  async execute(sql: string, params: any[] = []): Promise<any> {
    return this.prisma.$executeRawUnsafe(sql, ...params);
  }

  getClient(): PrismaClient {
    return this.prisma;
  }
}
