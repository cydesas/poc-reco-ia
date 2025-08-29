import { Body, Controller, Get, Post } from "@nestjs/common";
import { OrchestratorService } from "./orchestrator.service";
import { GetOrchestratorModelAnswer } from "./model/get-orchestrator_model_answer";

@Controller("orchestrator")
export class OrchestratorController {
  constructor(private readonly service: OrchestratorService) {}

  @Post("/send")
  async getModelAnswer(@Body() data: GetOrchestratorModelAnswer) {
    await this.service.getModelAnswer(data.question);
  }

  @Get("/consume")
  consumeModelAnswer() {
    return this.service.consumeModelAnswer();
  }
}
