
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const routes = {
    '/': ['index.html', 'text/html'],
    '/index.html': ['index.html', 'text/html'],
    '/robots.txt': ['robots.txt', 'text/plain'],
    '/sitemap.xml': ['sitemap.xml', 'application/xml']
  };

  const pathname = new URL(
    req.url, 'http://localhost'
  ).pathname;

  const route = routes[pathname];

  if (!route) {
    res.writeHead(404);
    return res.end('Not Found');
  }

  fs.readFile(path.join(__dirname, route[0]), (err, data) => {
    if (err) {
      res.writeHead(err.code === 'ENOENT' ? 404 : 500);
      return res.end('File unavailable');
    }

    res.writeHead(200, {
      'Content-Type': route[1] + '; charset=utf-8'
    });

    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
