const { mergeConfig } = require('vite');

module.exports = (config) => {
  // Important: always return the modified config
  return mergeConfig(config, {
    optimizeDeps: {
        include: [
            'property-expr',
            'toposort',
            'fuzzysort',
            'es-toolkit/compat/isEqual',
            'extend',
            'debug',
            'sanitize-html',
        ],
    },
});
};
