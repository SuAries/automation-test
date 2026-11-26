# Automation Test Skill

**AI 驱动的通用 Web 自动化测试技能**





基于 AI + Chrome DevTools MCP + Playwright，实现项目全量分析、真实功能探索、自动化测试用例生成、E2E 与 API 混合测试、多端多角色业务联动、问题定位及可选自动修复。

不限制业务项目的开发语言、技术栈、应用端数量及角色数量。

**一个配置文件、一个技能入口、完整自动化测试流程。**

## ✨ 核心功能

- AI 全量项目分析
- Chrome DevTools MCP 真实页面及接口探索
- Playwright E2E 自动化测试
- API 接口自动化测试
- 多端、多角色业务联动测试
- 角色权限与数据权限测试
- 完整业务流程及数据一致性测试
- 自动生成项目专属测试用例
- UI 视觉回归及兼容性测试
- 基础性能及安全测试
- 自动生成测试报告及 BUG 清单
- 可选 AI 自动修复
- 持续自动化回归测试

## 🚀 快速开始

### 1. 安装技能

在需要测试的项目根目录执行：

```
pnpm dlx skills add SuAries/automation-test
```

如果希望所有项目均可使用，支持全局安装：

```
pnpm dlx skills add SuAries/automation-test -g
```

### 2. 配置项目

下载配置模板：

