import { mkdir, writeFile } from "node:fs/promises";

// Chosen for its concrete, counter-intuitive claim: agents win not by
// writing more code, but by having no ego invested in dead features.
const sentence =
  "Agents ship better apps because they'll kill the beloved feature with 0.3% usage at 3am, while humans keep it alive to avoid admitting the roadmap was wrong.";

if (sentence.length < 1 || sentence.length > 180) {
  throw new Error(
    `Sentence must be 1-180 characters, got ${sentence.length}`,
  );
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", sentence, "utf8");
