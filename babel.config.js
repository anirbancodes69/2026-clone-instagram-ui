module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@screens': './src/screens',
            '@components': './src/components',
            '@navigation': './src/navigation',
            '@api': './src/api',
            '@hooks': './src/hooks',
            '@app-types': './src/types',
          },
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
