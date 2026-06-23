import { Injectable } from "@nestjs/common";
import { AuthService } from "@thallesp/nestjs-better-auth";
import { TRPCError } from "@trpc/server";
import {
  MiddlewareOptions,
  MiddlewareResponse,
  TRPCMiddleware,
} from "nestjs-trpc";
import type { ContextOptions } from "nestjs-trpc";

import { createAuth } from "../../auth/auth.js";

type AppAuth = ReturnType<typeof createAuth>;

@Injectable()
export class AuthTRPCMiddleware implements TRPCMiddleware {
  constructor(private readonly authService: AuthService<AppAuth>) {}

  async use(
    opts: MiddlewareOptions<ContextOptions>
  ): Promise<MiddlewareResponse> {
    const { ctx, next } = opts;

    const session = await this.authService.api.getSession({
      headers: ctx.req.headers,
    });

    if (session === null) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "No session found.",
      });
    }

    return next({
      ctx: {
        ...ctx,
        session,
      },
    });
  }
}
