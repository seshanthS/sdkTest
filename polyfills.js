// React Native polyfills for Node.js modules
import 'react-native-get-random-values';

// Crypto polyfill - must be set up before any other imports that might use crypto
import crypto from 'react-native-crypto';
global.crypto = crypto;
global.require = global.require || (() => {
  throw new Error('require is not supported in React Native');
});

// Buffer polyfill - ensure it's robust
import { Buffer } from 'buffer';
global.Buffer = Buffer;

// Ensure Buffer has all necessary methods
if (!Buffer.prototype.slice) {
  Buffer.prototype.slice = function(start, end) {
    return this.subarray(start, end);
  };
}

// Ensure Uint8Array has slice method too
if (!Uint8Array.prototype.slice) {
  Uint8Array.prototype.slice = function(start, end) {
    return this.subarray(start, end);
  };
}

// Process polyfill
import process from 'process';
global.process = process;

// Stream polyfill
import { Readable, Writable, Transform, Duplex } from 'stream-browserify';
global.stream = {
  Readable,
  Writable,
  Transform,
  Duplex,
  Stream: Readable
};

// Additional global polyfills that might be needed
global.setImmediate = global.setImmediate || ((fn, ...args) => setTimeout(fn, 0, ...args));
global.clearImmediate = global.clearImmediate || clearTimeout;

// Additional Buffer utilities to prevent undefined errors
global.BufferFrom = function(data, encoding) {
  if (data === undefined || data === null) {
    return Buffer.alloc(0);
  }
  return Buffer.from(data, encoding);
};

// Robust array slice function
global.safeSlice = function(arr, start, end) {
  if (!arr || typeof arr.slice !== 'function') {
    console.warn('safeSlice: invalid array', arr);
    return new Uint8Array(0);
  }
  return arr.slice(start, end);
};

// Make sure crypto is available as a require-able module
if (typeof global.__requirePolyfill === 'undefined') {
  global.__requirePolyfill = true;
  const originalRequire = global.require;
  global.require = function(moduleName) {
    if (moduleName === 'crypto') {
      return crypto;
    }
    if (moduleName === 'buffer') {
      return { Buffer, BufferFrom: global.BufferFrom };
    }
    if (moduleName === 'process') {
      return process;
    }
    if (moduleName === 'stream') {
      return { Readable, Writable, Transform, Duplex };
    }
    if (moduleName === 'util') {
      return require('util');
    }
    if (moduleName === 'string_decoder') {
      return require('string_decoder');
    }
    return originalRequire ? originalRequire.apply(this, arguments) : {};
  };
}

// Additional polyfills for common Node.js APIs that might be missing
global.atob = global.atob || ((str) => Buffer.from(str, 'base64').toString('ascii'));
global.btoa = global.btoa || ((str) => Buffer.from(str, 'ascii').toString('base64'));

// Export for direct imports
export { Readable, Writable, Transform, Duplex };
