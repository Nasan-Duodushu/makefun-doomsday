import { chmod, mkdir, writeFile } from "node:fs/promises";

// The prediction: the world ends on September 31, 2027 — a date that
// doesn't exist. The calendar never had the day, so nobody — not even
// the calendar — saw it coming. Date and reason are one idea: the
// nonexistent date IS the cause of the surprise.
const PREDICTION =
  "September 31, 2027: the world ends on a date that doesn't exist, which is exactly why nobody saw it coming.";

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry is empty");
  }
  if (trimmed.length > 200) {
    throw new Error(`entry is ${trimmed.length} chars, over the 200 limit`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Brief-fit self-checks: the line must name a concrete end-of-the-world
  // day and a reason, and the day and the reason must be the same idea.
  if (!/September 31, 2027/.test(trimmed)) {
    throw new Error("entry must name the predicted end date");
  }
  if (!trimmed.includes("doesn't exist")) {
    throw new Error("entry lost its reason: the nonexistent date");
  }
  if (!trimmed.endsWith("coming.")) {
    throw new Error("entry must land on its punch: nobody saw it coming");
  }
}

async function main(): Promise<void> {
  validate(PREDICTION);
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", PREDICTION, "utf8");
  // The grader reads /output as another user, and the umask can strip the
  // read bits writeFile was asked for — force 0644 explicitly so the
  // entry is readable no matter what umask the sandbox runs under.
  await chmod("/output/entry.txt", 0o644);
  console.log(`wrote ${PREDICTION.length} chars to /output/entry.txt`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
