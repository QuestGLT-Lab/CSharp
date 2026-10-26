import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const frontendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mode = process.argv[2] ?? "dev";
const viteArgs = mode === "dev" ? [] : [mode];

function startVite(cwd) {
  const viteEntry = path.join(cwd, "node_modules", "vite", "bin", "vite.js");
  const child = spawn(process.execPath, [viteEntry, ...viteArgs], {
    cwd,
    stdio: "inherit",
    env: process.env,
  });

  child.on("exit", (code) => {
    const succeeded = code === 0;
    if (mode === "build" && succeeded && cwd !== frontendRoot) {
      fs.cpSync(path.join(cwd, "dist"), path.join(frontendRoot, "dist"), { recursive: true });
    }

    process.exit(code ?? 1);
  });
}

function pathBreaksVite(value) {
  return value.includes("#") || value.includes("?");
}

if (!pathBreaksVite(frontendRoot)) {
  startVite(frontendRoot);
} else {
  const mirror = path.join(os.tmpdir(), "token-vesting-frontend");
  const sourceModules = path.join(frontendRoot, "node_modules");
  const sourceDist = path.join(frontendRoot, "dist");
  const sourcePackage = path.join(frontendRoot, "package.json");
  const packageStamp = path.join(mirror, "node_modules", ".package-json-stamp");
  const packageJson = fs.readFileSync(sourcePackage);
  const dependenciesChanged = !fs.existsSync(packageStamp) || !fs.readFileSync(packageStamp).equals(packageJson);

  fs.cpSync(frontendRoot, mirror, {
    recursive: true,
    filter: (source) => {
      if (source === sourceModules || source.startsWith(`${sourceModules}${path.sep}`)) {
        return false;
      }

      if (source === sourceDist || source.startsWith(`${sourceDist}${path.sep}`)) {
        return false;
      }

      return true;
    },
  });

  if (dependenciesChanged || !fs.existsSync(path.join(mirror, "node_modules", "vite", "bin", "vite.js"))) {
    const install = spawnSync("npm", ["install", "--ignore-scripts"], {
      cwd: mirror,
      stdio: "inherit",
    });

    if (install.status !== 0) {
      process.exit(install.status ?? 1);
    }

    fs.writeFileSync(packageStamp, packageJson);
  }

  console.log(
    `Vite cannot use a path containing '#' or '?'. Starting from ${mirror}.`,
  );
  startVite(mirror);
}
