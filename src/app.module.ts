import { Module } from "@nestjs/common";
import { TRPCModule } from "nestjs-trpc";

import { AppController } from "./app.controller.js";
import { AppRouterClass as AppRouter } from "./app.router.js";
import { AppService } from "./app.service.js";
import { AuthModule } from "./auth/auth.module.js";
import { env } from "./config/env.js";
import { DbModule } from "./database/db.module.js";
import { AuthTRPCMiddleware } from "./libs/middlewares/auth.trpc.middleware.js";
import { AppContext } from "./libs/trpc/context.js";
import { AppErrorHandler } from "./libs/trpc/error.handler.js";

@Module({
  //app controller only for api rest layer
  controllers: [AppController],
  imports: [
    DbModule.forRoot({
      postgresUrl: env.POSTGRES_URL,
    }),
    AuthModule,
    TRPCModule.forRoot({
      context: AppContext,
      onError: AppErrorHandler,
    }),
    //auth module only for api rest layer
  ],
  providers: [
    AppService,
    AuthTRPCMiddleware,
    AppContext,
    AppErrorHandler,
    AppRouter,
  ],
})
export class AppModule {}
