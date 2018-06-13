var processMonthlyResults = require('../ProcessMonthlyResults.js');

var Nonconformance = function () {
    var self = this;
    self.url = processMonthlyResults.nonconformanceUrl;
    self.scope = processMonthlyResults.scope.$('processMonthlyResultsnonconformance');
};
module.exports = new Nonconformance();