import { build } from "esbuild";
import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

await build({
  entryPoints: ["src/content.ts"],
  outdir: "dist",
  bundle: true,
  format: "iife",
  target: "firefox140",
});

await cp("src/manifest.json", "dist/manifest.json");
