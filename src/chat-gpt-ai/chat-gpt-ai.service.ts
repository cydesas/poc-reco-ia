import { Injectable } from "@nestjs/common";
import OpenAI from "openai";

const DEFAULT_MODEL_ID = "gpt-3.5-turbo-16k";
const DEFAULT_TEMPERATURE = 0.9;

@Injectable()
export class ChatGptAiService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.GPT_API_KEY,
    });
  }

  async getModelAnswer(question: string, temperature?: number) {
    try {
      const chatCompletion = await this.openai.chat.completions.create({
        model: DEFAULT_MODEL_ID,
        messages: [{ role: "user", content: question }],
        temperature:
          temperature !== undefined ? temperature : DEFAULT_TEMPERATURE,
        top_p: 0.5,
        frequency_penalty: 0,
        presence_penalty: 0,
      });

      const { choices } = chatCompletion;
      if (choices.length) return choices[0].message.content;

      return chatCompletion.choices[0].message.content;
    } catch (error) {
      console.error("Error generating response:", error); // Log the error for better debugging
      throw error; // Re-throw the error to allow proper handling in the calling code
    }
  }
}
