# @yyc3/design-system
# YYC3 Cube

<div align="center">
  <img src="public/logo.svg" alt="YYC3 Cube Logo" width="120" />
  <h1>YYC3 Cube</h1>
  <p>企业级前端组件库与微服务套件</p>

  <div>
    <img src="https://img.shields.io/badge/version-0.0.1-blue.svg" alt="Version" />
    <img src="https://img.shields.io/badge/build-passing-green.svg" alt="Build Status" />
    <img src="https://img.shields.io/badge/tests-passing-green.svg" alt="Test Status" />
    <img src="https://img.shields.io/badge/license-MIT-yellow.svg" alt="License" />
  </div>

  <p>支持主题切换、语义化变体、完整的测试覆盖与文档系统</p>
</div>

## 🌟 项目简介

YYC3 Cube 是一套企业级前端解决方案，包含以下核心模块：
- **Design System**: 现代化UI组件库
- **AI Analysis**: 人工智能分析工具
- **Redis Cache**: 高性能缓存管理
- **WebSocket Core**: 实时通信解决方案

## 🚀 快速开始

### 安装
```bash
# 安装设计系统组件库
npm install @yyc3_cube/design-system

# 安装其他模块
npm install @yyc3_cube/ai-analysis @yyc3_cube/redis-cache @yyc3_cube/websocket-core
```

### 使用示例
```tsx
import { Button } from '@yyc3_cube/design-system';
import { analyzeData } from '@yyc3_cube/ai-analysis';

function App() {
  return (
    <Button variant="primary" size="md">
      提交
    </Button>
  );
}

// 分析数据示例
const result = await analyzeData({
  dataset: [1, 2, 3, 4, 5],
  options: { model: 'linear' }
});
```

## ✨ 核心特性

### 设计系统核心特性
- **丰富的组件库**：提供Button、Input、Badge等基础组件，以及复杂的布局和数据展示组件
- **主题定制**：支持自定义主题颜色、字体、间距等设计元素
- **语义化变体**：为组件提供多种变体，如primary、secondary、danger等，表达不同的语义
- **响应式设计**：组件自动适配不同屏幕尺寸
- **无障碍支持**：符合WCAG标准，支持键盘导航和屏幕阅读器
- **TypeScript支持**：完整的类型定义，提升开发体验和代码质量

## 📦 核心组件列表

### Design System
- **Button**: 支持多种变体和状态的按钮组件
  - 变体：primary、secondary、outline、ghost、link
  - 尺寸：sm、md、lg、xl
  - 特性：加载状态、禁用状态、点击事件

- **Badge**: 徽章组件，用于显示状态、计数或标签
  - 变体：primary、secondary、success、warning、danger
  - 尺寸：sm、md
  - 用途：标记新内容、显示数量、分类标签

- **Input**: 输入框组件，用于收集用户输入
  - 类型：text、email、password等
  - 特性：占位文本、值绑定、变更事件、禁用状态、错误状态、标签

- 更多组件正在开发中...

## 📚 文档系统

- [设计系统概述](docs/design-system.mdx)
- [AI分析工具](docs/ai-analysis.mdx)
- [Redis缓存管理](docs/redis-cache.mdx)
- [WebSocket通信](docs/websocket-core.mdx)
- [项目概览](docs/overview.mdx)
- [开发路线图](docs/roadmap.mdx)

## 🔧 开发指南

### 环境准备
```bash
# 克隆仓库
git clone https://github.com/your-username/yyc3_cube.git
cd yyc3_cube

# 安装依赖
npm install

# 开发模式
npm run dev

# 构建项目
npm run build

# 运行测试
npm run test
```

### 测试规范

每个组件和功能模块都配有完整的测试覆盖：

```tsx
import { render, screen } from '@testing-library/react';
import { Button } from '@yyc3_cube/design-system';

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });

  it('shows loading spinner', () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});
```

## 🚢 发布流程

项目使用 Turborepo 进行管理，支持按模块发布：

```bash
# 构建指定模块
npm run build --filter=@yyc3_cube/design-system

# 测试指定模块
npm run test --filter=@yyc3_cube/design-system

# 发布指定模块（需NPM权限）
npm publish --filter=@yyc3_cube/design-system --access public
```

## 📱 响应式设计

设计系统的所有组件都支持响应式设计，可以在不同屏幕尺寸上提供良好的用户体验。设计系统提供了`useMediaQuery`钩子，帮助开发者轻松实现响应式布局：

```tsx
import { Button, useMediaQuery } from '@yyc3_cube/design-system';

function ResponsiveButton() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  return (
    <Button size={isMobile ? 'md' : 'lg'}>
      {isMobile ? '确认' : '确认操作'}
    </Button>
  );
}
```

## ⚡ 性能优化建议

使用设计系统时，请注意以下性能优化建议：

- **按需导入**：只导入项目中需要的组件
- **避免不必要的重渲染**：使用React.memo和useCallback优化组件性能
- **合理使用主题**：全局使用ThemeProvider，避免嵌套使用
- **组件复用**：提取公共组件，减少代码重复

## 🎨 Storybook 预览

```bash
# 运行 Storybook
npm run storybook

# 构建 Storybook
npm run build-storybook
```

Storybook 部署至 Vercel 或 Chromatic，提供组件交互式预览与文档。

## 🏗️ CI/CD 流水线

项目使用 GitHub Actions 实现自动测试与发布：
- 代码提交时自动运行测试
- 打标签时自动发布对应版本
- 支持模块独立发布与全量发布

## 🤝 贡献指南

我们欢迎社区贡献：
1. Fork 仓库
2. 创建特性分支
3. 提交更改
4. 推送到远程分支
5. 创建 Pull Request

## 📝 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 仓库链接

GitHub: [https://github.com/YY-Nexus/yyc3_cube.git](https://github.com/YY-Nexus/yyc3_cube.git)

## 📞 联系我们

如有问题或建议，请通过以下方式联系我们：
- GitHub Issues: https://github.com/your-username/yyc3_cube/issues
- Email: admin@0379.email