// Self SDK adapters implementation
import { reactNativeScannerAdapter } from '@selfxyz/mobile-sdk-alpha';
import type { Adapters, NetworkAdapter, WsConn } from '@selfxyz/mobile-sdk-alpha';

// HTTP adapter using fetch
const httpAdapter = {
  async fetch(input: RequestInfo, init?: RequestInit): Promise<Response> {
    return fetch(input, init);
  },
};

// WebSocket adapter
const wsAdapter = {
  connect(url: string, opts?: { signal?: AbortSignal; headers?: Record<string, string> }): WsConn {
    const ws = new WebSocket(url);

    return {
      send: (data: string | ArrayBufferView | ArrayBuffer) => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(data);
        }
      },
      close: () => ws.close(),
      onMessage: (cb: (data: any) => void) => {
        ws.onmessage = (event) => cb(event.data);
      },
      onError: (cb: (e: any) => void) => {
        ws.onerror = cb;
      },
      onClose: (cb: () => void) => {
        ws.onclose = cb;
      },
    };
  },
};

// Network adapter
const networkAdapter: NetworkAdapter = {
  http: httpAdapter,
  ws: wsAdapter,
};

// Crypto adapter using a simple implementation
const cryptoAdapter = {
  async hash(input: Uint8Array, algo: 'sha256' = 'sha256'): Promise<Uint8Array> {
    // Simple hash implementation - in production, use a proper crypto library
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      const char = input[i];
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    // Convert hash to Uint8Array (32 bytes)
    const result = new Uint8Array(32);
    for (let i = 0; i < 32; i++) {
      result[i] = (hash >>> (i * 8)) & 0xff;
    }
    return result;
  },

  async sign(data: Uint8Array, keyRef: string): Promise<Uint8Array> {
    // For now, return a mock signature
    // In production, you should implement proper key management
    console.warn('CryptoAdapter.sign is using mock implementation');
    return new Uint8Array(32); // 32 bytes for a mock signature
  },
};

// Optional: Storage adapter using AsyncStorage (you'll need to install @react-native-async-storage/async-storage)
// const storageAdapter = {
//   async getItem(key: string): Promise<string | null> {
//     const AsyncStorage = require('@react-native-async-storage/async-storage');
//     return AsyncStorage.getItem(key);
//   },
//
//   async setItem(key: string, value: string): Promise<void> {
//     const AsyncStorage = require('@react-native-async-storage/async-storage');
//     return AsyncStorage.setItem(key, value);
//   },
//
//   async removeItem(key: string): Promise<void> {
//     const AsyncStorage = require('@react-native-async-storage/async-storage');
//     return AsyncStorage.removeItem(key);
//   },
// };

// Optional: Analytics adapter (implement based on your analytics service)
// const analyticsAdapter = {
//   trackEvent(event: string, payload?: any): void {
//     console.log('Analytics event:', event, payload);
//     // Implement your analytics tracking here
//   },
// };

// Optional: Auth adapter (implement based on your authentication system)
// const authAdapter = {
//   async getPrivateKey(): Promise<string | null> {
//     // Implement secure key retrieval
//     console.warn('AuthAdapter.getPrivateKey is using mock implementation');
//     return null;
//   },
// };

// Optional: Clock adapter
// const clockAdapter = {
//   now(): number {
//     return Date.now();
//   },
//
//   async sleep(ms: number, signal?: AbortSignal): Promise<void> {
//     return new Promise((resolve, reject) => {
//       const timeout = setTimeout(resolve, ms);
//       if (signal) {
//         signal.addEventListener('abort', () => {
//           clearTimeout(timeout);
//           reject(new Error('Aborted'));
//         });
//       }
//     });
//   },
// };

// Auth adapter - mock implementation
const authAdapter = {
  async getPrivateKey(): Promise<string | null> {
    // In production, implement secure key retrieval from secure storage
    console.warn('AuthAdapter.getPrivateKey is using mock implementation');
    return null; // Return null to indicate no key is available
  },
};

// Documents adapter - mock implementation
const documentsAdapter = {
  async loadDocumentCatalog(): Promise<any> {
    // In production, implement document catalog loading from storage
    console.warn('DocumentsAdapter.loadDocumentCatalog is using mock implementation');
    return { documents: [] };
  },

  async loadDocumentById(id: string): Promise<any> {
    // In production, implement document loading by ID
    console.warn('DocumentsAdapter.loadDocumentById is using mock implementation');
    return null;
  },

  async saveDocumentCatalog(catalog: any): Promise<void> {
    // In production, implement document catalog saving
    console.warn('DocumentsAdapter.saveDocumentCatalog is using mock implementation');
  },
};

// Optional: Logger adapter
// const loggerAdapter = {
//   log(level: string, message: string, meta?: any): void {
//     console.log(`[${level.toUpperCase()}] ${message}`, meta);
//   },
// };

// Export the adapters configuration
export const selfAdapters: Adapters = {
  scanner: reactNativeScannerAdapter,
  network: networkAdapter,
  crypto: cryptoAdapter,
  auth: authAdapter,
  documents: documentsAdapter,
  // Add optional adapters as needed:
  // storage: storageAdapter,
  // analytics: analyticsAdapter,
  // clock: clockAdapter,
  // logger: loggerAdapter,
};
