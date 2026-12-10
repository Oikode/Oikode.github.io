import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { outputRoot } from './build-site.mjs';

export function createPreviewServer() {
  return createServer(async (request, response) => {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' });
      response.end();
      return;
    }
    try {
      const url = new URL(request.url, 'http://127.0.0.1');
      const pathname = decodeURIComponent(url.pathname);
      let file = path.resolve(outputRoot, '.' + pathname);
      const relative = path.relative(outputRoot, file);
      if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Outside preview root');
      if ((await stat(file)).isDirectory()) {
        if (!pathname.endsWith('/')) {
          response.writeHead(308, { Location: encodeURI(pathname) + '/' + url.search });
          response.end();
          return;
        }
        file = path.join(file, 'index.html');
      }
      const extension = path.extname(file);
      if (!['.html', '.css'].includes(extension)) throw new Error('Not a public asset');
      const content = await readFile(file);
      response.writeHead(200, { 'Content-Type': `${extension === '.css' ? 'text/css' : 'text/html'}; charset=utf-8`, 'Content-Length': content.length });
      response.end(request.method === 'HEAD' ? undefined : content);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end(request.method === 'HEAD' ? undefined : 'Seite nicht gefunden.');
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createPreviewServer();
  server.on('error', error => { console.error(error.message); process.exitCode = 1; });
  server.listen(8093, '127.0.0.1', () => console.log('Oikode documentation preview: http://127.0.0.1:8093/ (loopback only)'));
}
