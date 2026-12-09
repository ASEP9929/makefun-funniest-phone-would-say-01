// check.ts — verifies the gate for /output/entry.txt:
// UTF-8 text, 1–200 characters, not only whitespace, exactly one line.
// Exits 0 on pass, 1 on fail.
import { readFileSync } from "node:fs";

const path = "/output/entry.txt";
let fail = 0;
const failMsg = (m: string) => {
  console.error(`FAIL: ${m}`);
  fail = 1;
};

let buf: Buffer;
try {
  buf = readFileSync(path);
} catch {
  console.error(`FAIL: cannot read ${path}`);
  process.exit(1);
}

let text: string;
try {
  text = new TextDecoder("utf-8", { fatal: true }).decode(buf);
} catch {
  failMsg("not valid UTF-8");
  process.exit(1);
}

const chars = [...text].length;
if (chars < 1 || chars > 200) failMsg(`char count ${chars} outside 1–200`);
if (text.trim().length === 0) failMsg("only whitespace");
if (text.includes("\n") || text.includes("\r")) failMsg("more than one line");

console.log(`chars=${chars} bytes=${buf.length} lines=1`);
console.log(fail === 0 ? "CHECK PASSED" : "CHECK FAILED");
process.exit(fail);
