// 测试环境设置文件
import { vi } from 'vitest';

// Mock console methods to prevent test output cluttering
Object.defineProperty(console, 'log', {
  value: vi.fn(),
  configurable: true,
  writable: true,
});

Object.defineProperty(console, 'error', {
  value: vi.fn(),
  configurable: true,
  writable: true,
});

Object.defineProperty(console, 'warn', {
  value: vi.fn(),
  configurable: true,
  writable: true,
});

// Mock fetch API for testing API calls
const mockFetch = vi.fn();
if (typeof window !== 'undefined') {
  (window as any).fetch = mockFetch;
} else if (typeof global !== 'undefined') {
  (global as any).fetch = mockFetch;
}

// 清理测试环境
if (typeof process !== 'undefined') {
  process.on('beforeExit', () => {
    vi.clearAllMocks();
  });
}