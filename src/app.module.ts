import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ChatGptAiService } from "./chat-gpt-ai/chat-gpt-ai.service";
import { ChatGptAiModule } from "./chat-gpt-ai/chat-gpt-ai.module";
import { ConfigModule } from "@nestjs/config";
import { GeminiVertexAiService } from "./gemini-vertex-ai/gemini-vertex-ai.service";
import { GeminiVertexAiController } from "./gemini-vertex-ai/gemini-vertex-ai.controller";
import { GeminiVertexAiModule } from "./gemini-vertex-ai/gemini-vertex-ai.module";
// import { MistralAiService } from "./mistral-ai/mistral-ai.service";
// import { MistralAiModule } from "./mistral-ai/mistral-ai.module";
import { OrchestratorModule } from "./orchestrator/orchestrator.module";
import { KafkaModule } from "./kafka/kafka.module";
import { OrchestratorService } from "./orchestrator/orchestrator.service";

@Module({
  imports: [
    ChatGptAiModule,
    ConfigModule.forRoot(),
    GeminiVertexAiModule,
    OrchestratorModule,
    KafkaModule,
  ],
  controllers: [AppController, GeminiVertexAiController],
  providers: [
    AppService,
    ChatGptAiService,
    GeminiVertexAiService,
    OrchestratorService,
  ],
  // imports: [ChatGptAiModule, ConfigModule.forRoot(), GeminiVertexAiModule, MistralAiModule],
  // controllers: [AppController, GeminiVertexAiController],
  // providers: [AppService, ChatGptAiService, GeminiVertexAiService, MistralAiService],
})
export class AppModule {}
