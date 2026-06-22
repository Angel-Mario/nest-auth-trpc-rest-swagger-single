import { DynamicModule, Module, Global, Provider } from '@nestjs/common';
import { DbService } from './db.service.js';

import { PrismaClient } from '../database/orm/prisma/generated/client.js';
import { PrismaSqlAdapter } from './adapters/sql/prisma-sql.adapter.js';
import { PrismaPg } from '@prisma/adapter-pg';




export interface DbModuleOptions {
  postgresUrl?: string;
}

@Global()
@Module({})
export class DbModule {
  static forRoot(options: DbModuleOptions): DynamicModule {
    const providers: Provider[] = [DbService];

    const sqlAdapter = new PrismaPg({
      connectionString: options.postgresUrl,
    });
    const prismaSql = new PrismaClient({ adapter: sqlAdapter });
    providers.push({
      provide: 'PRISMA_SQL_CLIENT',
      useValue: prismaSql,
    });
    providers.push({
      provide: 'SQL_ADAPTER',
      useClass: PrismaSqlAdapter,
    });





    return {
      exports: [DbService],
      module: DbModule,
      providers,
    };
  }
}
