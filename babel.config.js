module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }], // Enables the v4 JSX transform
    ],
    plugins: [
      "react-native-reanimated/plugin", // MUST always be last
    ],
  };
};
