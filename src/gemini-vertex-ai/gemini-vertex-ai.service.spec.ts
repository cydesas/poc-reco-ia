import { Test, TestingModule } from '@nestjs/testing';
import { GeminiVertexAiService } from './gemini-vertex-ai.service';

describe('GeminiVertexAiService', () => {
  let service: GeminiVertexAiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeminiVertexAiService],
    }).compile();

    service = module.get<GeminiVertexAiService>(GeminiVertexAiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
