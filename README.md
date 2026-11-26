# Automation Test Skill

**v3.0.0 · AI + Chrome DevTools MCP + Playwright · pnpm · MIT**

A reusable agent skill for testing existing web applications and HTTP APIs. Analyze real code and running behavior, build project-specific E2E/API tests, verify cross-role workflows, report evidence, and optionally fix confirmed defects. No fixed business technology stack, no interactive configuration, and no extra AI commands.

面向已开发完成的 Web 项目和 HTTP API 项目的通用自动化测试技能。一个中文配置文件、一个技能入口、七阶段测试流程；首次按需生成测试工程，后续复用和增量维护。业务自动修复默认关闭。

## 功能 / Features

- AI 全量分析源码、路由、角色、权限、接口、业务流程与覆盖矩阵。
- Chrome DevTools MCP 真实页面探索、网络采集与功能验证。
- Playwright E2E + API、多端多角色联动、数据一致性、异常与回归测试。
- 自动生成独立 TypeScript 测试工程及项目专属用例；仅使用 pnpm 管理测试工程。
- HTML/JSON 测试报告、失败证据、BUG 定位、未覆盖及阻塞记录。
- 用户预先授权时才自动修复，修复轮次有上限，并保留首次报告及回归证据。

## 1. 安装 / Install

