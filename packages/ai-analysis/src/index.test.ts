import { AIAnalysisClient, createAIAnalysisClient, AIAnalysisConfig } from './index';

// 模拟axios
jest.mock('axios', () => {
  const mockAxios = jest.fn();
  const mockInstance = {
    post: jest.fn(),
    get: jest.fn(),
    defaults: {
      baseURL: '',
      timeout: 0,
      headers: { Authorization: '' }
    },
    interceptors: {
      request: {
        use: jest.fn().mockReturnValue(0)
      },
      response: {
        use: jest.fn().mockReturnValue(0)
      }
    }
  };

  mockAxios.create = jest.fn(() => mockInstance);

  return {
    __esModule: true,
    default: mockAxios
  };
});

// 导入axios以便在测试中操作mock
import axios from 'axios';
const mockAxiosInstance = axios.create() as jest.Mocked<typeof axios>;

describe('AIAnalysisClient测试', () => {
  let aiClient: AIAnalysisClient;
  const config: AIAnalysisConfig = {
    apiKey: 'test-api-key',
    baseURL: 'https://test-api.com',
    timeout: 10000
  };

  beforeEach(() => {
    jest.clearAllMocks();
    aiClient = new AIAnalysisClient(config);
  });

  test('创建AIAnalysisClient实例', () => {
    expect(aiClient).toBeInstanceOf(AIAnalysisClient);
  });

  test('通过工厂函数创建AIAnalysisClient实例', () => {
    const client = createAIAnalysisClient(config);
    expect(client).toBeInstanceOf(AIAnalysisClient);
  });

  test('获取客户端配置', () => {
    const clientConfig = aiClient.getConfig();
    expect(clientConfig).toEqual(config);
    // 确保返回的是副本
    expect(clientConfig).not.toBe(config);
  });

  test('更新客户端配置', () => {
    const newConfig = {
      apiKey: 'new-api-key',
      baseURL: 'https://new-api.com'
    };
    aiClient.updateConfig(newConfig);
    const clientConfig = aiClient.getConfig();
    expect(clientConfig.apiKey).toBe('new-api-key');
    expect(clientConfig.baseURL).toBe('https://new-api.com');
    expect(clientConfig.timeout).toBe(10000); // 未更新的字段保持不变
  });

  test('健康检查成功', async () => {
    (mockAxiosInstance.get as jest.Mock).mockResolvedValue({ data: { status: 'ok' } });
    const result = await aiClient.healthCheck();
    expect(result).toBe(true);
    expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/health');
  });

  test('健康检查失败', async () => {
    (mockAxiosInstance.get as jest.Mock).mockRejectedValue(new Error('API unavailable'));
    const result = await aiClient.healthCheck();
    expect(result).toBe(false);
    expect(mockAxiosInstance.get).toHaveBeenCalledWith('/api/health');
  });

  test('文本情感分析成功', async () => {
    const mockResponse = { sentiment: 'positive', score: 0.85 };
    (mockAxiosInstance.post as jest.Mock).mockResolvedValue(mockResponse);
    
    const result = await aiClient.analyzeText({
      text: 'This is a great product!',
      type: 'sentiment'
    });
    
    expect(result).toEqual({
      success: true,
      data: mockResponse
    });
    expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/text/sentiment', {
      text: 'This is a great product!',
      model: 'default'
    });
  });

  test('文本摘要分析成功', async () => {
    const mockResponse = { summary: 'This is a summary of the text.' };
    (mockAxiosInstance.post as jest.Mock).mockResolvedValue(mockResponse);
    
    const result = await aiClient.analyzeText({
      text: 'This is a long text that needs to be summarized...',
      type: 'summarize'
    });
    
    expect(result).toEqual({
      success: true,
      data: mockResponse
    });
    expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/text/summarize', {
      text: 'This is a long text that needs to be summarized...',
      model: 'default'
    });
  });

  test('文本分析失败', async () => {
    (mockAxiosInstance.post as jest.Mock).mockRejectedValue(new Error('API error'));
    
    const result = await aiClient.analyzeText({
      text: 'Test text',
      type: 'sentiment'
    });
    
    expect(result).toEqual({
      success: false,
      error: 'API error'
    });
  });

  test('图像分析成功', async () => {
    const mockResponse = { labels: ['cat', 'animal'], confidence: 0.92 };
    (mockAxiosInstance.post as jest.Mock).mockResolvedValue(mockResponse);
    
    const result = await aiClient.analyzeImage({
      image: 'base64-encoded-image',
      prompt: 'Describe this image'
    });
    
    expect(result).toEqual({
      success: true,
      data: mockResponse
    });
    expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/image/analysis', {
      image: 'base64-encoded-image',
      model: 'default',
      prompt: 'Describe this image'
    });
  });

  test('图像分析失败', async () => {
    (mockAxiosInstance.post as jest.Mock).mockRejectedValue(new Error('Invalid image'));
    
    const result = await aiClient.analyzeImage({
      image: 'invalid-image'
    });
    
    expect(result).toEqual({
      success: false,
      error: 'Invalid image'
    });
  });

  test('批量文本分析成功', async () => {
    const mockResponses = [
      { sentiment: 'positive', score: 0.85 },
      { sentiment: 'negative', score: 0.2 }
    ];
    (mockAxiosInstance.post as jest.Mock).mockResolvedValue(mockResponses);
    
    const result = await aiClient.batchAnalyzeText(
      ['This is great!', 'This is bad!'],
      'sentiment'
    );
    
    expect(result).toEqual([
      { success: true, data: mockResponses[0] },
      { success: true, data: mockResponses[1] }
    ]);
    expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/text/batch-analysis', {
      texts: ['This is great!', 'This is bad!'],
      type: 'sentiment',
      model: 'default'
    });
  });

  test('批量文本分析失败', async () => {
    (mockAxiosInstance.post as jest.Mock).mockRejectedValue(new Error('Batch processing failed'));
    
    const result = await aiClient.batchAnalyzeText(['Text 1', 'Text 2']);
    
    expect(result).toHaveLength(2);
    result.forEach(item => {
      expect(item.success).toBe(false);
      expect(item.error).toBeDefined();
    });
  });

  test('文件URL分析成功', async () => {
    const mockResponse = { content: 'analyzed content', entities: [] };
    (mockAxiosInstance.post as jest.Mock).mockResolvedValue(mockResponse);
    
    const result = await aiClient.analyzeFile({
      file: 'https://example.com/document.pdf',
      type: 'document'
    });
    
    expect(result).toEqual({
      success: true,
      data: mockResponse
    });
    expect(mockAxiosInstance.post).toHaveBeenCalledWith('/api/file/analysis', {
      fileUrl: 'https://example.com/document.pdf',
      model: 'default',
      type: 'document'
    });
  });

  test('在浏览器环境中读取本地文件失败', async () => {
    // 模拟浏览器环境
    Object.defineProperty(global, 'window', {
      value: {}
    });
    
    const result = await aiClient.analyzeFile({
      file: '/local/path/to/file.txt'
    });
    
    expect(result).toEqual({
      success: false,
      error: 'Failed to read local file: Cannot read local files in browser environment'
    });
    
    // 清理全局对象
    delete (global as any).window;
  });
});