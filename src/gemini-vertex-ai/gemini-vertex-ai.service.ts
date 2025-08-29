import { Injectable } from "@nestjs/common";
import { VertexAI } from "@google-cloud/vertexai";

// Initialize Vertex with your Cloud project and location
const DEFAULT_MODEL_ID = "gemini-1.5-pro-preview-0409";
const PROJECT_ID = "wise-sorter-416119";
const LOCATION = "us-central1";

@Injectable()
export class GeminiVertexAiService {
  private vertex_ai: VertexAI;

  constructor() {
    this.vertex_ai = new VertexAI({
      project: PROJECT_ID,
      location: LOCATION,
    });
  }

  async getModelAnswer(question: string) {
    try {
      // Instantiate the models
      const generativeModel = this.vertex_ai.preview.getGenerativeModel({
        model: DEFAULT_MODEL_ID,
        generationConfig: {
          maxOutputTokens: 8192,
          temperature: 1,
          topP: 0.95,
        },
      });

      const req = {
        contents: [{ role: "user", parts: [{ text: question }] }],
      };

      const streamingResp = await generativeModel.generateContentStream(req);

      console.log(streamingResp.response);
      return streamingResp.response;
    } catch (error) {
      console.error("Error generating response:", error); // Log the error for better debugging
      throw error; // Re-throw the error to allow proper handling in the calling code
    }
  }
}
