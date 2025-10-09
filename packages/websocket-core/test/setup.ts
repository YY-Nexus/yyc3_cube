// 测试环境设置文件
// 可以在这里配置全局测试环境和模拟 WebSocket API

// 使用匿名函数包装，避免全局命名空间污染
(function() {
  // 定义 WebSocket 状态常量
  const WebSocketConstants = {
    CLOSED: 3,
    CLOSING: 2,
    CONNECTING: 0,
    OPEN: 1
  };

  // 定义事件类型
  interface MockEvent {
    type: string;
    [key: string]: any;
  }

  interface MockMessageEvent extends MockEvent {
    data: any;
  }

  interface MockCloseEvent extends MockEvent {
    code: number;
    reason: string;
    wasClean: boolean;
  }

  // 模拟 WebSocket API
  class MockWebSocket {
    readyState = WebSocketConstants.CLOSED;
    url: string;
    protocols?: string | string[];
    
    onopen?: (event: MockEvent) => void;
    onmessage?: (event: MockMessageEvent) => void;
    onclose?: (event: MockCloseEvent) => void;
    onerror?: (event: MockEvent) => void;
    
    constructor(url: string, protocols?: string | string[]) {
      this.url = url;
      this.protocols = protocols;
    }
    
    send(data: any): void {
      // 模拟发送消息
    }
    
    close(): void {
      // 模拟关闭连接
    }
  }

  // 将模拟的 WebSocket 赋值给全局对象
  if (typeof window !== 'undefined') {
    (window as any).WebSocket = MockWebSocket;
  } else if (typeof global !== 'undefined') {
    (global as any).WebSocket = MockWebSocket;
  }
})();