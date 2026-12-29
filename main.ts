// Count CSV fields per line.
// Fields are separated by commas outside double-quoted sections.
// A double-quote opens a quoted section until the next double-quote;
// a doubled double-quote ("") inside a quoted section is one literal quote.
// Field count = 1 + number of outside-quote commas. Empty line = 1 field.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, basename } from "node:path";

const COMMA = 0x2c; // ,
const QUOTE = 0x22; // "
const LF = 0x0a; // \n
const CR = 0x0d; // \r

function processBuffer(buf: Buffer): string {
  if (buf.length === 0) return "";
  const parts: string[] = [];
  let inQuotes = false;
  let commas = 0;
  let lineHasContent = false; // any byte seen on current line (incl. CR handled below)
  let i = 0;
  const n = buf.length;
  while (i < n) {
    const b = buf[i];
    if (b === LF) {
      parts.push(String(commas + 1));
      commas = 0;
      inQuotes = false;
      lineHasContent = false;
      i++;
      continue;
    }
    if (b === CR && i + 1 < n && buf[i + 1] === LF) {
      i++; // CRLF: skip CR, let LF emit the line
      continue;
    }
    lineHasContent = true;
    if (inQuotes) {
      if (b === QUOTE) {
        if (i + 1 < n && buf[i + 1] === QUOTE) {
          i += 2; // doubled quote = literal quote, stay in quotes
          continue;
        }
        inQuotes = false;
        i++;
        continue;
      }
      i++;
      continue;
    } else {
      if (b === QUOTE) {
        inQuotes = true;
        i++;
        continue;
      }
      if (b === COMMA) commas++;
      i++;
      continue;
    }
  }
  // Last line without trailing newline
  if (lineHasContent) {
    parts.push(String(commas + 1));
  }
  return parts.length ? parts.join("\n") + "\n" : "";
}

function runFile(inputPath: string, outputPath: string): void {
  const buf = readFileSync(inputPath);
  writeFileSync(outputPath, processBuffer(buf));
}

const inputArg = process.argv[2];
const outputArg = process.argv[3];
if (inputArg) {
  if (!outputArg) throw new Error("usage: node main.ts <input> <output>");
  runFile(inputArg, outputArg);
} else {
  const inputDir = "/input";
  const outputDir = "/output";
  if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });
  if (existsSync(inputDir)) {
    for (const name of readdirSync(inputDir)) {
      if (!name.endsWith(".in")) continue;
      const outName = basename(name, ".in") + ".out";
      runFile(join(inputDir, name), join(outputDir, outName));
    }
  }
}
