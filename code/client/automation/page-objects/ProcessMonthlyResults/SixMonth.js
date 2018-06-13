var processMonthlyResults = require('../ProcessMonthlyResults.js');

var SixMonth = function () {
    var self = this;
    self.url = processMonthlyResults.sixMonthUrl;
    self.scope = processMonthlyResults.scope.$('sixmonth');
};
module.exports = new SixMonth();