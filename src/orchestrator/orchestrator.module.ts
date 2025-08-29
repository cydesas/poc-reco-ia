import { Module } from "@nestjs/common";
import { OrchestratorController } from "./orchestrator.controller";
import { OrchestratorService } from "./orchestrator.service";
import { GeminiVertexAiModule } from "src/gemini-vertex-ai/gemini-vertex-ai.module";
import { ChatGptAiModule } from "src/chat-gpt-ai/chat-gpt-ai.module";
import { ConsumerService } from "src/kafka/consumer.service";
import { ProducerService } from "src/kafka/producer.service";
import { KafkaModule } from "src/kafka/kafka.module";
import { GeminiVertexAiService } from "src/gemini-vertex-ai/gemini-vertex-ai.service";
import { ChatGptAiService } from "src/chat-gpt-ai/chat-gpt-ai.service";

@Module({
  controllers: [OrchestratorController],
  imports: [GeminiVertexAiModule, KafkaModule, ChatGptAiModule],
  providers: [
    OrchestratorService,
    ConsumerService,
    ProducerService,
    GeminiVertexAiService,
    ChatGptAiService,
  ],
})
export class OrchestratorModule {}
