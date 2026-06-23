// oxlint-disable vitest/require-mock-type-parameters
//this whole file its for the api rest layer
import type { TestingModule } from "@nestjs/testing";
import { Test } from "@nestjs/testing";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import type { ISqlAdapter } from "./database/adapters/interfaces/db-adapter.interface.js";
import { DbService } from "./database/db.service.js";

const mockSqlAdapter: ISqlAdapter = {
  execute: vi.fn().mockResolvedValue(null),
  getClient: vi.fn().mockReturnValue({}),
  query: vi.fn().mockResolvedValue([]),
};

describe(AppController, () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        DbService,
        { provide: "SQL_ADAPTER", useValue: mockSqlAdapter },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe("root", () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe("Hello World!");
    });
  });
});
