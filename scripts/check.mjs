// Checks for the public demo: every file the README points to exists, and the demo server
// answers with the app. Run with `npm test`.
import fs from "node:fs";
import { spawn } from "node:child_process";

let failed = 0;
const readme = fs.readFileSync("README.md", "utf8");
const refs = [...readme.matchAll(/(?:src="|\]\()(\.?\/?(?:docs|customer|website|operator-toolkit)\/[^")]+)/g)].map((m) => m[1].replace(/^\.\//, ""));
for (const ref of new Set(refs)) {
  if (!fs.existsSync(ref)) { console.error(`missing: ${ref}`); failed++; }
}
console.log(`README references checked: ${new Set(refs).size}`);

const server = spawn(process.execPath, ["serve-demo.mjs"], { env: { ...process.env, PORT: "8089" }, stdio: "pipe" });
let out = "";
server.stdout.on("data", (d) => (out += d));
await new Promise((r) => setTimeout(r, 1200));
try {
  const port = (out.match(/:(\d{4,5})/) ?? [])[1] ?? "8080";
  const res = await fetch(`http://127.0.0.1:${port}/`);
  const body = await res.text();
  if (res.status !== 200 || !body.includes("<html")) { console.error(`server answered ${res.status}`); failed++; }
  else console.log(`demo server: 200 on port ${port}`);
} catch (e) { console.error(`server not reachable: ${e.message}`); failed++; }
server.kill();
process.exit(failed ? 1 : 0);
