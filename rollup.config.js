import { readFileSync } from "node:fs";
import { cwd } from "node:process";
import typescript from "@rollup/plugin-typescript";

const pkg = JSON.parse(readFileSync(`${cwd()}/package.json`, "utf8"));

export default {
  input: {
    index: "src/index.ts",
  },
  output: [
    {
      dir: "dist",
      format: "esm",
      entryFileNames: "[name].js",
    },
    {
      dir: "dist",
      format: "cjs",
      entryFileNames: "[name].cjs",
      // The package is "type": "module", so CommonJS output must use .cjs.
      chunkFileNames: "[name]-[hash].cjs",
    },
  ],
  plugins: [
    typescript({
      declaration: true,
      declarationDir: "dist",
    }),
  ],
  external: [...Object.keys(pkg.peerDependencies ?? {})],
};
