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
      'fs': false,
      'constants': false,
      'web-worker': false,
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
      'constants': false,
      'web-worker': false,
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
    // Make sure certain modules are always resolved correctly
    resolveRequest: (context, moduleName, platform) => {
      if (moduleName === 'crypto') {
        return {
          filePath: require.resolve('react-native-crypto'),
          type: 'sourceFile',
        };
      }
      if (moduleName === 'fs') {
        return {
          type: 'empty',
        };
      }
      if (moduleName === 'path') {
        return {
          type: 'empty',
        };
      }
      if (moduleName === 'os') {
        return {
          type: 'empty',
        };
      }
      if (moduleName === 'constants') {
        return {
          type: 'empty',
        };
      }
      if (moduleName === 'web-worker') {
        return {
          type: 'empty',
        };
      }
      // Handle dynamic imports that Metro can't resolve
      if (moduleName.includes('web-worker') || moduleName.includes('worker_threads')) {
        return {
          type: 'empty',
        };
      }
      // Handle ffjavascript library issues for React Native
      if (moduleName.includes('ffjavascript') && platform === 'ios') {
        // Try to resolve from the main ffjavascript package instead of nested ones
        try {
          const ffjavascriptPath = require.resolve('ffjavascript');
          return {
            filePath: ffjavascriptPath,
            type: 'sourceFile',
          };
        } catch {
          // If we can't resolve it, provide an empty module
          return {
            type: 'empty',
          };
        }
      }
      return context.resolveRequest(context, moduleName, platform);
    },
    // Force crypto resolution to use polyfill regardless of where it's loaded from
    resolverMainFields: ['react-native', 'browser', 'main'],
    platforms: ['ios', 'android', 'native', 'web'],
  },
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: true,
        inlineRequires: true,
      },
    }),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
