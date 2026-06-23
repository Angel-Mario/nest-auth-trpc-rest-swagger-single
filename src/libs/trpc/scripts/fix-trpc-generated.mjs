// This sript its need because nestjs-trpc doesn`t have support for nestjs 12 yet. Awaiting for
// PR aproval to support the new ESM support
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const generatedFile = path.join(
  import.meta.dirname,
  "..",
  "@generated",
  "server.ts"
);

let content = readFileSync(generatedFile, "utf-8");

content = content.replaceAll(
  /(?<ext>\.router)(?<quote>")/gu,
  "$<ext>.js$<quote>"
);

writeFileSync(generatedFile, content, "utf-8");
console.log("✓ Fixed trpc generated file:", generatedFile);
