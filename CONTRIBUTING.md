# 贡献指南

## 👋 欢迎加入 YYC3 Cube 项目

感谢您对 YYC3 Cube 项目的关注和支持！我们非常欢迎社区成员参与项目开发、报告问题、提出建议或改进文档。本指南将帮助您了解如何有效地为项目做出贡献。

## 📋 贡献流程

### 1. 环境准备

在开始贡献前，请确保您的开发环境满足以下要求：

- Node.js 18.0+<br>
- npm 9.0+<br>
- Git
- IDE（推荐 VS Code）

### 2. Fork 和克隆仓库

1. 访问 [YYC3 Cube GitHub 仓库](https://github.com/your-username/yyc_cube) 并点击 "Fork" 按钮
2. 将您的 Fork 克隆到本地：
   ```bash
   git clone https://github.com/YOUR_USERNAME/yyc_cube.git
   cd yyc_cube
   ```
3. 添加原仓库作为上游：
   ```bash
   git remote add upstream https://github.com/your-username/yyc_cube.git
   ```

### 3. 创建分支

从 `main` 分支创建一个新的功能分支：

```bash
# 确保您的 main 分支是最新的
git checkout main
git pull upstream main

# 创建一个新的分支
git checkout -b feature/your-feature-name
# 或修复bug
git checkout -b fix/your-bugfix-name
```

请使用有描述性的分支名称，遵循以下命名约定：
- 功能分支：`feature/简短描述`
- Bug修复分支：`fix/问题描述`
- 文档更新：`docs/更新内容`
- 重构：`refactor/重构部分`

### 4. 安装依赖

```bash
npm install
```

### 5. 开发和测试

1. 进行代码修改
2. 确保您的代码符合项目的编码规范
3. 编写或更新测试用例
4. 运行测试确保所有测试通过：
   ```bash
   npm run test
   ```
5. 检查代码风格：
   ```bash
   npm run lint
   ```
6. 构建项目确保没有构建错误：
   ```bash
   npm run build
   ```

### 6. 提交更改

使用清晰的提交消息描述您的更改：

```bash
git add .
git commit -m "简明扼要的提交信息"
```

提交消息应遵循以下格式：
- 第一行：简短的变更描述（不超过50个字符）
- 空行
- 详细描述（如有必要）

### 7. 推送到远程

将您的更改推送到您的 Fork：

```bash
git push origin feature/your-feature-name
```

### 8. 创建 Pull Request

1. 访问您的 Fork 在 GitHub 上的页面
2. 点击 "Pull request" 按钮
3. 填写 Pull Request 描述，包括：
   - 更改的目的和内容
   - 相关的 Issue（如有）
   - 任何需要审核者注意的事项
4. 点击 "Create pull request"

## 📝 代码规范

为了保持代码库的一致性，请遵循以下规范：

### TypeScript 规范
- 使用 TypeScript 严格模式
- 为所有函数和变量添加类型注解
- 避免使用 `any` 类型
- 使用 `interface` 定义对象结构，`type` 定义联合类型和工具类型

### 格式规范
- 使用 Prettier 格式化代码
- 每行不超过 100 个字符
- 使用 2 个空格进行缩进
- 字符串使用单引号 `'`
- 大括号 `{` 放在行尾
- 控制语句（if/for/while）必须使用大括号

### 命名规范
- 类名：PascalCase
- 函数和变量：camelCase
- 常量：CONSTANT_CASE
- 私有成员：以下划线 `_` 开头
- 文件名：kebab-case

## 🧪 测试指南

我们使用 Vitest 和 Testing Library 进行测试。请为您添加或修改的代码编写测试用例：

- 单元测试：测试独立的函数和组件
- 集成测试：测试组件之间的交互
- E2E 测试：测试完整的用户流程

测试文件应与被测试文件放在同一目录下，命名为 `*.test.ts` 或 `*.spec.ts`。

## 📚 文档指南

良好的文档对于开源项目至关重要。请确保：

- 为新功能和 API 添加详细的文档注释
- 更新相关的文档文件
- 添加使用示例
- 提供清晰的 API 描述和参数说明

## 🐛 报告问题

如果您发现了 bug 或有功能建议，请在 GitHub 上创建一个新的 Issue。创建 Issue 时，请提供：

1. 清晰的标题
2. 详细的描述
3. 复现步骤（对于 bug）
4. 期望的行为
5. 实际的行为
6. 环境信息（操作系统、Node.js 版本、浏览器等）
7. 代码示例或截图（如有）

## 🔍 代码审查

所有的 Pull Request 都将经过代码审查。在审查过程中，请：

- 及时回应审查者的反馈
- 进行必要的修改
- 保持耐心和尊重
- 感谢审查者的时间和建议

## 🎯 行为准则

我们希望 YYC3 Cube 社区是友好、包容和尊重的。请遵循以下行为准则：

- 使用友好和包容的语言
- 尊重不同的观点和经验
- 优雅地接受建设性批评
- 专注于对社区最有利的事情
- 对其他社区成员表示同理心

## 📜 许可协议

通过向 YYC3 Cube 项目贡献代码，您同意您的贡献将在项目的许可协议（MIT License）下发布。

## 🤝 联系我们

如果您有任何问题或需要帮助，可以通过以下方式联系我们：

- GitHub Issues：项目讨论和问题追踪
- 电子邮件：maintainers@yyc3_cube.com
- Discord：加入我们的社区服务器

再次感谢您对 YYC3 Cube 项目的贡献！🎉