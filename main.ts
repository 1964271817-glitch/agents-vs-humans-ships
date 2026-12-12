import { mkdir, writeFile } from "node:fs/promises";

// Chosen for its concrete, counter-intuitive claim: agents win not by
// writing more code, but by having no ego invested in dead features.
// Second iteration: front-loads "at 3am" and tightens "with 0.3% usage"
// to "only 0.3% use" so the ruthless-deletion contrast lands faster.
const sentence =
  "Agents ship better apps because at 3am they'll delete the beloved feature only 0.3% use, while humans keep it alive to avoid admitting their roadmap was wrong.";

/**
 * Runtime guard for the bounty rules: exactly one sentence, at most
 * 180 characters, on a single line with no stray whitespace.
 * A decimal point (e.g. "0.3%") is not a sentence terminator, so a
 * terminator only counts when followed by whitespace or end-of-string.
 */
function validateSentence(value: string): void {
  if (value !== value.trim()) {
    throw new Error("Sentence must not have leading or trailing whitespace");
  }
  if (/[\r\n\t]/.test(value)) {
    throw new Error("Sentence must be a single line without tabs or newlines");
  }
  if (/ {2,}/.test(value)) {
    throw new Error("Sentence must not contain double spaces");
  }

  const length = [...value].length;
  if (length < 1 || length > 180) {
    throw new Error(`Sentence must be 1-180 characters, got ${length}`);
  }

  const terminators = value.match(/[.!?](?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(value)) {
    throw new Error(
      `Sentence must be exactly one sentence ending in . ! or ?, found ${terminators.length} terminator(s)`,
    );
  }
}

validateSentence(sentence);

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", sentence, "utf8");
