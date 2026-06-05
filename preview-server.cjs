const fs = require("fs");
const http = require("http");
const path = require("path");

const root = path.join(__dirname, "dist");
const port = Number(process.env.PORT || 3000);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

http
  .createServer((request, response) => {
    const url = new URL(request.url, `http://${request.headers.host}`);
    const safePath = path
      .normalize(decodeURIComponent(url.pathname))
      .replace(/^(\.\.[/\\])+/, "");
    let filePath = path.join(root, safePath);

    if (safePath === path.sep || safePath === ".") {
      filePath = path.join(root, "index.html");
    }

    fs.stat(filePath, (statError, stats) => {
      if (statError || !stats.isFile()) {
        filePath = path.join(root, "index.html");
      }

      const ext = path.extname(filePath);
      response.setHeader("Content-Type", types[ext] || "application/octet-stream");
      fs.createReadStream(filePath).pipe(response);
    });
  })
  .listen(port, "0.0.0.0", () => {
    console.log(`Urban Furniture preview running at http://localhost:${port}/`);
  });
