const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  server: {
    // When Metro starts, open the DevTools (inspector) in the default browser.
    open: true,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
