import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Post,
} from "@nestjs/common";
import { ChatGptAiService } from "./chat-gpt-ai.service";
import { GetGPTAiModelAnswer } from "./model/get-gpt-ai-model-answer";

@Controller("chat-gpt-ai")
export class ChatGptAiController {
  constructor(private readonly service: ChatGptAiService) {}

  @Post("/message")
  async getModelAnswer(
    @Body() data: GetGPTAiModelAnswer
  ): ReturnType<ChatGptAiService["getModelAnswer"]> {
    try {
      return await this.service.getModelAnswer(data.question);
    } catch (error) {
      throw new HttpException(
        "Failed to get model answer",
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
