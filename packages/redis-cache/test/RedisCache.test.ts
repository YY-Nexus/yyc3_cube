import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { RedisCache, createRedisCache } from '../src/index';

// Mock console.log to prevent test output cluttering
vi.spyOn(console, 'log').mockImplementation(() => {});
vi.spyOn(console, 'error').mockImplementation(() => {});

describe('RedisCache', () => {
  let redisCache: RedisCache;
  const mockConfig = {
    host: 'localhost',
    port: 6379,
  };

  beforeEach(() => {
    redisCache = new RedisCache(mockConfig);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should create RedisCache instance with config', () => {
    expect(redisCache).toBeInstanceOf(RedisCache);
  });

  it('should create RedisCache instance using factory function', () => {
    const cache = createRedisCache(mockConfig);
    expect(cache).toBeInstanceOf(RedisCache);
  });

  it('should connect to Redis', async () => {
    await redisCache.connect();
    expect(console.log).toHaveBeenCalledWith(
      'Connecting to Redis at localhost:6379'
    );
  });

  it('should set value in Redis', async () => {
    const result = await redisCache.set('test-key', 'test-value', 3600);
    expect(result).toBe(true);
    expect(console.log).toHaveBeenCalledWith(
      'Setting key: test-key, value: test-value, ttl: 3600'
    );
  });

  it('should set object value in Redis', async () => {
    const testObject = { name: 'test', value: 123 };
    const result = await redisCache.set('test-object-key', testObject);
    expect(result).toBe(true);
  });

  it('should get value from Redis', async () => {
    const result = await redisCache.get('test-key');
    expect(result).toBe(null); // 根据模拟实现，返回null
    expect(console.log).toHaveBeenCalledWith('Getting key: test-key');
  });

  it('should delete value from Redis', async () => {
    const result = await redisCache.del('test-key');
    expect(result).toBe(true);
    expect(console.log).toHaveBeenCalledWith('Deleting key: test-key');
  });

  it('should disconnect from Redis', async () => {
    await redisCache.disconnect();
    expect(console.log).toHaveBeenCalledWith('Disconnecting from Redis');
  });
});