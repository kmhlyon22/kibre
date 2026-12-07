import { expect, it, vi } from "vitest";
import { localMedia } from "../../scripts/local-media";
import { readFile, readdir } from "node:fs/promises";
import { projects } from "../data/projects";

it("bundles every active image locally with validated image bytes", async () => {
  const pointers = new Map<string, { url: string; size: number; content_type: string }>();
  const base = "src/assets/projects/portfolio";
  for (const file of await readdir(base)) {
    if (file.endsWith(".webp.asset.json")) {
      const pointer = JSON.parse(await readFile(`${base}/${file}`, "utf8"));
      pointers.set(pointer.url, pointer);
    }
  }
  for (const file of ["src/assets/ventures/alula-gms.webp.asset.json", "src/assets/illustrations/connected-erp-hero-optimized.webp.asset.json", "src/assets/illustrations/world-map-golden-optimized.webp.asset.json"]) {
    const pointer = JSON.parse(await readFile(file, "utf8"));
    pointers.set(pointer.url, pointer);
  }
  const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async input => {
    const pointer = pointers.get(new URL(String(input)).pathname);
    if (!pointer) throw new Error(`Unexpected image: ${input}`);
    return new Response(new Uint8Array(pointer.size), { headers: { "Content-Type": pointer.content_type } });
  });
  try {
    const emitted = new Map<string, Buffer>();
    const plugin = localMedia();
    if (typeof plugin.configResolved !== "function" || typeof plugin.buildStart !== "function") throw new Error("Missing media build hooks");
    await Reflect.apply(plugin.configResolved, {}, [{ root: process.cwd(), command: "build" }]);
    await Reflect.apply(plugin.buildStart, {
      emitFile: ({ fileName, source }: { fileName: string; source: Buffer }) => emitted.set(fileName, source),
      info: () => {},
    }, []);
    expect(emitted.size).toBe(pointers.size);
    for (const project of projects) expect(emitted.get(project.thumbnail.slice(1))?.length).toBeGreaterThan(0);
    expect(emitted.has("media/a338b437-a079-45e4-ac56-25a87d8d69a8/connected-erp-hero-optimized.webp")).toBe(true);
    const total = projects.reduce((sum, project) => sum + (emitted.get(project.thumbnail.slice(1))?.length ?? 0), 0);
    expect(total).toBeLessThan(400000);
  } finally {
    fetchMock.mockRestore();
  }
});