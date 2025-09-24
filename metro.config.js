const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    alias: {
      'crypto': 'react-native-crypto',
      'buffer': 'buffer',
      'stream': 'stream-browserify',
      'util': 'util',
    },
    fallback: {
      'crypto': require.resolve('react-native-crypto'),
      'buffer': require.resolve('buffer'),
      'stream': require.resolve('stream-browserify'),
      'util': require.resolve('util'),
      'fs': false,
      'path': false,
      'os': false,
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
