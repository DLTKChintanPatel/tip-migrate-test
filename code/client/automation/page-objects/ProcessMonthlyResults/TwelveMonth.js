var processMonthlyResults = require('../ProcessMonthlyResults.js');

var TwelveMonth = function () {
    var self = this;
    self.url = processMonthlyResults.twelveMonthUrl;
    self.scope = processMonthlyResults.scope.$('twelvemonth');
};
module.exports = new TwelveMonth();