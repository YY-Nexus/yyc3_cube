# YYC3 Cube 发包指南

本指南详细说明如何在 YYC3 Cube 项目中发布 npm 包。

## 项目包结构

项目使用 monorepo 结构管理多个包，主要发布的包位于 `packages/` 目录下：

- `@yyc3_cube/ai-analysis` - AI 分析相关功能
- `@yyc3_cube/design-system` - 设计系统组件库
- `@yyc3_cube/redis-cache` - Redis 缓存功能
- `@yyc3_cube/websocket-core` - WebSocket 核心功能

## GitHub 仓库链接

GitHub: [https://github.com/YY-Nexus/yyc3_cube.git](https://github.com/YY-Nexus/yyc3_cube.git)

## 发布顺序说明

**建议发布流程顺序为：先推送仓库代码，再发布 npm 包。**

原因如下：
1. 确保代码变更已备份到远程仓库，避免发布后代码丢失
2. 便于追踪已发布版本对应的代码状态
3. 自动化发布流程（通过标签触发）要求代码已推送至仓库

对于手动发布流程，推荐步骤：
1. 完成代码开发和测试
2. 提交代码变更到本地仓库
3. 推送到远程仓库
4. 更新版本号
5. 构建包
6. 发布到 npm
7. 为发布的版本创建对应的标签并推送

对于自动化发布流程，步骤：
1. 完成代码开发和测试
2. 提交代码变更到本地仓库
3. 推送到远程仓库
4. 创建特定格式的标签（如 design-system-v0.0.2）并推送
5. GitHub Actions 自动触发构建和发布流程

## 初始化链接仓库与初次推送

### 完整步骤指南

如果你需要将本地项目**首次连接并推送到远程仓库**，请按照以下详细步骤执行：

1. **初始化 git 仓库**（如果尚未初始化）

```bash
# 在项目根目录执行
git init
```

2. **添加项目文件到暂存区**

```bash
# 添加所有文件到暂存区
git add .

# 或者添加特定文件
git add package.json src/ docs/
```

3. **创建首次提交**

```bash
git commit -m "Initial commit: YYC3 Cube project setup"
```

4. **添加远程仓库地址**

```bash
git remote add origin https://github.com/YY-Nexus/yyc_cube.git
```

5. **设置默认分支名称**（通常为 main 或 master）

```bash
git branch -M main
```

6. **强制推送首次提交**（注意：仅在首次推送且远程仓库为空时使用）

```bash
git push -u origin main --force
```

### 注意事项

- 首次推送时，如果远程仓库已有内容（如 README.md、.gitignore 等初始化文件），可能需要先执行 `git pull origin main --allow-unrelated-histories` 来合并历史，然后再推送
- `--force` 参数仅在确认需要覆盖远程仓库内容时使用，谨慎操作
- **确保 `.gitignore` 文件已正确配置**，这是保证仓库清洁的重要步骤

### .gitignore 文件说明

当前项目的 `.gitignore` 文件已经包含了全面的配置，自动忽略以下类型的文件和目录：

- **依赖文件**：`node_modules`、`.pnp` 等
- **构建产物**：`build`、`dist`、`.next` 等
- **测试覆盖率**：`coverage`、`.nyc_output` 等
- **临时文件**：`*.tmp`、`*.temp`、`.cache` 等
- **编辑器配置**：`.vscode/*`（除了 extensions.json）、`.idea`、`.DS_Store` 等
- **环境变量文件**：`.env` 及其变体
- **日志文件**：`*.log` 等
- **TypeScript 构建信息**：`*.tsbuildinfo`

这个配置确保了只有源代码和必要的配置文件会被提交到仓库，避免了不必要的大文件和敏感信息的提交。

### 常见问题解决

1. **权限错误**：如果推送时遇到权限问题，请确保你已获得仓库的推送权限，并检查 GitHub 凭据是否正确

2. **分支不匹配**：如果本地分支名与远程默认分支名不一致，可以使用 `git branch -m old-branch-name new-branch-name` 重命名本地分支

3. **合并冲突**：如果 pull 时遇到合并冲突，需要手动解决冲突文件中的差异，然后重新提交

## 发布前准备

### 1. 修改包的可见性

所有包已设置为公开（`"private": false`），可以直接发布。

### 2. 配置 npm 认证

确保已登录 npm 账号且具有发布权限：

```bash
npm login
```

## 手动发布流程

### 1. 构建特定包

```bash
# 构建单个包
npm run build --workspace=@yyc3_cube/design-system

# 或构建所有包
npm run build
```

### 2. 更新版本号

遵循语义化版本控制（SemVer）规则更新版本号：

```bash
# 在特定包目录下
cd packages/design-system
npm version patch  # 修复 bug，不改变功能
# 或
npm version minor  # 增加新功能，向下兼容
# 或
npm version major  # 大版本更新，可能不兼容旧版本
```

### 3. 发布包

```bash
# 在根目录下发布特定包
npm publish --workspace=@yyc3_cube/design-system --access public

# 或在包目录下直接发布
cd packages/design-system
npm publish --access public
```

## 自动化发布流程

项目已配置 GitHub Actions 自动发布流程，位于 `.github/workflows/publish.yml`。

### 触发自动发布

自动发布通过推送特定格式的标签触发：

1. 为要发布的包创建新版本标签

```bash
# 格式：包名-v版本号
# 例如：
git tag design-system-v1.0.0
# 或
git tag ai-analysis-v1.0.0
```

2. 推送标签到远程仓库

```bash
git push origin design-system-v1.0.0
```

### 自动化流程说明

当推送标签后，GitHub Actions 会执行以下步骤：

1. 检出代码
2. 设置 Node.js 环境
3. 安装依赖
4. 运行 lint 检查
5. 运行测试
6. 从标签名中提取包名
7. 构建指定的包
8. 使用 `npm publish` 发布包（设置为公开访问）

## 版本管理建议

1. **语义化版本控制**：严格遵循 MAJOR.MINOR.PATCH 格式
   - MAJOR: 不兼容的 API 更改
   - MINOR: 向下兼容的功能性新增
   - PATCH: 向下兼容的问题修正

2. **版本号一致性**：尽量保持相关包版本号的一致性

3. **更新日志**：发布新版本时，建议更新对应包的 CHANGELOG.md 文件

## 常见问题排查

### 发布失败

1. **权限问题**：确保 npm 账号已登录且具有发布权限
2. **包名冲突**：确保包名在 npm 注册表中是唯一的
3. **版本号重复**：同一个版本号不能重复发布
4. **构建问题**：确保构建输出目录（通常是 dist/）包含所有必要文件

### GitHub Actions 相关

1. **NPM_TOKEN 配置**：确保 GitHub 仓库的 Secrets 中已配置有效的 NPM_TOKEN
2. **标签格式**：确保标签格式符合 `包名-v版本号` 的要求
3. **工作流状态**：查看 GitHub Actions 运行日志了解详细错误信息

## 其他注意事项

- 发布前确保所有测试通过
- 发布后建议创建 GitHub Release 记录版本变更
- 考虑使用 lerna 或 changesets 等工具管理复杂的版本发布流程