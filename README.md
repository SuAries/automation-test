# Automation Test Skill

**AI 驱动的通用 Web 自动化测试技能**





基于 AI 和 Playwright 实现项目全量分析、真实功能探索、用例生成、E2E 与 API 测试、多端多角色业务联动、问题定位及可选自动修复。接入 Chrome DevTools MCP 后，可获取更多浏览器诊断证据。

不限制业务项目的开发语言、技术栈、应用端数量及角色数量。

**一个配置文件、一个技能入口、完整自动化测试流程。**

## ✨ 核心功能

- AI 全量项目分析
- 浏览器页面及接口探索，支持 Chrome DevTools MCP 和 Playwright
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

### 2. 首次调用技能

在 AI 编程工具中打开需要测试的项目，调用 `automation-test` 技能。

| AI 工具 | 调用方式 |
| ------- | -------- |
| Codex   | `$automation-test` 或技能选择器 |
| Cursor、Antigravity、Claude Code 等 | 选择已安装技能，或使用客户端提供的 `/automation-test` 入口 |

也可以直接输入“使用 automation-test 技能测试当前项目”。

缺少 `TEST-CONFIG.md` 时，技能会把随附的空白模板复制到业务项目根目录，等待你填写后再执行测试。已有配置会直接进入校验。也支持手动保存 [TEST-CONFIG.md 模板](https://raw.githubusercontent.com/SuAries/automation-test/main/skills/automation-test/assets/TEST-CONFIG.md)。

### 3. 填写配置并运行

在 Git 项目中，填写配置前确保文件已被忽略且未被跟踪。可以在业务项目根目录的 `.gitignore` 中添加这一行。

```
/TEST-CONFIG.md
```

填写测试访问地址、所需角色和账号，以及适用的测试范围。纯 API 项目可以只填写后端 API 地址。配置中的数据库、AI 服务、第三方服务和特殊业务规则可按需填写。

填写后再次调用同一技能。项目测试配置只需维护这一个 Markdown 文件。

## 🔄 自动化测试流程

```mermaid
flowchart TD
<<<<<<< HEAD
    A[调用技能] --> B{根目录有配置}
    B -->|否| C[创建模板并等待填写]
    B -->|是| D[校验配置并全量分析本地源码]
    D --> E[生成 project-inventory.md]
    E --> F[启动项目并运行时探索补全]
    F --> G[生成结构化测试用例到指定文件夹]
    G --> H{仅生成用例不执行?}
    H -->|是| P[交付分析清单与测试用例]
    H -->|否| I[搭建/更新 Playwright 工程并脚本化]
    I --> J[执行适用测试并生成报告]
    J --> K{是否开启自动修复}
    K -->|否| L[输出问题和修复建议]
    K -->|是| M[修复已确认缺陷并回归]
    M --> N{还有可修复问题且未达上限}
    N -->|是| M
    N -->|否| O[输出最终报告]
    L --> O
||||||| 59b4d73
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
=======
    A[调用技能] --> B{根目录有配置}
    B -->|否| C[创建模板并等待填写]
    B -->|是| D[校验配置并启动项目]
    D --> E[分析源码与测试范围]
    E --> F{需要浏览器探索}
    F -->|是| G{MCP 可用}
    G -->|是| H[使用 Chrome DevTools MCP]
    G -->|否| I[使用 Playwright 探索]
    F -->|否| J[生成或更新 Playwright 用例]
    H --> J
    I --> J
    J --> K[执行适用测试并生成报告]
    K --> L{是否开启自动修复}
    L -->|否| M[输出问题和修复建议]
    L -->|是| N[修复已确认缺陷并回归]
    N --> O{还有可修复问题且未达上限}
    O -->|是| N
    O -->|否| P[输出最终报告]
    M --> P
>>>>>>> 588ed3c687525b7a0a8bf0afbabab350366d9c7e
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

通过 `TEST-CONFIG.md` 选择测试范围、测试用例目录及执行模式（无论哪种测试范围，都会先完成对应源码分析与用例生成落盘）：

| 配置项 | 说明 |
| ------ | ---- |
| 测试范围 | `全量测试`（七阶段完整流程）、`回归测试`、`API 测试`、`E2E 测试` |
| 测试用例目录 | 默认 `automation/test-cases`，可自定义为项目内其他相对目录 |
| 仅生成用例不执行 | 默认 `否`；设为 `是` 时仅完成源码分析与用例生成落盘 |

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
│   ├── analysis/
│   │   └── project-inventory.md   # 本地项目全量分析清单
│   ├── test-cases/                # 指定测试用例文件夹（可自定义）
│   │   ├── INDEX.md               # 用例总览与覆盖核对门禁
│   │   └── <module>.md            # 按模块拆分的结构化测试用例
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── playwright.config.ts
│   ├── tests/                     # Playwright 自动化测试脚本
│   └── reports/                   # 测试执行报告与证据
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
- 实际使用的探索工具、证据及未采集的诊断项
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
- Playwright 浏览器（Web 测试需要，按选定浏览器安装）

## Chrome DevTools MCP

Chrome DevTools MCP 是可选的 Web 探索能力。技能在需要探索网页时检查当前客户端能否调用 MCP。缺少工具、连接失败或 Chrome 启动失败时，使用 Playwright 继续执行可用的浏览器测试和 API 测试。报告会列出实际覆盖和未采集的 DevTools 诊断项。纯 API 测试可以直接运行。

需要 DevTools 诊断时，在当前 AI 客户端接入该 MCP。使用 Codex CLI 时可以执行以下命令。

```bash
codex mcp add chrome-devtools -- npx -y chrome-devtools-mcp@latest --isolated --no-usage-statistics --performance-crux=false
```

配置完成后，在已加载 MCP 的会话中再次调用 `automation-test`。命令使用临时 Chrome 配置，并关闭 MCP 使用统计和性能追踪 URL 的 CrUX 查询。其他客户端的接入方式及系统要求见 [官方客户端配置](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/client-configurations.md)和 [Chrome DevTools MCP 说明](https://github.com/ChromeDevTools/chrome-devtools-mcp#requirements)。

## 🔒 安全说明

- 仅测试本地环境或明确授权的独立测试环境。
- 自动修复默认关闭。
- 配置模板仅在根目录缺少 `TEST-CONFIG.md` 时创建。已有配置只读校验。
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
| Chrome DevTools MCP | 可选的浏览器探索和诊断证据   |
| Playwright          | 浏览器探索及 E2E、API 测试   |
| TypeScript          | 独立测试工程开发             |
| pnpm                | 测试依赖管理                 |
| Markdown            | 用户配置及测试规范           |

## 🤝 Contributing

欢迎提交 Issue、Pull Request、功能建议及问题反馈。

GitHub：https://github.com/SuAries/automation-test

## 📄 License

[MIT License](LICENSE)

**Automation Test Skill — One Config, One Skill, Complete Automated Testing.**
