import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { AIAnalysisClient, createAIAnalysisClient, AIAnalysisConfig } from '../src/index';

// Mock setTimeout and clearTimeout
vi.useFakeTimers();

describe('AIAnalysisClient', () => {
  let aiClient: AIAnalysisClient;
  const mockConfig: AIAnalysisConfig = {
    apiKey: 'test-api-key',
    baseURL: 'https://api.test.com',
    timeout: 20000,
  };

  beforeEach(() => {
    aiClient = new AIAnalysisClient(mockConfig);
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.clearAllTimers();
  });

  it('should create AIAnalysisClient instance with config', () => {
    expect(aiClient).toBeInstanceOf(AIAnalysisClient);
    expect(aiClient.getConfig()).toEqual(mockConfig);
  });

  it('should create AIAnalysisClient instance using factory function', () => {
    const client = createAIAnalysisClient(mockConfig);
    expect(client).toBeInstanceOf(AIAnalysisClient);
  });

  it('should use default config values when not provided', () => {
    const client = new AIAnalysisClient({ apiKey: 'test-key' });
    const config = client.getConfig();
    expect(config.baseURL).toBe('https://api.ai-analysis.com');
    expect(config.timeout).toBe(30000);
  });

  it('should analyze text and return success result', async () => {
    const result = await aiClient.analyzeText({
      text: 'This is a test text',
      type: 'sentiment',
    });
    
    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
    expect(result.data?.type).toBe('sentiment');
  });

  it('should analyze text with default type when not specified', async () => {
    const result = await aiClient.analyzeText({
      text: 'This is a test text',
    });
    
    expect(result.success).toBe(true);
    expect(result.data?.type).toBe('sentiment');
  });

  it('should handle different text analysis types', async () => {
    const summarizeResult = await aiClient.analyzeText({
      text: 'This is a test text',
      type: 'summarize',
    });
    
    const keywordsResult = await aiClient.analyzeText({
      text: 'This is a test text',
      type: 'keywords',
    });
    
    expect(summarizeResult.success).toBe(true);
    expect(summarizeResult.data?.type).toBe('summarize');
    expect(keywordsResult.success).toBe(true);
    expect(keywordsResult.data?.type).toBe('keywords');
  });

  it('should analyze image and return success result', async () => {
    const result = await aiClient.analyzeImage({
      image: 'base64-encoded-image-data',
      model: 'test-model',
      prompt: 'Analyze this image',
    });
    
    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
  });

  it('should analyze file and return success result', async () => {
    const result = await aiClient.analyzeFile({
      file: '/path/to/file.pdf',
      type: 'document',
    });
    
    expect(result.success).toBe(true);
    expect(result.data).toBeDefined();
  });

  it('should perform batch text analysis and return multiple results', async () => {
    const texts = ['Text 1', 'Text 2', 'Text 3'];
    const results = await aiClient.batchAnalyzeText(texts, 'keywords');
    
    expect(results).toHaveLength(3);
    results.forEach(result => {
      expect(result.success).toBe(true);
      expect(result.data?.type).toBe('keywords');
    });
  });

  it('should update client config correctly', () => {
    const newConfig = {
      apiKey: 'new-api-key',
      timeout: 15000,
    };
    
    aiClient.updateConfig(newConfig);
    const updatedConfig = aiClient.getConfig();
    
    expect(updatedConfig.apiKey).toBe('new-api-key');
    expect(updatedConfig.timeout).toBe(15000);
    expect(updatedConfig.baseURL).toBe('https://api.test.com'); // 未更新的字段保持不变
  });

  it('should handle partial config updates', () => {
    aiClient.updateConfig({ apiKey: 'updated-key' });
    const updatedConfig = aiClient.getConfig();
    
    expect(updatedConfig.apiKey).toBe('updated-key');
    expect(updatedConfig.baseURL).toBe('https://api.test.com'); // 其他字段保持不变
    expect(updatedConfig.timeout).toBe(20000); // 其他字段保持不变
  });

  it('should return config as a copy to prevent mutation', () => {
    const config = aiClient.getConfig();
    config.apiKey = 'modified-key'; // 尝试修改返回的配置
    
    const originalConfig = aiClient.getConfig();
    expect(originalConfig.apiKey).toBe('test-api-key'); // 原始配置应该保持不变
  });

  it('should handle batch analysis with empty array', async () => {
    const results = await aiClient.batchAnalyzeText([]);
    expect(results).toHaveLength(0);
  });

  it('should handle batch analysis with single text', async () => {
    const results = await aiClient.batchAnalyzeText(['Single test text']);
    expect(results).toHaveLength(1);
    expect(results[0].success).toBe(true);
  });

  it('should use default type for batch analysis when not specified', async () => {
    const results = await aiClient.batchAnalyzeText(['Text 1', 'Text 2']);
    results.forEach(result => {
      expect(result.data?.type).toBe('sentiment');
    });
  });
});