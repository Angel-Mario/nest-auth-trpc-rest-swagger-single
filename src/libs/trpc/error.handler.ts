import { Injectable, Logger } from "@nestjs/common";
import { OnErrorOptions, TRPCErrorHandler } from "nestjs-trpc";

@Injectable()
export class AppErrorHandler implements TRPCErrorHandler {
  private logger = new Logger("TRPC Router");
  onError(opts: OnErrorOptions): void {
    this.logger.error(`[${opts.type}] ${opts.path}: ${opts.error.message}`);
  }
}
