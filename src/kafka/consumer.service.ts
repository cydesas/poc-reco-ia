import { Injectable, OnApplicationShutdown } from "@nestjs/common";
import { Consumer, Kafka } from "kafkajs";
import { GeminiVertexAiService } from "../gemini-vertex-ai/gemini-vertex-ai.service";

@Injectable()
export class ConsumerService implements OnApplicationShutdown {
  private readonly kafka: Kafka;
  private consumers: Consumer[] = [];

  constructor(private vertex_ai: GeminiVertexAiService) {
    this.kafka = new Kafka({
      clientId: "orchestrator",
      brokers: ["localhost:9092"],
    });
  }

  async consume(topic: string, groupId: string) {
    const consumer = this.kafka.consumer({ groupId: groupId });
    consumer.connect();
    let temp = [];
    await consumer.subscribe({ topic, fromBeginning: true });
    await new Promise<void>((resolve, reject) => {
      consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
          try {
            const generativeModel = this.vertex_ai.getModelAnswer(
              message.value.toString()
            );
            temp.push(
              (await generativeModel).candidates[0].content.parts[0].text
            );
          } catch (error) {
            console.error("Error generating response:", error);
            throw error; // Re-renvoie le l'error
          }
          // temp.push(message.value.toString());
          // Si nous avons consommé 4 messages, nous résolvons la promesse
          if (temp.length === 4) {
            resolve();
          }
        },
      });
    });
    this.consumers.push(consumer);
    return temp;
  }

  async disconnectConsumer() {
    for (const consumer of this.consumers) {
      consumer.stop();
      consumer.disconnect();
    }
  }

  async onApplicationShutdown(signal?: string) {
    for (const consumer of this.consumers) {
      consumer.disconnect();
    }
  }
}
