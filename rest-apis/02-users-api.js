const http = require("http");
const { URL } = require("url");

let users = [
  { id: 1, name: "Dhruv" },
  { id: 2, name: "John" },
];

function parseUrl(req) {
  return new URL(req.url, `http://${req.headers.host}`);
}

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = parseUrl(req);

  if (req.method === "GET" && url.pathname === "/users") {
    return send(res, 200, users);
  }

  if (req.method === "GET" && url.pathname.startsWith("/users/")) {
    const id = Number(url.pathname.split("/")[2]);
    const user = users.find((user) => user.id === id);
    return user
      ? send(res, 200, user)
      : send(res, 404, { error: "User Not Found" });
  }

  if (req.method === "POST" && url.pathname === "/users") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");
        const newUser = { id: users.length + 1, name: data.name };
        users.push(newUser);
        send(res, 201, { message: "User Created", user: newUser });
      } catch {
        send(res, 400, { error: "Invalid JSON/Bad Request" });
      }
    });
    return;
  }

  if (req.method === "PUT" && url.pathname.startsWith("/users/")) {
    const id = Number(url.pathname.split("/")[2]);
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");
        let user = users.find((user) => user.id === id);
        if (!user) {
          return send(res, 404, { error: "User Not Found" });
        }
        user.name = data.name || user.name;
        send(res, 200, { message: "User Updated", user });
      } catch {
        send(res, 400, { error: "Invalid JSON/Bad Request" });
      }
    });
    return;
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/users/")) {
    const id = Number(url.pathname.split("/")[2]);
    users = users.filter((user) => user.id !== id);
    return send(res, 200, { message: "User Deleted" });
  }

  send(res, 404, { error: "Route Not Found" });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
