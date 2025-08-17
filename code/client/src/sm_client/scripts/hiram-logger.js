// Hiram Logger for Angular Application
const $log = {
  info: function(...args) {
    console.info('[INFO]', ...args);
  },
  error: function(...args) {
    console.error('[ERROR]', ...args);
  },
  warn: function(...args) {
    console.warn('[WARN]', ...args);
  },
  debug: function(...args) {
    console.debug('[DEBUG]', ...args);
  }
};

module.exports = $log;