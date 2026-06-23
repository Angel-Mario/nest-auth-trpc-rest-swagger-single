import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { apiReference } from "@scalar/nestjs-api-reference";

import { AppModule } from "./app.module.js";
import { auth } from "./auth/auth.js";
import { env } from "./config/env.js";
import { createDocs } from "./docs/create-docs.js";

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
        integrations: {
          betterAuth: {
            auth,
            pathPrefix: "/api/auth",
          },
          trpc: {
            pathPrefix: "/trpc",
            routerFilePath: "./src/libs/trpc/@generated/server.ts",
          },
          zod: {
            withFastify: false,
          },
        },
        title: "NestAuthTrpcRestSwaggerSingle API",
        version: "1.0.0",
      }),
      pageTitle: "NestAuthTrpcRestSwaggerSingle API Docs",
      theme: "default",
    })
  );
  const logger = new Logger("Main");
  logger.log(
    `Swagger documentation available at http://localhost:${env.PORT ?? 3000}${docsPath}`
  );
  await app.listen(env.PORT ?? 3000);
  logger.log(`Started backend server on http://localhost:${env.PORT}/api`);
}
await bootstrap();
