import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");

const PORT = Number(process.env.PORT || 3000);
const HOST = "0.0.0.0";

http
  .createServer(async (req, res) => {
    const path = new URL(req.url, "http://localhost").pathname;

    const file = resolve(
      root,
      "." + path + (path.endsWith("/") ? "index.html" : ""),
    );

    if (!file.startsWith(root + sep)) {
      return res.writeHead(403).end();
    }

    try {
      const data = await readFile(file);

      res.setHeader(
        "content-type",
        {
          ".js": "text/javascript",
          ".txt": "text/x-component",
          ".css": "text/css",
          ".html": "text/html; charset=utf-8",
          ".svg": "image/svg+xml",
          ".jpg": "image/jpeg",
          ".jpeg": "image/jpeg",
          ".png": "image/png",
          ".webp": "image/webp",
          ".ico": "image/x-icon",
          ".json": "application/json",
          ".woff2": "font/woff2",
          ".xml": "application/xml",
        }[extname(file)] || "application/octet-stream",
      );

      res.end(data);
    } catch {
      res
        .writeHead(404, {
          "content-type": "text/html; charset=utf-8",
        })
        .end(await readFile("out/404.html").catch(() => "Not found"));
    }
  })
  .listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
  });
