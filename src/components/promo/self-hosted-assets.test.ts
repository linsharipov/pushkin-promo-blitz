import { readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const src = fileURLToPath(new URL("../../", import.meta.url));

function files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`;
    return entry.isDirectory() ? files(path) : [path];
  });
}

describe("self-hosted image assets", () => {
  it.each([
    "posters/krause.webp", "posters/scarlet-flower.webp", "posters/three-ivans-stage.webp",
    "posters/mousetrap.webp", "posters/servant.webp", "posters/shakespeare.webp",
    "posters/handsome-man.webp", "posters/inspector.webp", "posters/tartuffe.webp",
    "posters/letter-ded-moroz.webp", "posters/figaro.webp", "snow-globe-theatre-dec15.webp", "logo.webp",
  ])("includes a real WebP binary for %s", (path) => {
    const image = readFileSync(`${src}/assets/${path}`);
    expect(statSync(`${src}/assets/${path}`).size).toBeGreaterThan(0);
    expect(image.toString("ascii", 0, 4)).toBe("RIFF");
    expect(image.toString("ascii", 8, 12)).toBe("WEBP");
  });

  it("does not depend on Lovable asset pointers or asset-serving URLs", () => {
    const sourceFiles = files(src);
    expect(sourceFiles.filter((path) => path.endsWith(".asset" + ".json"))).toEqual([]);
    for (const path of sourceFiles.filter((path) => /\.(tsx?|css|json)$/.test(path))) {
      expect(readFileSync(path, "utf8")).not.toContain("/__" + "l5e/");
    }
  });
});