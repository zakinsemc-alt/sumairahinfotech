const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Determine directory to serve: prefer 'dist' if it exists, else root
const distExists = fs.existsSync(path.join(__dirname, 'dist', 'index.html'));
const SERVE_DIR = distExists ? path.join(__dirname, 'dist') : __dirname;
const PORT = process.env.PORT || 8080;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=UTF-8'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  let filePath = path.join(SERVE_DIR, safePath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Try appending .html or redirect to index.html for SPA/static
      const htmlPath = filePath + '.html';
      if (fs.existsSync(htmlPath)) {
        filePath = htmlPath;
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
        return;
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const url = `http://localhost:${PORT}`;
  console.log('====================================================');
  console.log(`   Sumairah Infotech Website Launched Successfully!  `);
  console.log('====================================================');
  console.log(`- Serving from: ${distExists ? 'dist/ (Compiled & Minified)' : 'Root Directory'}`);
  console.log(`- Local URL:    ${url}`);
  console.log('- Network URL:  http://127.0.0.1:' + PORT);
  console.log('- Press Ctrl + C to stop the server');
  console.log('====================================================\n');

  // Open the browser
  exec(`start ${url}`, (err) => {
    if (err) {
      console.log(`Please open your browser and navigate to: ${url}`);
    } else {
      console.log(`Website opened in your default browser.`);
    }
  });
});
