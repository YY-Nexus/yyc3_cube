// WebSocket Core 模块入口文件

// 定义 WebSocket 配置接口
export interface WebSocketConfig {
  url: string;
  protocols?: string | string[];
  reconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

// WebSocket 客户端类
export class WebSocketClient {
  private config: WebSocketConfig;
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private reconnectTimer: any = null; // 替换 NodeJS.Timeout 类型
  private messageHandlers: Map<string, ((data: any) => void)[]> = new Map();

  constructor(config: WebSocketConfig) {
    this.config = {
      ...config,
      reconnect: config.reconnect ?? true,
      reconnectInterval: config.reconnectInterval ?? 1000,
      maxReconnectAttempts: config.maxReconnectAttempts ?? 5,
    };
  }

  // 连接到 WebSocket 服务器
  connect(): void {
    try {
      this.ws = new WebSocket(this.config.url, this.config.protocols);
      
      this.ws.onopen = this.handleOpen.bind(this);
      this.ws.onmessage = this.handleMessage.bind(this);
      this.ws.onclose = this.handleClose.bind(this);
      this.ws.onerror = this.handleError.bind(this);
    } catch (error) {
      console.error('WebSocket connection error:', error);
      this.handleReconnect();
    }
  }

  // 发送消息
  send(message: string | ArrayBuffer | Blob | ArrayBufferView): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(message);
    } else {
      console.warn('WebSocket is not connected, message not sent');
    }
  }

  // 订阅消息类型
  on(event: string, handler: (data: any) => void): void {
    if (!this.messageHandlers.has(event)) {
      this.messageHandlers.set(event, []);
    }
    this.messageHandlers.get(event)?.push(handler);
  }

  // 取消订阅消息类型
  off(event: string, handler?: (data: any) => void): void {
    if (!this.messageHandlers.has(event)) return;
    
    if (handler) {
      // 移除特定的处理函数
      const handlers = this.messageHandlers.get(event);
      if (handlers) {
        const index = handlers.indexOf(handler);
        if (index > -1) {
          handlers.splice(index, 1);
        }
      }
    } else {
      // 移除所有处理函数
      this.messageHandlers.delete(event);
    }
  }

  // 断开连接
  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    
    // 清空所有处理器
    this.messageHandlers.clear();
  }

  // 处理连接打开
  private handleOpen(event: Event): void {
    console.log('WebSocket connection established');
    this.reconnectAttempts = 0;
    
    // 触发连接打开事件
    this.emit('connect', event);
  }

  // 处理接收到的消息
  private handleMessage(event: MessageEvent): void {
    try {
      // 尝试解析 JSON 消息
      const data = JSON.parse(event.data);
      
      // 如果消息包含 type 字段，则根据类型分发
      if (data.type && this.messageHandlers.has(data.type)) {
        const handlers = this.messageHandlers.get(data.type);
        if (handlers) {
          handlers.forEach(handler => handler(data));
        }
      }
      
      // 同时触发通用消息事件
      this.emit('message', data);
    } catch (error) {
      // 处理非 JSON 格式消息
      console.log('Received non-JSON message:', event.data);
      this.emit('message', event.data);
    }
  }

  // 处理连接关闭
  private handleClose(event: CloseEvent): void {
    console.log(`WebSocket connection closed: ${event.code} - ${event.reason}`);
    this.ws = null;
    
    // 触发连接关闭事件
    this.emit('disconnect', event);
    
    // 处理重连
    this.handleReconnect();
  }

  // 处理连接错误
  private handleError(event: Event): void {
    console.error('WebSocket error:', event);
    this.emit('error', event);
  }

  // 处理重连逻辑
  private handleReconnect(): void {
    if (!this.config.reconnect) return;
    
    const maxAttempts = this.config.maxReconnectAttempts || 5;
    const interval = this.config.reconnectInterval || 1000;
    
    if (this.reconnectAttempts < maxAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${maxAttempts})...`);
      
      this.reconnectTimer = setTimeout(() => {
        console.log('Reconnecting to WebSocket server...');
        this.connect();
      }, interval);
    } else {
      console.error('Max reconnection attempts reached');
      this.emit('reconnect_failed');
    }
  }

  // 触发事件
  private emit(event: string, data?: any): void {
    if (this.messageHandlers.has(event)) {
      const handlers = this.messageHandlers.get(event);
      if (handlers) {
        handlers.forEach(handler => handler(data));
      }
    }
  }
}

// 创建 WebSocket 客户端实例的工厂函数
export function createWebSocketClient(config: WebSocketConfig): WebSocketClient {
  const client = new WebSocketClient(config);
  return client;
}