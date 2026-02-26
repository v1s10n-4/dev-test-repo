const http = require('http');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>dev-test-repo</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          margin: 0;
          background: #f5f5f5;
          color: #333;
        }
        .container {
          text-align: center;
          padding: 2rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 { color: #2563eb; }
        .status { color: #16a34a; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>dev-test-repo</h1>
        <p class="status">✓ Development environment is running</p>
        <p>Server listening on port ${PORT}</p>
      </div>
    </body>
    </html>
  `);
});

server.listen(PORT, HOST, () => {
  console.log('Dev server running at http://' + HOST + ':' + PORT);
});
