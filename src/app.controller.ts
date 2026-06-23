//this whole file its for the api rest layer
import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { AllowAnonymous } from "@thallesp/nestjs-better-auth";

import { AppService } from "./app.service.js";

@ApiTags("App")
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @AllowAnonymous()
  @ApiOperation({ summary: "/api" })
  @ApiResponse({ description: "Returns a hello world message", status: 200 })
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
