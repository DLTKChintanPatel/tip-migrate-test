var processMonthlyResults = require('../ProcessMonthlyResults.js');

var OneMonth = function () {
    var self = this;
    self.url = processMonthlyResults.oneMonthUrl;
    self.scope = processMonthlyResults.scope.$('onemonth');
};
module.exports = new OneMonth();