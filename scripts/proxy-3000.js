const http = require('http');

const PORT = 3000;
const TARGET_PORT = 3001;

const server = http.createServer((req, res) => {
  const options = {
    hostname: '127.0.0.1',
    port: TARGET_PORT,
    path: req.url,
    method: req.method,
    headers: req.headers,
  };

  const proxy = http.request(options, (targetRes) => {
    res.writeHead(targetRes.statusCode, targetRes.headers);
    targetRes.pipe(res, { end: true });
  });

  proxy.on('error', (err) => {
    res.writeHead(502, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>LOCAGESTION - Redirection en cours...</h1><p>Le serveur sur le port 3001 redémarre.</p><script>setTimeout(() => location.reload(), 1500);</script>');
  });

  req.pipe(proxy, { end: true });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[PROXY] Port ${PORT} redirige vers port ${TARGET_PORT}`);
});
