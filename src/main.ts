import { NestFactory } from "@nestjs/core";
import { Logger } from "@nestjs/common";

import { AppModule } from "./app.module.js";
import { env } from "./config/env.js";
import { createDocs } from "./docs/create-docs.js";
import { apiReference } from "@scalar/nestjs-api-reference";
import { auth } from "./auth/auth.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: false });
  app.enableCors({
    origin: env.CORS_ORIGIN,
  });
  app.setGlobalPrefix("api");
  const docsPath = "/docs";
  app.use(
    docsPath,
    apiReference({
      content: await createDocs(app, {
        description: "nest-auth-trpc-rest-swagger-single NestJS application",
        title: "NestAuthTrpcRestSwaggerSingle API",
        integrations: {
          betterAuth: {
            auth,
            pathPrefix: "/api/auth",
          },
          trpc: {
            routerFilePath: "./src/trpc/router.ts",
            pathPrefix: "/trpc",
          },
          zod: {
            withFastify: false,
          },
        },        
        version: "1.0.0",
      }),
      pageTitle: "NestAuthTrpcRestSwaggerSingle API Docs",
      theme: "default",
    }),
  );
  Logger.log(`Swagger documentation available at http://localhost:${env.PORT ?? 3000}${docsPath}`);
  await app.listen(env.PORT ?? 3000);
}
await bootstrap();