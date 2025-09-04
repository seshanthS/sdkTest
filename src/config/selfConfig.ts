// Self SDK configuration
import { defaultConfig, mergeConfig } from '@selfxyz/mobile-sdk-alpha';

export const selfSdkConfig = mergeConfig(defaultConfig, {
  endpoints: {
    api: 'https://api.self.xyz', // Replace with your actual API endpoint
    teeWs: 'wss://tee.self.xyz', // Replace with your actual TEE WebSocket endpoint
    artifactsCdn: 'https://cdn.self.xyz', // Replace with your actual CDN endpoint
  },
  timeouts: {
    httpMs: 30000,
    wsMs: 60000,
    scanMs: 60000,
    proofMs: 120000,
  },
  features: {
    // Enable any specific features you need
  },
  tlsPinning: {
    enabled: false, // Set to true in production with proper pins
  },
});
