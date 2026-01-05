import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import process from 'node:process';

// Polyfill crypto.hash for Node < 21.7 / 20.12
// This is required because Quasar App Vite v2 uses crypto.hash which is missing in Node 20.11.
if (!crypto.hash) {
  console.log('Patching crypto.hash for Node.js ' + process.version);
  crypto.hash = (algorithm, data, outputEncoding) => {
    return crypto.createHash(algorithm).update(data).digest(outputEncoding || 'hex');
  };
}

// Run the original dev command
const cmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const child = spawn(cmd, ['quasar', 'dev'], { stdio: 'inherit' });

child.on('close', (code) => {
  process.exit(code);
});
