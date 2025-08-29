import { Module } from "@nestjs/common";
import { ProducerService } from "./producer.service";
import { ConsumerService } from "./consumer.service";
import { GeminiVertexAiModule } from "src/gemini-vertex-ai/gemini-vertex-ai.module";
import { GeminiVertexAiService } from "src/gemini-vertex-ai/gemini-vertex-ai.service";

@Module({
  imports: [GeminiVertexAiModule],
  providers: [ProducerService, ConsumerService, GeminiVertexAiService],
  exports: [ProducerService, ConsumerService],
})
export class KafkaModule {}
