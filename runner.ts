// runner.ts — runs main.ts with the local Node (22 strips types natively).
import { execFileSync } from "node:child_process";

execFileSync(process.execPath, ["main.ts"], { stdio: "inherit" });
console.log("ran main.ts -> /output/entry.txt");
