import {
  closeSync,
  lstatSync,
  openSync,
  readFileSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { isAbsolute, join } from "node:path";

function createConfig(configPath) {
  if (lstatSync(configPath, { throwIfNoEntry: false })) {
    return "exists";
  }

  const template = readFileSync(new URL("../assets/TEST-CONFIG.md", import.meta.url));
  let file;
  try {
    file = openSync(configPath, "wx", 0o600);
  } catch (error) {
    if (error.code === "EEXIST") {
      return "exists";
    }
    throw error;
  }

  try {
    try {
      writeFileSync(file, template);
    } finally {
      closeSync(file);
    }
  } catch (error) {
    unlinkSync(configPath);
    throw error;
  }
  return "created";
}

try {
  const projectRoot = process.argv[2];
  if (!projectRoot || !isAbsolute(projectRoot) || !statSync(projectRoot).isDirectory()) {
    throw new Error("请提供已确认的业务项目根目录绝对路径。");
  }

  const path = join(projectRoot, "TEST-CONFIG.md");
  console.log(JSON.stringify({ status: createConfig(path), path }));
} catch (error) {
  console.error(`初始化 TEST-CONFIG.md 失败。${error.message}`);
  process.exitCode = 1;
}
