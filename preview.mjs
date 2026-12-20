import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { extname } from "node:path";
createServer((req, res) => {
  let path = new URL(req.url, "http://localhost").pathname;
  if (path === "/login") {
    res.writeHead(302, { location: "/links" });
    return res.end();
  }
  let file = "dist" + (path === "/" ? "/index.html" : extname(path) ? path : path + ".html");
  if (!existsSync(file) || file.endsWith("/")) {
    file = "dist/404.html";
    res.statusCode = 404;
  }
  res.setHeader(
    "Content-Type",
    {
      ".css": "text/css",
      ".js": "text/javascript",
      ".svg": "image/svg+xml",
      ".woff2": "font/woff2",
      ".jpg": "image/jpeg",
      ".html": "text/html; charset=utf-8",
      ".xml": "application/xml",
    }[extname(file)] || "text/plain",
  );
  res.end(readFileSync(file));
}).listen(4184, "127.0.0.1");
