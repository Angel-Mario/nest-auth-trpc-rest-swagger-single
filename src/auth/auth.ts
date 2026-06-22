import { PrismaPg } from "@prisma/adapter-pg";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { openAPI } from "better-auth/plugins";

import { PrismaClient } from "../database/orm/prisma/generated/client.js";

export function createAuth(prisma: PrismaClient) {
  return betterAuth({
    database: prismaAdapter(prisma, { provider: "postgresql" }),
    emailAndPassword: { enabled: true },
    experimental: { joins: true },
    plugins: [openAPI()],
  });
}

// Lazily created — only initializes when CLI accesses auth.options
// This is for auth schema generation only, ignore this code
// no connectionString needed because auth@latest generate doesnt access the DB
function createCliAuth() {
  const adapter = new PrismaPg({ connectionString: "" });
  const prisma = new PrismaClient({ adapter });
  return createAuth(prisma);
}

let instance: ReturnType<typeof createAuth>;

export const auth = new Proxy({} as ReturnType<typeof createAuth>, {
  get(_, prop) {
    if (!instance) {
      instance = createCliAuth();
    }
    return Reflect.get(instance, prop, instance);
  },
});
export type UserSession = typeof instance.$Infer.Session;
