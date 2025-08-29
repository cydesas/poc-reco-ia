import { Test, TestingModule } from '@nestjs/testing';
import { GeminiVertexAiController } from './gemini-vertex-ai.controller';

describe('GeminiVertexAiController', () => {
  let controller: GeminiVertexAiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeminiVertexAiController],
    }).compile();

    controller = module.get<GeminiVertexAiController>(GeminiVertexAiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
