const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h1>Hello World</h1>");
    res.end();
    //res.end("Hello World");
  } else if (req.url === "/about") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h1>About Page</h1>");
    res.end();
    // res.end("About Page");
  } else if (req.url === "/contact") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h1>Contacts Page</h1>");
    res.end();
    //res.end("Contacts Page");
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.write("<h1>Page Not Found <a href='/'>Go Back Home</a></h1>");
    res.end();
    //res.end("404 Not Found");
  }
});

server.listen(5000, () => {
  console.log("Server listening on port 5000");
});
