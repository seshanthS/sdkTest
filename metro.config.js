const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  watchFolders: [
    // Include the local SDK package in watchFolders so Metro can detect changes
    path.resolve(__dirname, '../../selfxyz/selfapp/packages/mobile-sdk-alpha'),
    // Include the common package that the SDK depends on
    path.resolve(__dirname, '../../selfxyz/selfapp/packages/mobile-sdk-alpha/node_modules/@selfxyz/common'),
    // Include the selfapp common directory for @anon-aadhaar/core
    path.resolve(__dirname, '../../selfxyz/selfapp/common'),
  ],
  resolver: {
    alias: {
      'crypto': 'react-native-crypto',
      'buffer': 'buffer',
      'stream': 'stream-browserify',
      'util': 'util',
      'process': 'process',
      'string_decoder': 'string_decoder',
    },
    fallback: {
      'crypto': require.resolve('react-native-crypto'),
      'buffer': require.resolve('buffer'),
      'stream': require.resolve('stream-browserify'),
      'util': require.resolve('util'),
      'process': require.resolve('process'),
      'string_decoder': require.resolve('string_decoder'),
      'fs': false,
      'path': false,
      'os': false,
      'net': false,
      'tls': false,
      'child_process': false,
    },
    // Enable symlink support for local packages
    symlinks: true,
    // Add additional node modules paths to resolve dependencies from linked packages
    nodeModulesPaths: [
      path.resolve(__dirname, 'node_modules'),
      path.resolve(__dirname, '../../selfxyz/selfapp/packages/mobile-sdk-alpha/node_modules'),
      path.resolve(__dirname, '../../selfxyz/selfapp/node_modules'),
      path.resolve(__dirname, '../../selfxyz/selfapp/common/node_modules'),
    ],
    // Force crypto resolution to use polyfill regardless of where it's loaded from
    resolverMainFields: ['react-native', 'browser', 'main'],
    platforms: ['ios', 'android', 'native', 'web'],
  },
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
