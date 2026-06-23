import { ContextOptions } from "nestjs-trpc";

import { auth } from "../../auth/auth.js";

export type InnerContext = {
  session: Awaited<ReturnType<typeof auth.api.getSession>>;
} & ContextOptions;
