// 定义 AI 分析模块的接口和类
import axios, { AxiosInstance } from 'axios';

export interface AIAnalysisConfig {
  apiKey: string;
  baseURL?: string;
  timeout?: number;
}

export interface AnalysisResult {
  success: boolean;
  data?: any;
  error?: string;
}

export interface TextAnalysisParams {
  text: string;
  model?: string;
  type?: 'sentiment' | 'summarize' | 'keywords' | 'ner';
}

export interface ImageAnalysisParams {
  image: string; // Base64 编码的图片或图片 URL
  model?: string;
  prompt?: string;
}

export interface FileAnalysisParams {
  file: string; // 本地文件路径或文件 URL
  model?: string;
  type?: string;
}

export class AIAnalysisClient {
  private config: AIAnalysisConfig;
  private axiosInstance: AxiosInstance;
  
  constructor(config: AIAnalysisConfig) {
    this.config = {
      ...config,
      baseURL: config.baseURL || 'https://api.ai-analysis.com',
      timeout: config.timeout || 30000,
    };
    
    // 创建axios实例
    this.axiosInstance = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
      },
    });
    
    // 添加请求拦截器
    this.axiosInstance.interceptors.request.use(
      (config) => {
        // 可以在这里添加日志记录、请求转换等
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    
    // 添加响应拦截器
    this.axiosInstance.interceptors.response.use(
      (response) => {
        return response.data;
      },
      (error) => {
        console.error('API request error:', error);
        // 处理常见错误情况
        if (error.response) {
          // 服务器返回错误状态码
          return Promise.reject({
            status: error.response.status,
            message: error.response.data?.error || 'API Error',
            data: error.response.data,
          });
        } else if (error.request) {
          // 请求已发送但没有收到响应
          return Promise.reject({ message: 'No response received from API' });
        } else {
          // 设置请求时发生错误
          return Promise.reject({ message: error.message });
        }
      }
    );
  }
  
  /**
   * 分析文本内容
   */
  async analyzeText(params: TextAnalysisParams): Promise<AnalysisResult> {
    try {
      const type = params.type || 'sentiment';
      
      // 根据分析类型选择不同的API端点
      let endpoint = '/api/text/analysis';
      if (type === 'sentiment') endpoint = '/api/text/sentiment';
      else if (type === 'summarize') endpoint = '/api/text/summarize';
      else if (type === 'keywords') endpoint = '/api/text/keywords';
      else if (type === 'ner') endpoint = '/api/text/ner';
      
      const response = await this.axiosInstance.post(endpoint, {
        text: params.text,
        model: params.model || 'default',
      });
      
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      console.error('Error analyzing text:', error);
      return {
        success: false,
        error: (error instanceof Error ? error.message : 
               (typeof error === 'object' && error !== null && 'message' in error ? error.message : 'Unknown error')) as string,
      };
    }
  }
  
  /**
   * 分析图片内容
   */
  async analyzeImage(params: ImageAnalysisParams): Promise<AnalysisResult> {
    try {
      const response = await this.axiosInstance.post('/api/image/analysis', {
        image: params.image,
        model: params.model || 'default',
        prompt: params.prompt,
      });
      
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      console.error('Error analyzing image:', error);
      return {
        success: false,
        error: (error instanceof Error ? error.message : 
               (typeof error === 'object' && error !== null && 'message' in error ? error.message : 'Unknown error')) as string,
      };
    }
  }
  
  /**
   * 分析文件内容
   */
  async analyzeFile(params: FileAnalysisParams): Promise<AnalysisResult> {
    try {
      // 检查文件是本地路径还是URL
      const isFilePath = params.file.startsWith('/') || params.file.includes('\\');
      
      if (isFilePath) {
        // 如果是本地文件路径，读取文件内容并上传
        // 注意：在浏览器环境中，需要使用File API而不是fs
        let fileContent: string;
        try {
          // 仅在Node.js环境中尝试读取文件
          if (typeof window === 'undefined') {
            const fs = await import('fs');
            fileContent = fs.readFileSync(params.file, 'base64');
          } else {
            throw new Error('Cannot read local files in browser environment');
          }
        } catch (error) {
          return {
            success: false,
            error: 'Failed to read local file: ' + (error instanceof Error ? error.message : 'Unknown error') as string,
          };
        }
        
        const response = await this.axiosInstance.post('/api/file/analysis', {
          fileContent,
          fileName: params.file.split(/[\\/]/).pop(),
          model: params.model || 'default',
          type: params.type || 'generic',
        });
        
        return {
          success: true,
          data: response,
        };
      } else {
        // 如果是URL，直接发送URL
        const response = await this.axiosInstance.post('/api/file/analysis', {
          fileUrl: params.file,
          model: params.model || 'default',
          type: params.type || 'generic',
        });
        
        return {
          success: true,
          data: response,
        };
      }
    } catch (error) {
      console.error('Error analyzing file:', error);
      return {
        success: false,
        error: (error instanceof Error ? error.message : 
               (typeof error === 'object' && error !== null && 'message' in error ? error.message : 'Unknown error')) as string,
      };
    }
  }
  
  /**
   * 批量分析文本
   */
  async batchAnalyzeText(texts: string[], type?: TextAnalysisParams['type']): Promise<AnalysisResult[]> {
    try {
      // 对于批量操作，使用专门的批量API端点
      const response = await this.axiosInstance.post('/api/text/batch-analysis', {
        texts,
        type: type || 'sentiment',
        model: 'default',
      });
      
      // 确保返回的结果是数组形式
      if (Array.isArray(response)) {
        return response.map(item => ({
          success: true,
          data: item,
        }));
      } else {
        throw new Error('Invalid batch response format');
      }
    } catch (error) {
      console.error('Error in batch text analysis:', error);
      return texts.map(() => ({
        success: false,
        error: (error instanceof Error ? error.message : 
               (typeof error === 'object' && error !== null && 'message' in error ? error.message : 'Batch analysis failed')) as string,
      }));
    }
  }
  
  /**
   * 获取客户端配置
   */
  getConfig(): AIAnalysisConfig {
    return { ...this.config };
  }
  
  /**
   * 更新客户端配置
   */
  updateConfig(newConfig: Partial<AIAnalysisConfig>): void {
    this.config = {
      ...this.config,
      ...newConfig,
    };
    
    // 更新axios实例的配置
    this.axiosInstance.defaults.baseURL = this.config.baseURL;
    this.axiosInstance.defaults.timeout = this.config.timeout;
    this.axiosInstance.defaults.headers.Authorization = `Bearer ${this.config.apiKey}`;
  }
  
  /**
   * 健康检查 - 验证API连接是否正常
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.axiosInstance.get('/api/health');
      return true;
    } catch (error) {
      console.error('API health check failed:', error);
      return false;
    }
  }
}

/**
 * 创建 AI 分析客户端的工厂函数
 */
export function createAIAnalysisClient(config: AIAnalysisConfig): AIAnalysisClient {
  return new AIAnalysisClient(config);
}