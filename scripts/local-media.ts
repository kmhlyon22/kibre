import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";

type Pointer = { url: string; size: number; content_type: string };

async function filesIn(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const name = path.join(directory, entry.name);
    return entry.isDirectory() ? filesIn(name) : [name];
  }));
  return files.flat();
}

/** Copy active pointer-backed images into build output, never into source control. */
export function localMedia(): Plugin {
  const pointers = new Map<string, Pointer>();
  const cached = new Map<string, Promise<Buffer>>();
  let isBuild = false;

  async function discover(root: string) {
    const sources = (await filesIn(path.join(root, "src"))).filter(file => /\.[jt]sx?$/.test(file));
    for (const file of sources) {
      for (const match of (await readFile(file, "utf8")).matchAll(/from\s+["']([^"']+\.asset\.json)["']/g)) {
        const filename = match[1].startsWith("@/")
          ? path.join(root, "src", match[1].slice(2))
          : path.resolve(path.dirname(file), match[1]);
        const pointer: Pointer = JSON.parse(await readFile(filename, "utf8"));
        if (!/^\/__l5e\/assets-v1\/[a-z0-9-]+\/[^/]+$/.test(pointer.url)) throw new Error(`Invalid image pointer: ${filename}`);
        pointers.set(pointer.url.replace("/__l5e/assets-v1/", "/media/"), pointer);
      }
    }
  }

  function download(url: string, pointer: Pointer): Promise<Buffer> {
    const existing = cached.get(url);
    if (existing) return existing;
    const request = (async () => {
      for (let attempt = 0; attempt < 3; attempt++) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 30000);
        try {
          const response = await fetch(new URL(pointer.url, "https://kibre.lovable.app"), { signal: controller.signal });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          if (!response.headers.get("content-type")?.startsWith("image/")) throw new Error("Expected image content");
          const bytes = Buffer.from(await response.arrayBuffer());
          if (bytes.length !== pointer.size) throw new Error("Image size does not match its pointer");
          return bytes;
        } catch (error) {
          if (attempt === 2) throw error;
        } finally {
          clearTimeout(timer);
        }
      }
      throw new Error(`Unable to download ${url}`);
    })();
    cached.set(url, request);
    request.catch(() => cached.delete(url));
    return request;
  }

  return {
    name: "local-pointer-media",
    async configResolved(config) {
      isBuild = config.command === "build";
      await discover(config.root);
    },
    async buildStart() {
      if (!isBuild) return;
      const queue = [...pointers.entries()];
      await Promise.all(Array.from({ length: 4 }, async () => {
        while (queue.length) {
          const item = queue.shift();
          if (!item) return;
          const [url, pointer] = item;
          this.emitFile({ type: "asset", fileName: url.slice(1), source: await download(url, pointer) });
        }
      }));
      this.info(`Bundled ${pointers.size} local images for portable hosting.`);
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const url = request.url?.split("?")[0];
        if (url?.startsWith("/media/") && !pointers.has(url)) await discover(server.config.root);
        const pointer = url ? pointers.get(url) : undefined;
        if (!url || !pointer) return next();
        try {
          const bytes = await download(url, pointer);
          response.setHeader("Content-Type", pointer.content_type);
          response.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          response.end(bytes);
        } catch (error) { next(error); }
      });
    },
  };
}