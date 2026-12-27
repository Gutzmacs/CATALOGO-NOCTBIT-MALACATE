import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { build } from "esbuild";

const pkg = JSON.parse(readFileSync("package.json","utf8"));
const result = await build({entryPoints:["src.jsx"],bundle:true,format:"esm",write:false,metafile:true});
const paths = Object.keys(result.metafile.inputs);
for (const dependency of Object.keys(pkg.dependencies)) {
  assert(paths.some(path => path.includes("node_modules/"+dependency+"/")),dependency);
}
const exports = Object.values(result.metafile.outputs)[0].exports;
for (const name of ["mount","Preview","Lenis","gsap","getProject"]) assert(exports.includes(name), name);
console.log("Todas las dependencias y exportaciones se resolvieron.");
