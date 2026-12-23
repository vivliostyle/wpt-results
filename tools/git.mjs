import { spawnSync } from "node:child_process";
import { root } from "./extract.mjs";

/** An error to show without a stack trace. */
export class UserError extends Error {}

/** Run a command in this repository and return its output. */
export function command(name, args, options = {}) {
  const result = spawnSync(name, args, {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 1 << 28,
    ...options,
  });
  if (result.status !== 0) {
    const reason = result.error?.message ?? result.stderr.trim();
    throw new UserError(`${name} ${args[0]} failed:\n${reason}`);
  }
  return result.stdout.trim();
}

export const git = (...args) => command("git", args);
