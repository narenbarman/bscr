/** @type {import('next').NextConfig} */
const withTM = require('next-transpile-modules')(['react-native-web', 'react-native']);

const nextConfig = withTM({
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
    };
    return config;
  },
});

module.exports = nextConfig