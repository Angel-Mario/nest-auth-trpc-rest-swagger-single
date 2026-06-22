# nest-auth-trpc-rest-swagger-single

nest-auth-trpc-rest-swagger-single NestJS application

## Setup

```bash
# Install dependencies
pnpm install
```

## Running the App

```bash
# development mode (live reload)
pnpm dev

# build and production mode
pnpm build
pnpm start
```

## Testing

```bash
# unit tests
pnpm test

# e2e tests
pnpm test:e2e

# test coverage
pnpm test:cov
```

## Auth Setup

This project uses **Better Auth**. Generate the database schema by running:

```bash
pnpm dlx auth@latest generate --config src/auth/auth.ts --output src/database/orm/prisma/schema.prisma -y
```

See https://better-auth.com/docs/adapters/prisma for more details.

### Usage

Access the authenticated user's session in any controller with full type safety (including better-auth plugins):

```typescript
import { Controller, Get } from "@nestjs/common";
import { Session } from "@thallesp/nestjs-better-auth";
import type { UserSession } from "./auth/auth.js";

@Controller()
export class AppController {
  @Get()
  getSession(@Session() session: UserSession): UserSession {
    return session;
  }
}
```
