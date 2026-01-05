import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const polyfillPath = path.join(__dirname, 'polyfill.js').replace(/\\/g, '/');

const env = { ...process.env };
// Ensure paths are properly formatted for URL if needed, but Windows paths usually work with file://
// For --import, it expects a URL or a path relative to CWD.
// We will use file URL to be safe.
const polyfillUrl = `file:///${polyfillPath}`;
env.NODE_OPTIONS = (env.NODE_OPTIONS || '') + ` --import "${polyfillUrl}"`;

console.log('Running Quasar with Polyfill:', polyfillUrl);

const cmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const child = spawn(cmd, ['quasar', 'dev'], {
  stdio: 'inherit',
  env: env
});

child.on('close', (code) => {
  process.exit(code);
});
