import crypto from 'node:crypto';

if (!crypto.hash) {
  // console.log('[Polyfill] Patching crypto.hash for Node ' + process.version);
  crypto.hash = (algorithm, data, outputEncoding) => {
    return crypto.createHash(algorithm).update(data).digest(outputEncoding || 'hex');
  };
}
