// Redis Cache 模块入口文件
import Redis from 'ioredis';

// 定义 Redis 配置接口
export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db?: number;
}

// Redis 缓存客户端类
export class RedisCache {
  private config: RedisConfig;
  private client: Redis;

  constructor(config: RedisConfig) {
    this.config = config;
    // 初始化 Redis 客户端连接
    this.client = new Redis({
      host: config.host,
      port: config.port,
      password: config.password,
      db: config.db || 0,
      showFriendlyErrorStack: true,
      retryStrategy: (times) => {
        // 重试策略：指数退避
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
    });

    // 监听连接事件
    this.client.on('connect', () => {
      console.log(`Connected to Redis at ${config.host}:${config.port}`);
    });

    // 监听错误事件
    this.client.on('error', (error) => {
      console.error('Redis connection error:', error);
    });
  }

  // 连接到 Redis 服务器
  async connect(): Promise<void> {
    // ioredis 会自动连接，这里主要用于确认连接状态
    if (!this.client.status.includes('connect')) {
      await this.client.connect();
    }
  }

  // 设置缓存值
  async set(key: string, value: string | any, ttl?: number): Promise<boolean> {
    try {
      if (typeof value !== 'string') {
        value = JSON.stringify(value);
      }

      if (ttl) {
        await this.client.set(key, value, 'EX', ttl);
      } else {
        await this.client.set(key, value);
      }
      return true;
    } catch (error) {
      console.error('Error setting value in Redis:', error);
      return false;
    }
  }

  // 获取缓存值
  async get<T = string>(key: string): Promise<T | null> {
    try {
      const value = await this.client.get(key);
      if (value === null) {
        return null;
      }

      // 尝试解析 JSON
      try {
        return JSON.parse(value) as T;
      } catch (e) {
        // 如果不是有效的 JSON，则返回原始字符串
        return value as unknown as T;
      }
    } catch (error) {
      console.error('Error getting value from Redis:', error);
      return null;
    }
  }

  // 删除缓存值
  async del(key: string): Promise<boolean> {
    try {
      await this.client.del(key);
      return true;
    } catch (error) {
      console.error('Error deleting value from Redis:', error);
      return false;
    }
  }

  // 关闭 Redis 连接
  async disconnect(): Promise<void> {
    try {
      await this.client.quit();
      console.log('Disconnected from Redis');
    } catch (error) {
      console.error('Error disconnecting from Redis:', error);
      // 强制终止连接
      this.client.disconnect();
    }
  }

  // 批量设置缓存值
  async mset(keyValuePairs: Record<string, string | any>): Promise<boolean> {
    try {
      const args: string[] = [];
      Object.entries(keyValuePairs).forEach(([key, value]) => {
        args.push(key);
        args.push(typeof value !== 'string' ? JSON.stringify(value) : value);
      });
      await this.client.mset(args);
      return true;
    } catch (error) {
      console.error('Error in mset operation:', error);
      return false;
    }
  }

  // 批量获取缓存值
  async mget<T = string>(keys: string[]): Promise<(T | null)[]> {
    try {
      const values = await this.client.mget(keys);
      return values.map((value) => {
        if (value === null) return null;
        try {
          return JSON.parse(value) as T;
        } catch (e) {
          return value as unknown as T;
        }
      });
    } catch (error) {
      console.error('Error in mget operation:', error);
      return keys.map(() => null);
    }
  }

  // 获取原始 Redis 客户端实例
  getClient(): Redis {
    return this.client;
  }

  // 检查键是否存在
  async exists(key: string): Promise<boolean> {
    try {
      const result = await this.client.exists(key);
      return result > 0;
    } catch (error) {
      console.error('Error checking key existence:', error);
      return false;
    }
  }

  // 设置键的过期时间
  async expire(key: string, seconds: number): Promise<boolean> {
    try {
      const result = await this.client.expire(key, seconds);
      return result === 1;
    } catch (error) {
      console.error('Error setting expiration:', error);
      return false;
    }
  }
}

// 创建 Redis 缓存实例的工厂函数
export function createRedisCache(config: RedisConfig): RedisCache {
  return new RedisCache(config);
}