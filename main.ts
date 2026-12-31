import { readFileSync } from "node:fs";

const text = readFileSync(process.argv[2], "utf8");
if (text !== "") {
  const lines = text.split("\n");
  if (lines.at(-1) === "") {
    lines.pop(); // trailing newline terminates the last line, not a new one
  }
  // Split/join on "\n" only, so any "\r" stays inside its line.
  process.stdout.write(lines.reverse().join("\n") + "\n");
}
