import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { AllowAnonymous } from "@thallesp/nestjs-better-auth";
import { AppService } from "./app.service.js";

@ApiTags("App")
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @AllowAnonymous()
  @ApiOperation({ summary: "Get application status" })
  @ApiResponse({ status: 200, description: "Returns a hello world message" })
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}