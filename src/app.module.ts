import { Module } from "@nestjs/common";
import { env } from "./config/env.js";
import { DbModule } from "./database/db.module.js";
import { AuthModule } from "./auth/auth.module.js";

import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";

@Module({
  controllers: [AppController],
  imports: [
    DbModule.forRoot({
      postgresUrl: env.POSTGRES_URL,
      
      
      
    }),
    AuthModule,
  ],
  providers: [AppService],
})
export class AppModule {}