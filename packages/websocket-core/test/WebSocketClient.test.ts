import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { WebSocketClient, createWebSocketClient } from '../src/index';

// Mock console.log to prevent test output cluttering
vi.spyOn(console, 'log').mockImplementation(() => {});
vi.spyOn(console, 'error').mockImplementation(() => {});
vi.spyOn(console, 'warn').mockImplementation(() => {});

// Mock setTimeout and clearTimeout
vi.useFakeTimers();

describe('WebSocketClient', () => {
  let webSocketClient: WebSocketClient;
  const mockConfig = {
    url: 'ws://localhost:8080',
    reconnect: false, // 禁用自动重连以简化测试
  };
  let mockWebSocket: any;

  beforeEach(() => {
    // 创建模拟的 WebSocket 实例
    mockWebSocket = {
      readyState: WebSocket.OPEN,
      send: vi.fn(),
      close: vi.fn(),
      onopen: null,
      onmessage: null,
      onclose: null,
      onerror: null,
    };

    // 模拟 WebSocket 构造函数
    vi.spyOn(window as any, 'WebSocket').mockImplementation(() => mockWebSocket);

    webSocketClient = new WebSocketClient(mockConfig);
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.clearAllTimers();
  });

  it('should create WebSocketClient instance with config', () => {
    expect(webSocketClient).toBeInstanceOf(WebSocketClient);
  });

  it('should create WebSocketClient instance using factory function', () => {
    const client = createWebSocketClient(mockConfig);
    expect(client).toBeInstanceOf(WebSocketClient);
  });

  it('should connect to WebSocket server', () => {
    webSocketClient.connect();
    expect(window.WebSocket).toHaveBeenCalledWith('ws://localhost:8080', undefined);
  });

  it('should send message when connected', () => {
    webSocketClient.connect();
    webSocketClient.send('test message');
    expect(mockWebSocket.send).toHaveBeenCalledWith('test message');
  });

  it('should warn when sending message without connection', () => {
    // 不调用 connect()
    webSocketClient.send('test message');
    expect(console.warn).toHaveBeenCalledWith('WebSocket is not connected, message not sent');
  });

  it('should handle message events correctly', () => {
    const messageHandler = vi.fn();
    const testData = { type: 'test', content: 'test content' };

    webSocketClient.connect();
    webSocketClient.on('test', messageHandler);

    // 模拟接收消息
    const messageEvent = new MessageEvent('message', {
      data: JSON.stringify(testData),
    });
    mockWebSocket.onmessage?.(messageEvent);

    expect(messageHandler).toHaveBeenCalledWith(testData);
  });

  it('should handle non-JSON messages correctly', () => {
    const messageHandler = vi.fn();
    const testData = 'plain text message';

    webSocketClient.connect();
    webSocketClient.on('message', messageHandler);

    // 模拟接收非 JSON 消息
    const messageEvent = new MessageEvent('message', {
      data: testData,
    });
    mockWebSocket.onmessage?.(messageEvent);

    expect(messageHandler).toHaveBeenCalledWith(testData);
  });

  it('should handle connect events correctly', () => {
    const connectHandler = vi.fn();

    webSocketClient.connect();
    webSocketClient.on('connect', connectHandler);

    // 模拟连接打开
    const openEvent = new Event('open');
    mockWebSocket.onopen?.(openEvent);

    expect(connectHandler).toHaveBeenCalledWith(openEvent);
  });

  it('should handle disconnect events correctly', () => {
    const disconnectHandler = vi.fn();

    webSocketClient.connect();
    webSocketClient.on('disconnect', disconnectHandler);

    // 模拟连接关闭
    const closeEvent = new CloseEvent('close', { code: 1000, reason: 'Normal closure' });
    mockWebSocket.onclose?.(closeEvent);

    expect(disconnectHandler).toHaveBeenCalledWith(closeEvent);
  });

  it('should handle error events correctly', () => {
    const errorHandler = vi.fn();

    webSocketClient.connect();
    webSocketClient.on('error', errorHandler);

    // 模拟连接错误
    const errorEvent = new Event('error');
    mockWebSocket.onerror?.(errorEvent);

    expect(errorHandler).toHaveBeenCalledWith(errorEvent);
  });

  it('should remove specific event handler when calling off', () => {
    const handler1 = vi.fn();
    const handler2 = vi.fn();

    webSocketClient.on('test', handler1);
    webSocketClient.on('test', handler2);
    webSocketClient.off('test', handler1);

    // 模拟接收消息
    const testData = { type: 'test', content: 'test content' };
    const messageEvent = new MessageEvent('message', {
      data: JSON.stringify(testData),
    });
    mockWebSocket.onmessage?.(messageEvent);

    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).toHaveBeenCalledWith(testData);
  });

  it('should remove all handlers for event when calling off without handler', () => {
    const handler1 = vi.fn();
    const handler2 = vi.fn();

    webSocketClient.on('test', handler1);
    webSocketClient.on('test', handler2);
    webSocketClient.off('test');

    // 模拟接收消息
    const testData = { type: 'test', content: 'test content' };
    const messageEvent = new MessageEvent('message', {
      data: JSON.stringify(testData),
    });
    mockWebSocket.onmessage?.(messageEvent);

    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).not.toHaveBeenCalled();
  });

  it('should handle reconnection logic when enabled', () => {
    const configWithReconnect = {
      ...mockConfig,
      reconnect: true,
      maxReconnectAttempts: 3,
      reconnectInterval: 1000,
    };

    const client = new WebSocketClient(configWithReconnect);
    client.connect();

    // 模拟连接关闭
    const closeEvent = new CloseEvent('close', { code: 1006, reason: 'Connection lost' });
    mockWebSocket.onclose?.(closeEvent);

    // 验证重连逻辑
    expect(console.log).toHaveBeenCalledWith('Attempting to reconnect (1/3)...');

    // 快进时间以触发重连
    vi.advanceTimersByTime(1000);

    expect(console.log).toHaveBeenCalledWith('Reconnecting to WebSocket server...');
  });

  it('should disconnect WebSocket client correctly', () => {
    webSocketClient.connect();
    webSocketClient.disconnect();
    expect(mockWebSocket.close).toHaveBeenCalled();
  });
});