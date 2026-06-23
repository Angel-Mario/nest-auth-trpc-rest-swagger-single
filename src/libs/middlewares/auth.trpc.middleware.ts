import { Injectable } from "@nestjs/common";
import { TRPCError } from "@trpc/server";
import {
  MiddlewareOptions,
  MiddlewareResponse,
  TRPCMiddleware,
} from "nestjs-trpc";
import type { ContextOptions } from "nestjs-trpc";

import { auth } from "../../auth/auth.js";

@Injectable()
export class AuthTRPCMiddleware implements TRPCMiddleware {
  async use(
    opts: MiddlewareOptions<ContextOptions>
  ): Promise<MiddlewareResponse> {
    const { ctx, next } = opts;

    const session = await auth.api.getSession({
      headers: ctx.req.headers,
    });

    if (session === null) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "No session found.",
      });
    }

    // `ctx` is now typed as AuthReturnContext — only valid shapes are accepted
    return next({
      ctx: {
        ...ctx,
        session,
      },
    });
  }
}
