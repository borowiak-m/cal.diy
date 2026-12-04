import { readFileSync } from "node:fs";

/**
 * Next16 builds the server process env from its own curated set — neither the
 * bundled `process.env` (a build-time snapshot) nor the running server process
 * carries container `-e` / compose env_file values (verified on the deployed
 * image: next-server's /proc environ has no HOME_USERNAME while pid1's does).
 * pid1 is the entrypoint shell, so its environ IS the container config env.
 */
export function parseHomeUsernameFromEnviron(raw: string): string | undefined {
  const entry = raw.split("\0").find((line) => line.startsWith("HOME_USERNAME="));
  if (!entry) return undefined;
  const value = entry.slice("HOME_USERNAME=".length).trim();
  return value === "" ? undefined : value;
}

let cached: string | undefined;

export function readRuntimeHomeUsername(): string | undefined {
  if (cached !== undefined) return cached;
  try {
    cached = parseHomeUsernameFromEnviron(readFileSync("/proc/1/environ", "utf8"));
  } catch {
    cached = undefined;
  }
  return cached;
}
