module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Add any additional babel plugins if needed
  ],
  env: {
    production: {
      plugins: [
        // Production-specific plugins
      ],
    },
  },
};
