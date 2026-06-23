// This sript its need because nestjs-trpc doesn`t have support for nestjs 12 yet. Awaiting for
// PR aproval to support the new ESM support
import { spawn } from "node:child_process";
import { watchFile, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const generatedFile = path.join(
  import.meta.dirname,
  "..",
  "@generated",
  "server.ts"
);
const REGEX_REPLACE = /(?<ext>\.router)(?<quote>")/gu;

function fixGeneratedFile() {
  try {
    let content = readFileSync(generatedFile, "utf-8");
    const original = content;
    content = content.replaceAll(REGEX_REPLACE, "$<ext>.js$<quote>");
    if (content !== original) {
      writeFileSync(generatedFile, content, "utf-8");
      console.log("✓ Fixed trpc generated file:", generatedFile);
    }
  } catch {
    // file might not exist yet
  }
}

// Run generate + fix upfront
const projectRoot = path.join(import.meta.dirname, "..", "..", "..", "..");
const SHELL = process.platform === "win32" ? "powershell.exe" : true;
const genCmd =
  "pnpm exec nestjs-trpc generate -e src/app.module.ts -o src/libs/trpc/@generated";

const spawnOpts = {
  cwd: projectRoot,
  shell: SHELL,
  stdio: "inherit",
};

const gen = spawn(genCmd, [], spawnOpts);

gen.on("close", (code) => {
  if (code !== 0) {
    process.exit(code);
  }
  fixGeneratedFile();

  // Watch generated file for changes and re-apply fix
  watchFile(generatedFile, { interval: 500 }, () => {
    fixGeneratedFile();
  });

  // Start watch mode
  const watch = spawn(
    "pnpm",
    [
      "exec",
      "nestjs-trpc",
      "watch",
      "-e",
      "src/app.module.ts",
      "-o",
      "src/libs/trpc/@generated",
    ],
    spawnOpts
  );

  watch.on("close", (exitCode) => process.exit(exitCode ?? 0));
});
