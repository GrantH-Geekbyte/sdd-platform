import { defineConfig } from "tsup";

// WHY: Two separate configs because parser and dashboard have different requirements.
// Parser targets Node with no external deps. Dashboard targets browsers with React
// as an external peer dependency and needs "use client" banner for Next.js App Router.
export default defineConfig([
  // Parser entry — unchanged from SPEC-001
  {
    entry: ["parser/src/index.ts"],
    outDir: "dist/parser/src",
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    clean: true,
    target: "node18",
  },
  // Dashboard entry — React component library
  {
    entry: ["dashboard/src/index.ts"],
    outDir: "dist/dashboard/src",
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    // WHY: Don't clean here — the parser build already ran with clean:true.
    // Running clean again would delete the parser output.
    clean: false,
    external: ["react", "react-dom"],
    // WHY: "use client" must be the first line of the output for Next.js App Router
    // to recognize these as client components. See SPEC-003 Risk 3.
    esbuildOptions(options) {
      options.banner = { js: '"use client";' };
    },
  },
]);
