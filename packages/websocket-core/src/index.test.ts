import { WebSocketClient, createWebSocketClient, WebSocketConfig } from './index';

// 模拟 WebSocket 对象
class MockWebSocket {
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSING = 2;
  static CLOSED = 3;
  
  url: string;
  protocols?: string | string[];
  readyState: number;
  onopen: ((this: WebSocket, ev: Event) => any) | null;
  onmessage: ((this: WebSocket, ev: MessageEvent<any>) => any) | null;
  onclose: ((this: WebSocket, ev: CloseEvent) => any) | null;
  onerror: ((this: WebSocket, ev: Event) => any) | null;
  
  sentMessages: any[];
  closeCalled: boolean;
  closeCode?: number;
  closeReason?: string;

  constructor(url: string, protocols?: string | string[]) {
    this.url = url;
    this.protocols = protocols;
    this.readyState = MockWebSocket.CONNECTING;
    this.onopen = null;
    this.onmessage = null;
    this.onclose = null;
    this.onerror = null;
    this.sentMessages = [];
    this.closeCalled = false;
  }

  send(data: string | ArrayBuffer | Blob | ArrayBufferView): void {
    this.sentMessages.push(data);
  }

  close(code?: number, reason?: string): void {
    this.closeCalled = true;
    this.closeCode = code;
    this.closeReason = reason;
    this.readyState = MockWebSocket.CLOSED;
    if (this.onclose) {
      setTimeout(() => {
        const event = new CloseEvent('close', { code, reason });
        this.onclose(event);
      }, 0);
    }
  }

  // 模拟连接打开
  simulateOpen(): void {
    this.readyState = MockWebSocket.OPEN;
    if (this.onopen) {
      setTimeout(() => {
        this.onopen(new Event('open'));
      }, 0);
    }
  }

  // 模拟收到消息
  simulateMessage(data: any): void {
    if (this.onmessage) {
      setTimeout(() => {
        const event = new MessageEvent('message', { data: JSON.stringify(data) });
        this.onmessage(event);
      }, 0);
    }
  }

  // 模拟错误
  simulateError(): void {
    if (this.onerror) {
      setTimeout(() => {
        this.onerror(new Event('error'));
      }, 0);
    }
  }
}

// 全局替换 WebSocket
Object.defineProperty(global, 'WebSocket', {
  value: MockWebSocket,
  writable: true
});

// 模拟 console.log 和 console.error
jest.spyOn(console, 'log').mockImplementation(() => {});
jest.spyOn(console, 'error').mockImplementation(() => {});
jest.spyOn(console, 'warn').mockImplementation(() => {});

// 模拟 setTimeout 和 clearTimeout
jest.useFakeTimers();

// 确保我们的 MockWebSocket 类型正确
const MockWebSocketTyped = WebSocket as unknown as typeof MockWebSocket;

