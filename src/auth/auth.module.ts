import { Module } from "@nestjs/common";
import { AuthModule as BetterAuthModule } from "@thallesp/nestjs-better-auth";

import { DbService } from "../database/db.service.js";
import { createAuth } from "./auth.js";

@Module({
  exports: [BetterAuthModule],
  imports: [
    BetterAuthModule.forRootAsync({
      inject: [DbService],
      useFactory: (db: DbService) => ({
        auth: createAuth(db.prisma),
      }),
    }),
  ],
})
export class AuthModule {}
