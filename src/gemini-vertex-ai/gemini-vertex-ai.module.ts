import { Module } from "@nestjs/common";
import { GeminiVertexAiController } from "./gemini-vertex-ai.controller";
import { GeminiVertexAiService } from "./gemini-vertex-ai.service";

@Module({
  controllers: [GeminiVertexAiController],
  providers: [GeminiVertexAiService],
})
export class GeminiVertexAiModule {}