前提：支持 Agent Skills 的编码工具，Node.js 22.20+（当前 Skills CLI 要求），pnpm，Git，以及可用的文件、终端和浏览器权限。全量 Web 探索还需要在 AI 客户端预先配置并启用 Chrome DevTools MCP（[官方仓库](https://github.com/ChromeDevTools/chrome-devtools-mcp)）。Playwright 依赖和浏览器按需安装。Skill 本身不是 MCP 服务，也不会安装或授权 MCP。

以下 `SuAries/automation-test` 中的 `SuAries` 为发布者实际 GitHub 用户名或组织名；发布者应在公开发布前替换 README 中的占位符。如果仓库改名，同步替换仓库路径。

从目标业务项目根目录执行（项目级安装）：

```sh
pnpm dlx skills add SuAries/automation-test --skill automation-test
```

可选全局安装（一次安装、多个项目复用）：

```sh
pnpm dlx skills add SuAries/automation-test --skill automation-test -g
```

选择需要的客户端，例如 Codex、Cursor、Antigravity 或 Claude Code。Skills CLI 负责适配其支持的安装路径；不保证每个客户端的快捷指令一致。`pnpm dlx skills list` 可查看项目级技能；全局技能使用 `pnpm dlx skills list -g`。根据客户端要求刷新或重新打开工作区。

## 2. 获取唯一配置文件 / Configure once per project

配置模板：[TEST-CONFIG.md](skills/automation-test/assets/TEST-CONFIG.md)。每个项目只需将空白模板保存为**业务项目根目录的 `TEST-CONFIG.md`**，提前填写项目地址、角色账号、测试范围及自动修复开关。不需要额外的配置文件、交互式配置命令或环境变量文件。安装 Skill 不会自动把模板复制到项目根目录。

### 安全初始化（macOS / Linux / Git Bash）

在业务项目的 Git 根目录运行以下命令。先将 `SuAries` 换成真实发布者；命令使用本地 Git exclude 保护敏感配置（不改变业务项目的跟踪文件），检测已跟踪配置和已有文件，不覆盖；下载失败不会留下半份配置。不要在发布 Skill 的仓库里填写真实业务账号。

```sh
(
  set -eu
  umask 077
  cd "$(git rev-parse --show-toplevel)"
  if git ls-files --error-unmatch -- TEST-CONFIG.md >/dev/null 2>&1; then
    echo 'TEST-CONFIG.md 已被 Git 跟踪，请先处理敏感信息风险。' >&2
    exit 1
  fi
  if ! git check-ignore --quiet -- TEST-CONFIG.md; then
    exclude=$(git rev-parse --git-path info/exclude)
    mkdir -p "$(dirname "$exclude")"
    printf '\n/TEST-CONFIG.md\n' >> "$exclude"
  fi
  git check-ignore --quiet -- TEST-CONFIG.md || {
    echo '配置未被 Git 忽略，停止。' >&2; exit 1;
  }
  if [ -e TEST-CONFIG.md ] || [ -L TEST-CONFIG.md ]; then
    echo '配置已存在，保留原文件。'; exit 0
  fi
  tmp=$(mktemp ./.test-config.XXXXXX)
  trap 'rm -f "$tmp"' EXIT
  curl -fL 'https://raw.githubusercontent.com/SuAries/automation-test/main/skills/automation-test/assets/TEST-CONFIG.md' -o "$tmp"
  ln "$tmp" TEST-CONFIG.md
  echo '配置已准备好，请先填写 TEST-CONFIG.md，再调用技能。'
)
```

也可手动从已安装 Skill 的 `assets/TEST-CONFIG.md` 复制模板（无需联网）；Windows PowerShell 用户可使用文件管理器复制。在 Git 项目中，先在根目录 `.gitignore` 加入 `/TEST-CONFIG.md`，或配置本地 Git exclude，再检查 `git check-ignore -- TEST-CONFIG.md` 和 `git ls-files -- TEST-CONFIG.md`（后者应无输出），确认安全后填写。非 Git 项目直接复制即可，但必须保持文件本地私有。支持的平台建议限制为仅本人可读写。

配置使用中文 Markdown：保留章节、字段名称及表头；角色行可按需增删，多个项目访问地址使用英文分号分隔。无需登录则角色表留空。只填写项目真实配置，密码、Token、API Key 不得上传、打印或提交。默认“全量测试”“是否自动修复：否”“最大修复轮次：3”。

## 3. 开始测试 / Run

在目标项目打开 AI 编码工具，调用唯一技能 `automation-test`：

| 客户端 | 入口 |
|---|---|
| Codex | `$automation-test` 或技能选择器 |
| Cursor / Antigravity / Claude Code | 如客户端提供 `/automation-test` 则使用；否则在技能选择器中选择或用自然语言调用 |
| 其他支持 Skills 的工具 | 选择已安装的 `automation-test` 技能 |

通用备用指令：`使用 automation-test 技能测试当前项目。`

配置校验通过后直接执行，无需复制长 Prompt 或再次填写配置。配置缺失、错误或环境不安全时报告具体阻塞，不交互式收集或擅自改写。

七阶段执行流程（全量测试）：

1. 启动或复用现有项目服务。
2. AI 分析真实项目、权限、接口和业务规则。
3. Chrome DevTools MCP 探索实际页面和接口。
4. 建立或增量维护 Playwright 测试工程，生成项目专属用例。
5. 执行真实 E2E/API/联动测试。
6. 生成统一测试报告、覆盖矩阵、失败证据及 BUG 清单。
7. 根据配置决定是否自动修复与持续回归。关闭时只定位和建议，不修改业务代码。

专项 API、E2E 或回归测试按配置限定范围；回归需要已有用例。普通 pnpm 测试命令只运行已有脚本，不调用 AI 生成用例或修复。首次生成工程后可在 `automation/` 执行 `pnpm exec playwright test`；报告命令以生成的实际配置为准。

## 项目目录 / Generated layout

初次使用只需要根目录配置。生成的工程结构以实际项目为准：

```text
business-project/
├── TEST-CONFIG.md          # 唯一人工配置，本地私有
├── automation/             # 首次运行按需生成
│   ├── .gitignore
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── playwright.config.ts
│   ├── tests/
│   └── reports/
└── existing source files
```

不要求原业务项目使用 TypeScript 或 pnpm，不创建无用空目录，不更改业务依赖以适配测试工程。Skills 更新不会迁移或覆盖根目录用户配置；若未来配置格式有变，应由用户主动迁移。

## 安全与能力边界 / Safety and scope

- 仅测试本地或明确授权的独立测试环境；不测试生产数据的写入、破坏性操作或未授权外部服务。
- 自动修复配置是 AI 行为约束，并非操作系统沙箱；客户端权限仍应最小化。
- 不上传用户配置、认证状态、测试数据、原始 Trace 或报告。原始证据可能含敏感数据，默认本地保存；无法安全采集时报告限制。
- 无法取得 Chrome DevTools MCP、浏览器、依赖、账号或接口权限时，标记实际阻塞，不伪造测试结果。
- Playwright 主要覆盖 Web 与 HTTP API；原生 App UI、专业压测或深度安全扫描需额外工具。通过测试不等于零缺陷。

## 发布与维护 / Publishing

本仓库采用 [Agent Skills specification](https://agentskills.io/specification) 的标准目录：

```text
automation-test/
├── README.md
├── LICENSE
└── skills/
    └── automation-test/
        ├── SKILL.md
        └── assets/
            └── TEST-CONFIG.md
```

发布者：确认许可证及版权署名，替换 README 中 `SuAries` 占位符，创建名为 `automation-test` 的 GitHub 公开仓库，将本目录内容提交到 `main`。可创建 `v3.0.0` Git Tag 和 GitHub Release。发布前在临时测试项目验证：

```sh
pnpm dlx skills add SuAries/automation-test --list
pnpm dlx skills add SuAries/automation-test --skill automation-test
```

检查技能发现、模板获取、默认关闭修复、真实运行及报告行为。后续用户可使用 `pnpm dlx skills check`、`pnpm dlx skills update` 管理更新。不要提交任何真实业务配置或测试产物。

[skills.sh 官方 FAQ](https://skills.sh/docs/faq) 说明技能通过 GitHub 托管，排行榜根据真实安装产生的匿名遥测自动收录，不需要单独上传 ZIP。首次安装不保证立即显示。预期页面路径为 `https://skills.sh/SuAries/automation-test/automation-test`，是否实际收录须发布后核实。

License: [MIT](LICENSE).
