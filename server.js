// bu klasör için küçük yerel sunucu, baslat.bat çalıştırıyor
// dosyaları http://localhost:8080/ adresinde açıyor (8080 doluysa bir sonraki boş port)

const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const ROOT = __dirname;
const MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
    let rel = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (rel.endsWith("/")) rel += "index.html";
    const full = path.join(ROOT, rel);

    // klasörün dışına çıkmaya çalışan isteği kapatıyorum
    if (!full.startsWith(ROOT + path.sep)) {
        res.writeHead(403).end();
        return;
    }
    fs.readFile(full, (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 - not found");
        } else {
            res.writeHead(200, {
                "Content-Type": MIME[path.extname(full).toLowerCase()] || "application/octet-stream",
                "Cache-Control": "no-store"
            }).end(data);
        }
        console.log("  " + res.statusCode + "  " + rel);
    });
});

function start(port) {
    if (port > 8100) {
        console.log("No free port found between 8080 and 8100.");
        process.exit(1);
    }
    server.once("error", () => start(port + 1));
    server.listen(port, "localhost", () => {
        const url = "http://localhost:" + port + "/";
        console.log("\n  Site is running: " + url);
        console.log("  To stop it, close this window or press Ctrl+C.\n");
        if (!process.argv.includes("--no-open")) {
            const open = process.platform === "win32" ? 'start "" ' : process.platform === "darwin" ? "open " : "xdg-open ";
            exec(open + url);
        }
    });
}

start(8080);
