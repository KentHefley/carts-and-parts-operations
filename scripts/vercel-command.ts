import { readFileSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, join, relative } from "node:path";

// The operator explicitly selects a trusted installed package; never search PATH.
export function vercelCommand(directory: string | undefined, args: string[]) {
  if (!directory || !isAbsolute(directory)) throw new Error("Set VERCEL_CLI_DIRECTORY to an absolute trusted Vercel package directory.");
  const root = realpathSync(directory);
  const manifest = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  if (manifest.name !== "vercel" || manifest.version !== "64.5.0" || manifest.bin?.vercel !== "./dist/vc.js") {
    throw new Error("Expected the trusted Vercel 64.5.0 CLI package.");
  }
  const entry = realpathSync(join(root, "dist", "vc.js"));
  if (relative(root, entry).startsWith("..") || isAbsolute(relative(root, entry)) || !statSync(entry).isFile()) {
    throw new Error("Vercel CLI entry must be a file inside the selected package.");
  }
  if (!Array.isArray(args) || args.some(arg => typeof arg !== "string" || arg.includes("\0"))) throw new Error("Invalid CLI arguments.");
  return { executable: process.execPath, args: [entry, ...args] };
}
