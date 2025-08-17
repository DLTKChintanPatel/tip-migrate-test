// Globalize module for Angular Application
const globalize = {
  culture: function(culture) {
    return culture || 'en-US';
  },
  format: function(value, format) {
    if (typeof value === 'number') {
      return value.toLocaleString();
    }
    return value ? value.toString() : '';
  },
  parseDate: function(value, formats) {
    return new Date(value);
  },
  formatDate: function(value, format) {
    if (value instanceof Date) {
      return value.toLocaleDateString();
    }
    return value;
  }
};

module.exports = globalize;