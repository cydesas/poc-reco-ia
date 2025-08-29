import { Body, Controller, Post } from "@nestjs/common";
import { GeminiVertexAiService } from "./gemini-vertex-ai.service";
import { GetGeminiVertexAiModelAnswer } from "./model/gemini-vertex-ai-model-answer";

@Controller("gemini-vertex-ai")
export class GeminiVertexAiController {
  constructor(private readonly service: GeminiVertexAiService) {}

  @Post("/message")
  getModelAnswer(@Body() data: GetGeminiVertexAiModelAnswer) {
    return this.service.getModelAnswer(data.question);
  }
}
