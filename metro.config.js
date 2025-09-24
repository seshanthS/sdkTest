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
  ],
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
    // Enable symlink support for local packages
    symlinks: true,
    // Add additional node modules paths to resolve dependencies from linked packages
    nodeModulesPaths: [
      path.resolve(__dirname, 'node_modules'),
      path.resolve(__dirname, '../../selfxyz/selfapp/packages/mobile-sdk-alpha/node_modules'),
      path.resolve(__dirname, '../../selfxyz/selfapp/node_modules'),
    ],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
