// Reads the Google Maps key from the environment so it never lands in git.
// Put GOOGLE_MAPS_API_KEY in a local .env file (see .env.example).
module.exports = ({ config }) => ({
  ...config,
  android: {
    ...config.android,
    config: {
      ...(config.android?.config || {}),
      googleMaps: { apiKey: process.env.GOOGLE_MAPS_API_KEY },
    },
  },
});
