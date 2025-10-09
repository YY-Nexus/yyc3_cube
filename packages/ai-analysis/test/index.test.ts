import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import axios from 'axios';
import { createAIAnalysisClient, AIAnalysisClient, AnalysisResult } from '../src/index';

// Mock axios
vi.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock fs for file analysis tests
const mockFs = {
  readFileSync: vi.fn(),
};

vi.doMock('fs', () => mockFs);

describe('AIAnalysisClient', () => {
  let client: AIAnalysisClient;
  const mockConfig = {
    apiKey: 'test-api-key',
    baseURL: 'https://api.test.com',
    timeout: 5000,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    client = createAIAnalysisClient(mockConfig);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('constructor', () => {
    it('should create client with provided config', () => {
      expect(client).toBeInstanceOf(AIAnalysisClient);
      expect(client.getConfig()).toEqual(mockConfig);
    });

    it('should use default values when not provided', () => {
      const minimalConfig = { apiKey: 'minimal-key' };
      const minimalClient = createAIAnalysisClient(minimalConfig);
      const config = minimalClient.getConfig();
      
      expect(config.baseURL).toBe('https://api.ai-analysis.com');
      expect(config.timeout).toBe(30000);
    });
  });

  describe('getConfig', () => {
    it('should return a copy of the current config', () => {
      const config = client.getConfig();
      expect(config).toEqual(mockConfig);
      expect(config).not.toBe(mockConfig); // Ensure it's a copy
    });
  });

  describe('updateConfig', () => {
    it('should update config with new values', () => {
      const newConfig = {
        apiKey: 'new-api-key',
        timeout: 10000,
      };
      client.updateConfig(newConfig);
      
      const updatedConfig = client.getConfig();
      expect(updatedConfig.apiKey).toBe('new-api-key');
      expect(updatedConfig.timeout).toBe(10000);
      expect(updatedConfig.baseURL).toBe('https://api.test.com'); // Should preserve unchanged values
    });
  });

  describe('analyzeText', () => {
    it('should successfully analyze text with sentiment type', async () => {
      const mockResponse = {
        type: 'sentiment',
        result: 'positive',
        score: 0.92,
        text: 'This is a great product!',
      };
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue(mockResponse),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeText({
        text: 'This is a great product!',
        type: 'sentiment',
      });
      
      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockResponse);
    });

    it('should handle summarize text analysis', async () => {
      const mockResponse = {
        summary: 'This is a summary of the text.',
        originalLength: 1000,
        summaryLength: 200,
      };
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue(mockResponse),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeText({
        text: 'Long text to summarize...',
        type: 'summarize',
      });
      
      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockResponse);
    });

    it('should handle API errors gracefully', async () => {
      const mockError = { message: 'API rate limit exceeded' };
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockRejectedValue(mockError),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeText({
        text: 'Test text',
      });
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('API rate limit exceeded');
    });
  });

  describe('analyzeImage', () => {
    it('should successfully analyze image', async () => {
      const mockResponse = {
        description: 'A photo of a beautiful landscape',
        tags: ['landscape', 'nature', 'mountain', 'lake'],
        confidence: 0.95,
      };
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue(mockResponse),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeImage({
        image: 'base64encodedimage...',
        prompt: 'Describe this image',
      });
      
      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockResponse);
    });

    it('should handle image analysis errors', async () => {
      const mockError = new Error('Image format not supported');
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockRejectedValue(mockError),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeImage({
        image: 'invalidimage',
      });
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Image format not supported');
    });
  });

  describe('analyzeFile', () => {
    it('should successfully analyze file from URL', async () => {
      const mockResponse = {
        type: 'document',
        summary: 'Summary of the document content',
        entities: ['important', 'document', 'content'],
      };
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue(mockResponse),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeFile({
        file: 'https://example.com/document.pdf',
        type: 'document',
      });
      
      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockResponse);
    });

    it('should handle local file path in Node.js environment', async () => {
      const mockFileContent = 'base64encodedfilecontent';
      const mockResponse = { success: true, fileType: 'text', contentLength: 1024 };
      
      // Mock window to simulate Node.js environment
      Object.defineProperty(global, 'window', { value: undefined });
      mockFs.readFileSync.mockReturnValue(mockFileContent);
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue(mockResponse),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeFile({
        file: '/path/to/local/file.txt',
      });
      
      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockResponse);
      expect(mockFs.readFileSync).toHaveBeenCalledWith('/path/to/local/file.txt', 'base64');
    });

    it('should handle browser environment for local files', async () => {
      // Mock window to simulate browser environment
      Object.defineProperty(global, 'window', { value: {} });
      
      const result = await client.analyzeFile({
        file: '/path/to/local/file.txt',
      });
      
      expect(result.success).toBe(false);
      expect(result.error).toContain('Cannot read local files in browser environment');
    });

    it('should handle file read errors', async () => {
      Object.defineProperty(global, 'window', { value: undefined });
      mockFs.readFileSync.mockImplementation(() => {
        throw new Error('File not found');
      });
      
      const result = await client.analyzeFile({
        file: '/path/to/nonexistent/file.txt',
      });
      
      expect(result.success).toBe(false);
      expect(result.error).toContain('Failed to read local file');
    });
  });

  describe('batchAnalyzeText', () => {
    it('should successfully analyze multiple texts', async () => {
      const mockResponses = [
        { text: 'Text 1', sentiment: 'positive', score: 0.9 },
        { text: 'Text 2', sentiment: 'negative', score: 0.8 },
      ];
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue(mockResponses),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const texts = ['Text 1', 'Text 2'];
      const results = await client.batchAnalyzeText(texts, 'sentiment');
      
      expect(results).toHaveLength(2);
      results.forEach((result, index) => {
        expect(result.success).toBe(true);
        expect(result.data).toEqual(mockResponses[index]);
      });
    });

    it('should handle invalid batch response format', async () => {
      const mockInvalidResponse = { notAnArray: true };
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockResolvedValue(mockInvalidResponse),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const texts = ['Text 1', 'Text 2'];
      const results = await client.batchAnalyzeText(texts);
      
      expect(results).toHaveLength(2);
      results.forEach((result) => {
        expect(result.success).toBe(false);
      });
    });

    it('should handle batch analysis errors', async () => {
      const mockError = new Error('Batch processing failed');
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockRejectedValue(mockError),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const texts = ['Text 1', 'Text 2', 'Text 3'];
      const results = await client.batchAnalyzeText(texts);
      
      expect(results).toHaveLength(3);
      results.forEach((result) => {
        expect(result.success).toBe(false);
      });
    });
  });

  describe('healthCheck', () => {
    it('should return true when API is healthy', async () => {
      mockedAxios.create.mockReturnValue({
        get: vi.fn().mockResolvedValue({ status: 'ok' }),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const isHealthy = await client.healthCheck();
      
      expect(isHealthy).toBe(true);
    });

    it('should return false when API is not healthy', async () => {
      mockedAxios.create.mockReturnValue({
        get: vi.fn().mockRejectedValue(new Error('Service unavailable')),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const isHealthy = await client.healthCheck();
      
      expect(isHealthy).toBe(false);
    });
  });

  // 添加一些测试异常场景的用例
  describe('error handling', () => {
    it('should handle network timeout errors', async () => {
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockRejectedValue({ request: {} }), // 模拟请求已发送但无响应
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeText({ text: 'Test text' });
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('No response received from API');
    });

    it('should handle API response errors with status code', async () => {
      const mockError = { 
        response: { 
          status: 401, 
          data: { error: 'Unauthorized access' } 
        } 
      };
      
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockRejectedValue(mockError),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeText({ text: 'Test text' });
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Unauthorized access');
    });

    it('should handle unknown errors gracefully', async () => {
      mockedAxios.create.mockReturnValue({
        post: vi.fn().mockRejectedValue('Unknown error type'),
        interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
      } as any);
      
      const result = await client.analyzeText({ text: 'Test text' });
      
      expect(result.success).toBe(false);
      expect(result.error).toBe('Unknown error');
    });
  });
});