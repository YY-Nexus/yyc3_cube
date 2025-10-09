import { RedisCache, createRedisCache, RedisConfig } from './index';

// 模拟 Redis 客户端
jest.mock('ioredis', () => {
  class MockRedis {
    private data: Record<string, { value: string; ttl?: number; expiry?: number }> = {};
    private events: Record<string, Function[]> = {};
    public status = 'connect';

    constructor() {
      // 模拟连接成功
      setTimeout(() => {
        this.emit('connect');
      }, 0);
    }

    on(event: string, listener: Function) {
      if (!this.events[event]) {
        this.events[event] = [];
      }
      this.events[event].push(listener);
    }

    emit(event: string, ...args: any[]) {
      if (this.events[event]) {
        this.events[event].forEach(listener => listener(...args));
      }
    }

    async set(key: string, value: string, ...args: any[]) {
      this.data[key] = { value };
      // 处理过期时间
      if (args.length >= 2 && args[0] === 'EX') {
        const ttl = parseInt(args[1]);
        this.data[key].ttl = ttl;
        this.data[key].expiry = Date.now() + ttl * 1000;
      }
      return 'OK';
    }

    async get(key: string) {
      const item = this.data[key];
      if (!item) return null;
      // 检查是否过期
      if (item.expiry && Date.now() > item.expiry) {
        delete this.data[key];
        return null;
      }
      return item.value;
    }

    async del(key: string) {
      if (this.data[key]) {
        delete this.data[key];
        return 1;
      }
      return 0;
    }

    async mset(...args: string[]) {
      for (let i = 0; i < args.length; i += 2) {
        const key = args[i];
        const value = args[i + 1];
        this.data[key] = { value };
      }
      return 'OK';
    }

    async mget(...keys: string[]) {
      return keys.map(key => {
        const item = this.data[key];
        if (!item) return null;
        // 检查是否过期
        if (item.expiry && Date.now() > item.expiry) {
          delete this.data[key];
          return null;
        }
        return item.value;
      });
    }

    async exists(key: string) {
      const item = this.data[key];
      if (!item) return 0;
      // 检查是否过期
      if (item.expiry && Date.now() > item.expiry) {
        delete this.data[key];
        return 0;
      }
      return 1;
    }

    async expire(key: string, seconds: number) {
      const item = this.data[key];
      if (!item) return 0;
      item.ttl = seconds;
      item.expiry = Date.now() + seconds * 1000;
      return 1;
    }

    async connect() {
      this.status = 'connect';
      return Promise.resolve();
    }

    async quit() {
      this.status = 'end';
      return Promise.resolve();
    }

    disconnect() {
      this.status = 'end';
    }
  }

  return MockRedis;
});

describe('RedisCache测试', () => {
  let redisCache: RedisCache;
  const config: RedisConfig = {
    host: 'localhost',
    port: 6379,
  };

  beforeEach(() => {
    redisCache = new RedisCache(config);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('创建RedisCache实例', () => {
    expect(redisCache).toBeInstanceOf(RedisCache);
  });

  test('通过工厂函数创建RedisCache实例', () => {
    const cache = createRedisCache(config);
    expect(cache).toBeInstanceOf(RedisCache);
  });

  test('连接到Redis', async () => {
    await expect(redisCache.connect()).resolves.toBeUndefined();
  });

  test('设置和获取简单字符串值', async () => {
    const result = await redisCache.set('test-key', 'test-value');
    expect(result).toBe(true);

    const value = await redisCache.get('test-key');
    expect(value).toBe('test-value');
  });

  test('设置和获取JSON对象', async () => {
    const testObj = { name: 'test', value: 123 };
    const result = await redisCache.set('test-obj', testObj);
    expect(result).toBe(true);

    const value = await redisCache.get<typeof testObj>('test-obj');
    expect(value).toEqual(testObj);
  });

  test('删除缓存值', async () => {
    await redisCache.set('test-key', 'test-value');
    const result = await redisCache.del('test-key');
    expect(result).toBe(true);

    const value = await redisCache.get('test-key');
    expect(value).toBeNull();
  });

  test('批量设置和获取值', async () => {
    const keyValuePairs = {
      'key1': 'value1',
      'key2': { nested: 'object' }
    };
    const result = await redisCache.mset(keyValuePairs);
    expect(result).toBe(true);

    const values = await redisCache.mget(['key1', 'key2']);
    expect(values).toEqual(['value1', { nested: 'object' }]);
  });

  test('检查键是否存在', async () => {
    await redisCache.set('existing-key', 'value');
    expect(await redisCache.exists('existing-key')).toBe(true);
    expect(await redisCache.exists('non-existing-key')).toBe(false);
  });

  test('设置键的过期时间', async () => {
    await redisCache.set('expiring-key', 'value');
    const result = await redisCache.expire('expiring-key', 3600);
    expect(result).toBe(true);
  });

  test('获取原始Redis客户端', () => {
    const client = redisCache.getClient();
    expect(client).toBeDefined();
  });

  test('关闭Redis连接', async () => {
    await expect(redisCache.disconnect()).resolves.toBeUndefined();
  });
});