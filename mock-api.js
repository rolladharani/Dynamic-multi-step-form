const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/users") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify([{ email: "taken@example.com" }]));
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(3001, () => {
  console.log("Mock API running on http://localhost:3001/users");
});
