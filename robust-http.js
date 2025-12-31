const http = require("http");

function parseUrl(req) {
  const host = req.headers.host || "localhost";
  return new URL(req.url, `http://${host}`);
}

async function readBody(req, { limit = 1_000_000 } = {}) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > limit) {
        reject(new Error("Request Body Too Large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function readJson(req) {
  const buf = await readBody(req);
  try {
    return JSON.parse(buf.toString("utf-8") || "{}");
  } catch {
    const err = new Error("Invalid JSON");
    err.code = "BAD_JSON";
    throw err;
  }
}

function sendJson(res, data, status, headers = {}) {
  res.writeHead(status, { "Content-Type": "application/json", ...headers });
  res.end(JSON.stringify(data));
}

function sendText(res, text, status, header = {}) {
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    ...header,
  });
  res.end(text);
}

function sendError(res, status, message) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = http.createServer(async (req, res) => {
  try {
    req.setTimeout(10_000, () => req.destroy(new Error("Request Timeout")));
    res.setTimeout(10_000, () => res.destroy(new Error("Response Timeout")));

    console.log(
      `${new Date().toISOString()} ${req.socket.remoteAddress} ${req.method} ${
        req.url
      }`
    );

    const url = parseUrl(req);
    if (req.method === "GET" && url.pathname === "/") {
      return sendText(res, "Ok", 200);
    }

    if (req.method === "GET" && url.pathname === "/echo") {
      return sendJson(
        res,
        {
          method: req.method,
          path: url.pathname,
          query: Object.fromEntries(url.searchParams),
          headers: req.headers,
        },
        200
      );
    }

    if (req.method === "POST" && url.pathname === "/json") {
      if ((req.headers["content-type"] || "").includes("application/json")) {
        const data = await readJson(req);
        return sendJson(res, { received: data }, 201);
      }
      return sendError(res, 415, "Use content-type: application/json");
    }
    sendError(res, 404, "Not Found");
  } catch (err) {
    console.error("Handler error", err.message);
    if (err.code === "BAD_JSON") {
      return sendError(res, 400, "Invalid Json Body");
    }
    if (err.message === "Body Too Large") {
      return sendError(res, 413, "Payload Too Large");
    }
    return sendError(res, 500, "Internal Server Error");
  }
});

server.on("clientError", (err, socket) => {
  socket.end("HTTP/1.1 400 Bad Request\r\n\r\n");
});

server.listen(3000, () => {
  console.log("HTTP Server -> http://127.0.0.1:3000");
});