describe('WebSocketClient测试', () => {
  let wsClient: WebSocketClient;
  let mockWs: MockWebSocket;
  const config: WebSocketConfig = {
    url: 'ws://test-server.com',
    reconnect: true,
    reconnectInterval: 1000,
    maxReconnectAttempts: 3
  };

  beforeEach(() => {
    jest.clearAllMocks();
    // 重置 MockWebSocket 实例创建
    (global as any).WebSocket = jest.fn(() => {
      mockWs = new MockWebSocketTyped(config.url, config.protocols);
      return mockWs;
    });
    (global as any).WebSocket.CONNECTING = MockWebSocket.CONNECTING;
    (global as any).WebSocket.OPEN = MockWebSocket.OPEN;
    (global as any).WebSocket.CLOSING = MockWebSocket.CLOSING;
    (global as any).WebSocket.CLOSED = MockWebSocket.CLOSED;
    
    wsClient = new WebSocketClient(config);
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  test('创建WebSocketClient实例', () => {
    expect(wsClient).toBeInstanceOf(WebSocketClient);
  });

  test('通过工厂函数创建WebSocketClient实例', () => {
    const client = createWebSocketClient(config);
    expect(client).toBeInstanceOf(WebSocketClient);
  });

  test('连接WebSocket服务器', () => {
    wsClient.connect();
    expect(global.WebSocket).toHaveBeenCalledWith(config.url, config.protocols);
  });

  test('连接打开时触发connect事件', async () => {
    const connectHandler = jest.fn();
    wsClient.on('connect', connectHandler);
    
    wsClient.connect();
    mockWs.simulateOpen();
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(connectHandler).toHaveBeenCalledWith(new Event('open'));
  });

  test('发送消息成功', () => {
    wsClient.connect();
    mockWs.simulateOpen();
    
    const message = 'test message';
    wsClient.send(message);
    
    expect(mockWs.sentMessages).toContain(message);
  });

  test('未连接时发送消息失败', () => {
    wsClient.send('test message');
    
    expect(mockWs).toBeUndefined();
    expect(console.warn).toHaveBeenCalledWith('WebSocket is not connected, message not sent');
  });

  test('订阅并接收特定类型消息', async () => {
    const messageHandler = jest.fn();
    wsClient.on('message_type', messageHandler);
    
    wsClient.connect();
    mockWs.simulateOpen();
    
    const testMessage = { type: 'message_type', content: 'test content' };
    mockWs.simulateMessage(testMessage);
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(messageHandler).toHaveBeenCalledWith(testMessage);
  });

  test('订阅并接收通用消息事件', async () => {
    const genericHandler = jest.fn();
    wsClient.on('message', genericHandler);
    
    wsClient.connect();
    mockWs.simulateOpen();
    
    const testMessage = { type: 'message_type', content: 'test content' };
    mockWs.simulateMessage(testMessage);
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(genericHandler).toHaveBeenCalledWith(testMessage);
  });

  test('取消订阅特定处理函数', async () => {
    const handler1 = jest.fn();
    const handler2 = jest.fn();
    
    wsClient.on('test_event', handler1);
    wsClient.on('test_event', handler2);
    wsClient.off('test_event', handler1);
    
    wsClient.connect();
    mockWs.simulateOpen();
    
    const testMessage = { type: 'test_event', content: 'test' };
    mockWs.simulateMessage(testMessage);
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).toHaveBeenCalledWith(testMessage);
  });

  test('取消订阅所有处理函数', async () => {
    const handler1 = jest.fn();
    const handler2 = jest.fn();
    
    wsClient.on('test_event', handler1);
    wsClient.on('test_event', handler2);
    wsClient.off('test_event');
    
    wsClient.connect();
    mockWs.simulateOpen();
    
    const testMessage = { type: 'test_event', content: 'test' };
    mockWs.simulateMessage(testMessage);
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(handler1).not.toHaveBeenCalled();
    expect(handler2).not.toHaveBeenCalled();
  });

  test('断开连接', () => {
    wsClient.connect();
    mockWs.simulateOpen();
    
    wsClient.disconnect();
    
    expect(mockWs.closeCalled).toBe(true);
  });

  test('连接关闭时触发disconnect事件', async () => {
    const disconnectHandler = jest.fn();
    wsClient.on('disconnect', disconnectHandler);
    
    wsClient.connect();
    mockWs.simulateOpen();
    mockWs.close(1000, 'Normal closure');
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(disconnectHandler).toHaveBeenCalledWith(expect.any(CloseEvent));
  });

  test('自动重连功能', () => {
    (global as any).WebSocket = jest.fn(() => {
      const mock = new MockWebSocketTyped(config.url);
      // 模拟连接失败
      setTimeout(() => {
        if (mock.onclose) {
          mock.onclose(new CloseEvent('close', { code: 1006 }));
        }
      }, 10);
      return mock;
    });
    
    wsClient.connect();
    
    // 快进时间到第一次重连尝试
    jest.advanceTimersByTime(config.reconnectInterval!);
    
    expect(global.WebSocket).toHaveBeenCalledTimes(2); // 初始连接 + 第一次重连
  });

  test('达到最大重连尝试次数后停止重连', () => {
    (global as any).WebSocket = jest.fn(() => {
      const mock = new MockWebSocketTyped(config.url);
      // 模拟连接失败
      setTimeout(() => {
        if (mock.onclose) {
          mock.onclose(new CloseEvent('close', { code: 1006 }));
        }
      }, 10);
      return mock;
    });
    
    const reconnectFailedHandler = jest.fn();
    wsClient.on('reconnect_failed', reconnectFailedHandler);
    
    wsClient.connect();
    
    // 快进时间超过最大重连次数
    for (let i = 0; i <= config.maxReconnectAttempts!; i++) {
      jest.advanceTimersByTime(config.reconnectInterval!);
    }
    
    expect(global.WebSocket).toHaveBeenCalledTimes(config.maxReconnectAttempts! + 1);
    expect(reconnectFailedHandler).toHaveBeenCalled();
  });

  test('处理连接错误', async () => {
    const errorHandler = jest.fn();
    wsClient.on('error', errorHandler);
    
    wsClient.connect();
    mockWs.simulateError();
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(errorHandler).toHaveBeenCalledWith(expect.any(Event));
  });

  test('禁用重连功能', () => {
    const noReconnectConfig: WebSocketConfig = {
      ...config,
      reconnect: false
    };
    
    (global as any).WebSocket = jest.fn(() => {
      const mock = new MockWebSocketTyped(noReconnectConfig.url);
      // 模拟连接失败
      setTimeout(() => {
        if (mock.onclose) {
          mock.onclose(new CloseEvent('close', { code: 1006 }));
        }
      }, 10);
      return mock;
    });
    
    const noReconnectClient = new WebSocketClient(noReconnectConfig);
    noReconnectClient.connect();
    
    // 快进时间应该不会触发重连
    jest.advanceTimersByTime(config.reconnectInterval!);
    
    expect(global.WebSocket).toHaveBeenCalledTimes(1);
  });

  test('处理非JSON格式消息', async () => {
    const messageHandler = jest.fn();
    wsClient.on('message', messageHandler);
    
    wsClient.connect();
    mockWs.simulateOpen();
    
    // 模拟非JSON消息（这里我们修改MockWebSocket的行为）
    const originalOnmessage = mockWs.onmessage;
    mockWs.onmessage = (event: any) => {
      // 传递非JSON字符串
      const nonJsonEvent = { data: 'non-json-message' };
      if (originalOnmessage) originalOnmessage.call(mockWs, nonJsonEvent);
    };
    
    // 触发消息事件
    if (mockWs.onmessage) {
      mockWs.onmessage({ data: 'non-json-message' });
    }
    
    await new Promise(resolve => setTimeout(resolve, 10));
    
    expect(messageHandler).toHaveBeenCalledWith('non-json-message');
  });
});