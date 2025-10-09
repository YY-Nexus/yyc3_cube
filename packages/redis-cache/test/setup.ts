// 测试环境设置文件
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

// Mock process if not available
if (typeof process === 'undefined' && typeof global !== 'undefined') {
  (global as any).process = {
    on: vi.fn(),
    env: {}
  };
}