[**TEST-CONFIG.md**](https://raw.githubusercontent.com/SuAries/automation-test/main/skills/automation-test/assets/TEST-CONFIG.md)

将其保存到需要测试的项目根目录：

```
your-project/
├── TEST-CONFIG.md
├── src/
└── ...
```

填写配置前，请在项目根目录的 `.gitignore` 中添加：

```
/TEST-CONFIG.md
```

确认配置文件未被 Git 跟踪后，再填写真实账号、密码等信息。

配置内容包括：

- 项目名称及访问地址
- 角色登录账号及密码
- 后端 API 地址
- 测试范围
- 测试浏览器
- AI 自动修复开关
- 数据库配置（可选）
- AI 服务配置（可选）
- 第三方服务配置（可选）
- 特殊业务规则（可选）

只需要维护这一个中文 Markdown 配置文件。

无需 JSON、YAML、.env 或额外的配置工具。

### 3. 开始测试

在 AI 编程工具中打开需要测试的项目，调用 `automation-test` 技能。

| AI 工具      | 调用方式                  |
| ------------ | ------------------------- |
| Codex        | `$automation-test`        |
| Cursor       | `/automation-test`        |
| Antigravity  | `/automation-test`        |
| Claude Code  | `/automation-test`        |
| 其他 AI 工具 | 选择 automation-test 技能 |

快捷入口取决于客户端版本。如果无法通过快捷指令调用，可以直接输入：

```
使用 automation-test 技能测试当前项目。
```

AI 自动读取根目录下的 TEST-CONFIG.md，并按照配置执行测试。

无需重复输入 Prompt，无需交互式配置。

## 🔄 自动化测试流程

```
flowchart TD
    A[读取项目配置] --> B[启动现有项目]
    B --> C[AI 全量分析项目]
    C --> D[Chrome DevTools MCP 功能探索]
    D --> E[生成或更新 Playwright 测试工程]
    E --> F[执行 E2E 与 API 自动化测试]
    F --> G[生成统一测试报告]
    G --> H{是否开启自动修复}
    H -->|否| I[输出 BUG 清单及修复建议]
    H -->|是| J[AI 自动修复]
    J --> K[回归测试]
    K --> L{是否满足验收标准}
    L -->|是| M[最终测试报告]
    L -->|否且未达到修复上限| J
    L -->|达到上限或存在阻塞| N[输出剩余问题及报告]
    I --> M
    N --> M
```

## 🧪 测试范围

| 测试类型       | 测试内容                             |
| -------------- | ------------------------------------ |
| E2E 测试       | 页面、路由、菜单、表单、功能及交互   |
| API 测试       | 接口参数、响应、契约及业务数据       |
| 业务流程测试   | 完整业务生命周期及状态流转           |
| 多端联动测试   | 不同应用端之间的业务协作             |
| 多角色联动测试 | 不同角色之间的完整业务流程           |
| 权限测试       | 登录认证、角色权限、数据权限及越权   |
| 数据一致性测试 | UI、API 及可验证的持久化数据         |
| 异常测试       | 边界值、异常参数、网络异常及恢复     |
| 并发测试       | 有限并发、重复提交、幂等性及数据竞争 |
| UI 测试        | 页面布局、响应式设计及视觉回归       |
| 兼容性测试     | Chromium、Firefox、WebKit            |
| 性能测试       | 页面加载及 API 基础性能              |
| 安全测试       | 基础鉴权及权限安全验证               |
| 集成测试       | WebSocket、SSE、第三方服务及 AI 服务 |
| 回归测试       | 已有功能及历史缺陷回归验证           |

根据实际项目自动识别适用的测试内容，不强制要求项目存在多个应用端或多个角色。

## ⚙️ 测试配置

通过 TEST-CONFIG.md 选择测试范围。

| 测试范围 | 说明                         |
| -------- | ---------------------------- |
| 全量测试 | 完整七阶段自动化测试流程     |
| 回归测试 | 复用已有测试用例进行回归测试 |
| API 测试 | 专项接口自动化测试           |
| E2E 测试 | 页面、功能及业务联动测试     |

### AI 自动修复

```
是否自动修复：否
最大修复轮次：3
```

| 配置       | 执行行为                                     |
| ---------- | -------------------------------------------- |
| 否（默认） | 全面测试、问题定位、修复建议，不修改业务代码 |
| 是         | 修复已确认的业务缺陷，并持续执行回归测试     |

自动修复默认关闭，必须由用户提前配置授权。

## 📂 测试工程

首次测试时，AI 根据项目实际情况自动创建独立的 Playwright 测试工程。

```
your-project/
├── TEST-CONFIG.md
├── automation/
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── playwright.config.ts
│   ├── tests/
│   └── reports/
└── ...
```

- 测试工程与业务代码分离。
- 统一使用 pnpm 管理测试依赖。
- 不限制原有业务项目的开发语言。
- 不强制创建无实际用途的文件或目录。
- 已有测试工程自动复用及增量维护。

## 📊 测试报告

测试完成后，在 automation/reports/ 中生成测试结果及执行证据。

报告包含：

- 测试结果及通过率
- 功能及接口覆盖矩阵
- 角色权限测试结果
- 多端多角色联动测试结果
- BUG 清单及严重程度
- 问题复现步骤及源码定位
- 失败截图、Trace 及必要的网络日志
- 性能问题及优化建议
- 未覆盖功能及阻塞项
- 自动修复及回归测试记录（开启时）

所有结果以实际执行为准，不将未执行、未覆盖或阻塞的功能标记为通过。

## ♻️ 持续测试

新增或修改业务功能后，再次调用 automation-test 技能即可。

AI 优先复用已有测试工程，增量更新测试用例，避免重复建设。

测试工程生成完成后，也支持脱离 AI 直接执行：

```
cd automation

pnpm exec playwright test
```

打开 Playwright 可视化测试界面：

```
pnpm exec playwright test --ui
```

普通 Playwright 测试命令仅执行已有测试用例，不会调用 AI 自动修复业务代码。

## 📋 环境要求

- 支持 Agent Skills 的 AI 编程工具
- Node.js（满足 Skills CLI 与 Playwright 的版本要求）
- pnpm
- Git（推荐）
- Chrome DevTools MCP（完整 Web 功能探索需要）

Chrome DevTools MCP 安装及配置：

https://github.com/ChromeDevTools/chrome-devtools-mcp

Playwright 依赖及浏览器由 AI 根据实际项目按需安装。

## 🔒 安全说明

- 仅测试本地环境或明确授权的独立测试环境。
- 自动修复默认关闭。
- 不擅自修改用户配置。
- 不上传测试账号、密码、Token、API Key 及敏感业务数据。
- 不执行未经授权的生产环境操作。
- 不擅自提交、推送或发布业务代码。
- 不通过降低断言标准掩盖真实缺陷。

Playwright 主要适用于 Web 和 HTTP API 测试，原生 App UI、专业压力测试及深度安全扫描需要其他工具补充。

## 📦 更新技能

```
pnpm dlx skills update
```

技能更新不会覆盖用户项目根目录中的 TEST-CONFIG.md。

## 🛠️ 技术栈

| 技术                | 用途                         |
| ------------------- | ---------------------------- |
| Agent Skills        | AI 技能分发与执行            |
| AI Agent            | 项目分析、用例生成及可选修复 |
| Chrome DevTools MCP | 真实页面探索及接口采集       |
| Playwright          | 自动化测试执行               |
| TypeScript          | 独立测试工程开发             |
| pnpm                | 测试依赖管理                 |
| Markdown            | 用户配置及测试规范           |

## 🤝 Contributing

欢迎提交 Issue、Pull Request、功能建议及问题反馈。

GitHub：https://github.com/SuAries/automation-test

## 📄 License

[MIT License](LICENSE)

**Automation Test Skill — One Config, One Skill, Complete Automated Testing.**
