// Web shim for react-native-screens
// This provides web-compatible implementations

export const enableScreens = (shouldEnableScreens = true) => {
  // No-op on web, screens are enabled by default
};

export const screensEnabled = () => true;

export const enableFreeze = () => {};

export default {
  enableScreens,
  screensEnabled,
  enableFreeze,
};

