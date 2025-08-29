import { Injectable } from "@nestjs/common";
import { ChatGptAiService } from "src/chat-gpt-ai/chat-gpt-ai.service";
import { ConsumerService } from "src/kafka/consumer.service";
import { ProducerService } from "src/kafka/producer.service";
import lots from "src/constant/lot-question-ai";

const DEFAULT_QUESTION_AGENT =
  "Je veux que tu me recommandes 2 livres à partir des informations que je te donne. Aussi, je réponds à plusieurs questions, utilise ces réponses pour me conseiller un livre. N'utilise surtout pas un système de recommandation basique type spotify. Donne-moi le nom du livre, ses références et pourquoi tu me le conseilles, tout ça de manière courte.";
const DEFAULT_QUESTION_ORCHESTRATOR =
  "Tu es l'orchestrateur, j'ai envoyé à 4 agents IA un questionnaire sur la suggestion de nouvelle lecture, elles m'ont toutes envoyé leurs propositions. ton rôle si les réponses proposées ont un sens avec le questionnaire réalisé, enlève les suggestion multiples d'un même livre, et donner une réponse finale. N'aggrege pas les réponses. Garde un maximum de livres proposé si selon toi ça a du sens par rapport aux critères que j'ai cités avant.";

@Injectable()
export class OrchestratorService {
  private vertexAIAgents: string[];
  private userQuestion: string;

  constructor(
    private orchestratorAI: ChatGptAiService,
    private producerService: ProducerService,
    private readonly consumerService: ConsumerService
  ) {
    this.vertexAIAgents = ["vertex-ai", "vertex-ai", "vertex-ai", "vertex-ai"];
  }

  async getModelAnswer(question: string) {
    this.userQuestion = question;
    question = DEFAULT_QUESTION_AGENT + "\n" + question;
    try {
      await Promise.all(
        this.vertexAIAgents.map(async (ai, index) => {
          const newQuestion =
            lots.lotQuestionIA[0].agents[index].instruction + "\n" + question;
          await this.producerService.produce({
            topic: "test",
            messages: [{ value: newQuestion }],
          });
        })
      );
    } catch (error) {
      console.error("Error generating producer in orchestrator:", error);
      throw error;
    }
  }

  async consumeModelAnswer() {
    try {
      const responses = await this.consumerService.consume(
        "test",
        "agent-test"
      );
      await this.consumerService.disconnectConsumer();
      // generation de la nouvelle question pour l'orchestrateur
      const newQuestion =
        DEFAULT_QUESTION_ORCHESTRATOR +
        "\n\nCi-dessous le questionnaire réalisé par l'utilisateur\n" +
        this.userQuestion +
        "\n\nCi-dessous les reponses envoyés par les agents\n" +
        responses.join(" ");
      const finalResponse = await this.orchestratorAI.getModelAnswer(
        newQuestion
      );
      return finalResponse;
      // return newQuestion;
    } catch (error) {
      console.error("Error generating consumer in orchestrator:", error);
      throw error;
    }
  }
}
