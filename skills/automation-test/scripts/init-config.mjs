import {
  closeSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { isAbsolute, join } from "node:path";

const DEFAULT_TEST_CASES_README = `# 测试用例目录说明

本目录为 \`automation-test\` 默认的测试用例存放位置（也可在根目录 \`TEST-CONFIG.md\` 中自定义 \`测试用例目录\`）。

- **自动生成 / 补充模式**：AI 会在分析源码后自动在此生成 \`INDEX.md\` 及按模块拆分的测试用例文档。
- **使用已有用例**：你可以直接将自己的测试用例（Markdown、CSV、JSON 或纯文本）放入本目录，并在 \`TEST-CONFIG.md\` 中将 \`用例来源\` 设为 \`仅使用已有用例\` 或 \`已有用例+AI补充\`。
`;

function writeFileExclusive(filePath, content) {
  let file;
  try {
    file = openSync(filePath, "wx", 0o600);
  } catch (error) {
    if (error.code === "EEXIST") {
      return false;
    }
    throw error;
  }

  try {
    try {
      writeFileSync(file, content);
    } finally {
      closeSync(file);
    }
  } catch (error) {
    unlinkSync(filePath);
    throw error;
  }
  return true;
}

function createConfig(configPath) {
  if (lstatSync(configPath, { throwIfNoEntry: false })) {
    return "exists";
  }

  const template = readFileSync(new URL("../assets/TEST-CONFIG.md", import.meta.url));
  const created = writeFileExclusive(configPath, template);
  return created ? "created" : "exists";
}

function ensureDefaultTestCasesDir(projectRoot) {
  const testCasesDir = join(projectRoot, "automation", "test-cases");
  mkdirSync(testCasesDir, { recursive: true });
  const readmePath = join(testCasesDir, "README.md");
  if (!lstatSync(readmePath, { throwIfNoEntry: false })) {
    writeFileExclusive(readmePath, DEFAULT_TEST_CASES_README);
  }
  return testCasesDir;
}

try {
  const projectRoot = process.argv[2];
  if (!projectRoot || !isAbsolute(projectRoot) || !statSync(projectRoot).isDirectory()) {
    throw new Error("请提供已确认的业务项目根目录绝对路径。");
  }

  const path = join(projectRoot, "TEST-CONFIG.md");
  const status = createConfig(path);
  const result = { status, path };

  if (status === "created") {
    result.testCasesDir = ensureDefaultTestCasesDir(projectRoot);
  }

  console.log(JSON.stringify(result));
} catch (error) {
  console.error(`初始化 TEST-CONFIG.md 失败。${error.message}`);
  process.exitCode = 1;
}
