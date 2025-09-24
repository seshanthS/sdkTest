// React Native polyfills for Node.js modules
import 'react-native-get-random-values';

// Crypto polyfill - must be set up before any other imports that might use crypto
import crypto from 'react-native-crypto';
global.crypto = crypto;
global.require = global.require || (() => {
  throw new Error('require is not supported in React Native');
});

// Buffer polyfill
import { Buffer } from 'buffer';
global.Buffer = Buffer;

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

// Make sure crypto is available as a require-able module
if (typeof global.__requirePolyfill === 'undefined') {
  global.__requirePolyfill = true;
  const originalRequire = global.require;
  global.require = function(moduleName) {
    if (moduleName === 'crypto') {
      return crypto;
    }
    if (moduleName === 'buffer') {
      return { Buffer };
    }
    if (moduleName === 'process') {
      return process;
    }
    if (moduleName === 'stream') {
      return { Readable, Writable, Transform, Duplex };
    }
    return originalRequire ? originalRequire.apply(this, arguments) : {};
  };
}

// Export for direct imports
export { Readable, Writable, Transform, Duplex };
