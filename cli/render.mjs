#!/usr/bin/env node
/**
 * Shutter CLI Renderer — Deterministic Headless Chrome CDP -> FFmpeg Pipeline
 *
 * Usage:
 *   node cli/render.mjs --html film/index.html --out film/out.mp4 --fps 60 --duration 10
 *   node cli/render.mjs --html film/index.html --stills 0,120,240 --stills-dir ./stills
 *   node cli/render.mjs --url http://127.0.0.1:8080/ --out out.mp4 --frames 600 --audio audio/master.wav
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.srt': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

function parseArgs(argv) {
  const opts = {
    url: null,
    html: null,
    root: null,
    out: null,
    width: 1920,
    height: 1080,
    fps: 60,
    frames: null,
    duration: null,
    audio: null,
    crf: 16,
    preset: 'medium',
    format: 'png',
    quality: 95,
    stills: [],
    stillsNamed: [],
    stillsDir: null,
    layoutOut: null,
    allowNondeterminism: false,
    chrome: process.env.CHROME_PATH || null,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (i === 0 && arg === 'render') {
      continue;
    }
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
      continue;
    }
    const next = () => {
      if (i + 1 >= argv.length) throw new Error(`Missing value for ${arg}`);
      return argv[++i];
    };
    switch (arg) {
      case '--url':
        opts.url = next();
        break;
      case '--html':
        opts.html = path.resolve(next());
        break;
      case '--root':
        opts.root = path.resolve(next());
        break;
      case '--out':
        opts.out = path.resolve(next());
        break;
      case '--width':
        opts.width = parseInt(next(), 10);
        break;
      case '--height':
        opts.height = parseInt(next(), 10);
        break;
      case '--fps':
        opts.fps = parseFloat(next());
        break;
      case '--frames':
        opts.frames = parseInt(next(), 10);
        break;
      case '--duration':
        opts.duration = parseFloat(next());
        break;
      case '--audio':
        opts.audio = path.resolve(next());
        break;
      case '--crf':
        opts.crf = parseInt(next(), 10);
        break;
      case '--preset':
        opts.preset = next();
        break;
      case '--format':
        opts.format = next().toLowerCase();
        break;
      case '--quality':
        opts.quality = parseInt(next(), 10);
        break;
      case '--stills':
        opts.stills = next()
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .map((s) => parseInt(s, 10))
          .filter((n) => Number.isFinite(n) && n >= 0);
        break;
      case '--stills-named':
        opts.stillsNamed = next()
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .map((pair) => {
            const [name, idx] = pair.split(':');
            return { name: name.trim(), frame: parseInt(idx, 10) };
          })
          .filter((e) => e.name && Number.isFinite(e.frame) && e.frame >= 0);
        break;
      case '--stills-dir':
        opts.stillsDir = path.resolve(next());
        break;
      case '--layout-out':
        opts.layoutOut = path.resolve(next());
        break;
      case '--allow-nondeterminism':
        opts.allowNondeterminism = true;
        break;
      case '--chrome':
        opts.chrome = next();
        break;
      default:
        throw new Error(`Unknown option: ${arg}`);
    }
  }

  return opts;
}

function printHelp() {
  console.log(`shutter-render — Deterministic Headless Chrome CDP -> FFmpeg Renderer

Options:
  --html <file>        Local HTML entry file (served via temporary HTTP server for ESM)
  --url <url>          Target HTTP(S) URL (alternative to --html)
  --root <dir>         Static server root override when using --html
  --out <file.mp4>     Output MP4 path (omit for stills-only capture)
  --width <px>         Viewport width (default: 1920)
  --height <px>        Viewport height (default: 1080)
  --fps <n>            Frames per second (default: 60)
  --frames <n>         Exact frame count to render
  --duration <sec>     Duration in seconds (frames = round(duration * fps))
  --audio <file>       Optional audio file to mux (AAC 192k)
  --crf <n>            H.264 CRF quality (default: 16)
  --preset <name>      FFmpeg x264 preset (default: medium)
  --format <jpeg|png>  Pipe capture format (default: jpeg; stills always PNG)
  --stills <f1,f2,...> Comma-separated frame indices to save as PNG snapshots
  --stills-dir <dir>   Output directory for PNG stills
  --chrome <path>      Explicit Chrome binary path
`);
}

function findChromeBinary(explicitPath) {
  if (explicitPath && fs.existsSync(explicitPath)) return explicitPath;
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error(
    'Chrome executable not found. Pass --chrome <path> or set CHROME_PATH.'
  );
}

function findFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
  });
}

function resolveStaticRoot(htmlFile, explicitRoot) {
  if (explicitRoot) return explicitRoot;
  let dir = path.dirname(htmlFile);
  for (let i = 0; i < 6; i++) {
    if (
      fs.existsSync(path.join(dir, 'package.json')) ||
      fs.existsSync(path.join(dir, 'core', 'index.js'))
    ) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return path.dirname(htmlFile);
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const parsed = new URL(req.url || '/', 'http://127.0.0.1');
        const relPath = decodeURIComponent(parsed.pathname).replace(/^\/+/, '');
        const fullPath = path.resolve(rootDir, relPath);

        if (!fullPath.startsWith(path.resolve(rootDir))) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }

        let target = fullPath;
        if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
          target = path.join(target, 'index.html');
        }

        if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
          res.writeHead(404);
          res.end(`Not Found: ${relPath}`);
          return;
        }

        const ext = path.extname(target).toLowerCase();
        const mime = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': mime,
          'Cache-Control': 'no-store',
          'Access-Control-Allow-Origin': '*',
        });
        fs.createReadStream(target).pipe(res);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function waitForDevTools(port, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(
          (t) => t.type === 'page' && t.webSocketDebuggerUrl
        );
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry until Chrome DevTools endpoint responds
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`Timed out waiting for Chrome DevTools on port ${port}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.exceptions = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', (err) =>
        reject(new Error(`CDP WebSocket error: ${err.message || err}`))
      );
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) {
          reject(new Error(`CDP error (${msg.error.code}): ${msg.error.message}`));
        } else {
          resolve(msg.result);
        }
      } else if (msg.method === 'Runtime.exceptionThrown') {
        const details = msg.params?.exceptionDetails;
        const desc =
          details?.exception?.description ||
          details?.text ||
          'Uncaught runtime exception';
        this.exceptions.push(desc);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore close errors
    }
  }
}

function formatException(details) {
  const desc = details?.exception?.description || details?.text || 'Unknown JS error';
  const loc =
    details?.url ? ` (${details.url}:${details.lineNumber}:${details.columnNumber})` : '';
  return `${desc}${loc}`;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  if (!opts.url && !opts.html) {
    printHelp();
    throw new Error('Either --html <file> or --url <url> is required.');
  }
  if (!opts.out && opts.stills.length === 0 && opts.stillsNamed.length === 0) {
    throw new Error('Provide --out <file.mp4>, --stills <f1,f2,...>, and/or --stills-named <name:f,...>.');
  }
  if (opts.html && !fs.existsSync(opts.html)) {
    throw new Error(`HTML file not found: ${opts.html}`);
  }
  if (opts.audio && !fs.existsSync(opts.audio)) {
    throw new Error(`Audio file not found: ${opts.audio}`);
  }

  const chromeBin = findChromeBinary(opts.chrome);
  const cdpPort = await findFreePort();
  const userDataDir = `/tmp/shutter-cdp-${process.pid}-${Date.now()}`;

  let staticSrv = null;
  let targetUrl = opts.url;

  if (opts.html) {
    const rootDir = resolveStaticRoot(opts.html, opts.root);
    const { server, port } = await startStaticServer(rootDir);
    staticSrv = server;
    const relUrl = path
      .relative(rootDir, opts.html)
      .split(path.sep)
      .map(encodeURIComponent)
      .join('/');
    targetUrl = `http://127.0.0.1:${port}/${relUrl}`;
  }

  const stillsDir =
    opts.stills.length > 0 || opts.stillsNamed.length > 0
      ? opts.stillsDir ||
        (opts.out
          ? path.join(path.dirname(opts.out), 'stills')
          : path.resolve('stills'))
      : null;

  if (stillsDir) {
    fs.mkdirSync(stillsDir, { recursive: true });
  }
  if (opts.out) {
    fs.mkdirSync(path.dirname(opts.out), { recursive: true });
  }

  const chrome = spawn(
    chromeBin,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu-sandbox',
      '--hide-scrollbars',
      '--mute-audio',
      '--autoplay-policy=no-user-gesture-required',
      '--force-device-scale-factor=1',
      '--force-color-profile=srgb',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      `--window-size=${opts.width},${opts.height}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );

  let chromeErr = '';
  chrome.stderr.on('data', (d) => {
    chromeErr += d.toString();
  });

  let cdp = null;
  let ff = null;

  try {
    const wsUrl = await waitForDevTools(cdpPort);
    cdp = new CDPClient(wsUrl);
    await cdp.ready;

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: opts.width,
      height: opts.height,
      deviceScaleFactor: 1,
      mobile: false,
    });

    if (!opts.allowNondeterminism) {
      await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
        source: `(() => {
          Math.random = function() {
            throw new Error('[Shutter Determinism Guard] Math.random() is forbidden during rendering. Use core/noise.js mulberry32.');
          };
          Date.now = function() {
            throw new Error('[Shutter Determinism Guard] Date.now() is forbidden during rendering. Use virtual timeline t.');
          };
          window.requestAnimationFrame = function() {
            throw new Error('[Shutter Determinism Guard] requestAnimationFrame() is forbidden during deterministic rendering.');
          };
        })();`,
      });
    }

    await cdp.send('Page.navigate', { url: targetUrl });

    // Wait for page readiness and window.__SHUTTER_RENDER_FRAME__
    let ready = false;
    for (let i = 0; i < 250; i++) {
      if (cdp.exceptions.length > 0) {
        throw new Error(`Page initialization error: ${cdp.exceptions[0]}`);
      }
      const check = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          if (document.readyState !== 'complete') return false;
          if (typeof window.__SHUTTER_RENDER_FRAME__ !== 'function') return false;
          if (window.__SHUTTER_READY__ === false) return false;
          return true;
        })()`,
        returnByValue: true,
      });
      if (check.exceptionDetails) {
        throw new Error(`Readiness check failed: ${formatException(check.exceptionDetails)}`);
      }
      if (check.result?.value) {
        ready = true;
        break;
      }
      await new Promise((r) => setTimeout(r, 80));
    }

    if (!ready) {
      throw new Error(
        `Timed out waiting for window.__SHUTTER_RENDER_FRAME__ on ${targetUrl}`
      );
    }

    // If window.__SHUTTER_READY__ is a Promise, await it explicitly
    const readyWait = await cdp.send('Runtime.evaluate', {
      expression: `Promise.resolve(window.__SHUTTER_READY__).then(() => true)`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (readyWait.exceptionDetails) {
      throw new Error(
        `__SHUTTER_READY__ rejected: ${formatException(readyWait.exceptionDetails)}`
      );
    }

    // Resolve total frames when video output is requested
    let totalFrames = opts.frames;
    if (totalFrames === null && opts.duration !== null) {
      totalFrames = Math.round(opts.duration * opts.fps);
    }
    if (totalFrames === null && opts.out) {
      const probed = await cdp.send('Runtime.evaluate', {
        expression: `typeof window.__SHUTTER_TOTAL_FRAMES__ === 'number' ? window.__SHUTTER_TOTAL_FRAMES__ : null`,
        returnByValue: true,
      });
      totalFrames = probed.result?.value ?? Math.round(5 * opts.fps);
    }

    const stillsSet = new Set(opts.stills);
    const savedStills = [];
    const layoutDump = {};

    async function collectLayoutIfPresent(key, frameIndex) {
      if (!opts.layoutOut) return;
      const ev = await cdp.send('Runtime.evaluate', {
        expression: `typeof window.__SHUTTER_LAYOUT__ === 'function' ? window.__SHUTTER_LAYOUT__(${frameIndex}) : null`,
        returnByValue: true,
      });
      if (!ev.exceptionDetails && ev.result?.value) {
        layoutDump[key] = ev.result.value;
      }
    }

    async function renderFrameOnPage(frameIndex) {
      const ev = await cdp.send('Runtime.evaluate', {
        expression: `window.__SHUTTER_RENDER_FRAME__(${frameIndex})`,
        awaitPromise: true,
        returnByValue: true,
      });
      if (ev.exceptionDetails) {
        throw new Error(
          `JS error at frame ${frameIndex}: ${formatException(ev.exceptionDetails)}`
        );
      }
      if (cdp.exceptions.length > 0) {
        throw new Error(
          `Uncaught page exception at frame ${frameIndex}: ${cdp.exceptions[0]}`
        );
      }
      return ev.result?.value;
    }

    // Mode 1: Full video render (+ optional inline stills)
    if (opts.out) {
      const isPng = opts.format === 'png';
      const exactDurSec = (totalFrames / opts.fps).toFixed(6);
      const ffArgs = [
        '-y',
        '-f', 'image2pipe',
        '-vcodec', isPng ? 'png' : 'mjpeg',
        '-r', String(opts.fps),
        '-i', '-',
      ];

      if (opts.audio) {
        ffArgs.push('-i', opts.audio);
      }

      ffArgs.push(
        '-vf', 'scale=in_range=full:out_range=tv:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709',
        '-c:v', 'libx264',
        '-x264-params', 'colorprim=bt709:transfer=bt709:colormatrix=bt709',
        '-preset', opts.preset,
        '-crf', String(opts.crf),
        '-pix_fmt', 'yuv420p',
        '-color_range', 'tv',
        '-colorspace', 'bt709',
        '-color_primaries', 'bt709',
        '-color_trc', 'bt709',
        '-movflags', '+faststart'
      );

      if (opts.audio) {
        ffArgs.push(
          '-map', '0:v:0',
          '-map', '1:a:0',
          '-af', 'apad',
          '-t', exactDurSec,
          '-c:a', 'aac',
          '-b:a', '192k'
        );
      } else {
        ffArgs.push('-an');
      }

      ffArgs.push(opts.out);

      ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'ignore', 'pipe'] });
      let ffErr = '';
      let ffFailed = null;
      ff.stderr.on('data', (d) => {
        ffErr += d.toString();
      });
      const ffExitPromise = new Promise((resolve, reject) => {
        ff.on('error', (err) => {
          ffFailed = err;
          reject(new Error(`ffmpeg spawn error: ${err.message}`));
        });
        ff.on('close', (code) => {
          if (code === 0) resolve();
          else {
            const err = new Error(`ffmpeg exited with code ${code}:\n${ffErr.slice(-800)}`);
            ffFailed = err;
            reject(err);
          }
        });
      });
      ff.stdin.on('error', (err) => {
        if (!ffFailed) ffFailed = new Error(`ffmpeg stdin error (${err.code || err.message}):\n${ffErr.slice(-800)}`);
      });

      const t0 = Date.now();
      for (let f = 0; f < totalFrames; f++) {
        if (ffFailed) throw ffFailed;
        await renderFrameOnPage(f);

        const captureParams = isPng
          ? { format: 'png' }
          : { format: 'jpeg', quality: opts.quality };
        const { data } = await cdp.send('Page.captureScreenshot', captureParams);
        const buf = Buffer.from(data, 'base64');

        if (ffFailed) throw ffFailed;
        if (!ff.stdin.write(buf)) {
          await new Promise((r) => ff.stdin.once('drain', r));
        }

        if (stillsSet.has(f)) {
          const pngData = isPng
            ? data
            : (await cdp.send('Page.captureScreenshot', { format: 'png' })).data;
          const stillPath = path.join(
            stillsDir,
            `frame_${String(f).padStart(5, '0')}.png`
          );
          fs.writeFileSync(stillPath, Buffer.from(pngData, 'base64'));
          savedStills.push(stillPath);
          await collectLayoutIfPresent(`frame_${String(f).padStart(5, '0')}`, f);
          stillsSet.delete(f);
        }

        if (f % 100 === 0 || f === totalFrames - 1) {
          const pct = (((f + 1) / totalFrames) * 100).toFixed(1);
          const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
          console.log(
            `[shutter-render] Frame ${f + 1}/${totalFrames} (${pct}%) — ${elapsed}s`
          );
        }
      }

      ff.stdin.end();
      await ffExitPromise;

      const elapsedTotal = ((Date.now() - t0) / 1000).toFixed(2);
      console.log(
        `[shutter-render] VIDEO_DONE: ${opts.out} (${totalFrames} frames @ ${opts.fps}fps in ${elapsedTotal}s)`
      );
    }

    // Mode 2: Named stills capture (--stills-named seg0a:0,seg0b:1,...)
    if (opts.stillsNamed.length > 0) {
      for (const item of opts.stillsNamed) {
        await renderFrameOnPage(item.frame);
        await collectLayoutIfPresent(item.name, item.frame);
        const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
        const stillPath = path.join(stillsDir, `${item.name}.png`);
        fs.writeFileSync(stillPath, Buffer.from(data, 'base64'));
        savedStills.push(stillPath);
      }
    }

    // Mode 3: Any remaining numeric stills
    if (stillsSet.size > 0) {
      const remaining = Array.from(stillsSet).sort((a, b) => a - b);
      for (const f of remaining) {
        await renderFrameOnPage(f);
        await collectLayoutIfPresent(`frame_${String(f).padStart(5, '0')}`, f);
        const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
        const stillPath = path.join(
          stillsDir,
          `frame_${String(f).padStart(5, '0')}.png`
        );
        fs.writeFileSync(stillPath, Buffer.from(data, 'base64'));
        savedStills.push(stillPath);
      }
    }

    if (opts.layoutOut) {
      fs.mkdirSync(path.dirname(opts.layoutOut), { recursive: true });
      fs.writeFileSync(opts.layoutOut, JSON.stringify(layoutDump, null, 2));
      console.log(`[shutter-render] LAYOUT_DONE: ${opts.layoutOut}`);
    }

    if (savedStills.length > 0) {
      console.log(
        `[shutter-render] STILLS_DONE: ${savedStills.length} PNG(s) in ${stillsDir}`
      );
    }
  } catch (err) {
    if (chromeErr.trim()) {
      err.message += `\n[chrome stderr] ${chromeErr.slice(-400)}`;
    }
    throw err;
  } finally {
    if (cdp) cdp.close();
    if (ff && !ff.killed) {
      try {
        ff.kill('SIGKILL');
      } catch {
        // ignore
      }
    }
    try {
      chrome.kill('SIGKILL');
    } catch {
      // ignore
    }
    if (staticSrv) {
      if (typeof staticSrv.closeAllConnections === 'function') {
        staticSrv.closeAllConnections();
      }
      await new Promise((r) => staticSrv.close(r));
    }
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(`[shutter-render] ERROR: ${err.stack || err.message || err}`);
  process.exit(1);
});
