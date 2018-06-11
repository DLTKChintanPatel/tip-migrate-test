var processMonthlyResults = require('../ProcessMonthlyResults.js');

var ThreeMonth = function () {
    var self = this;
    self.url = processMonthlyResults.threeMonthUrl;
    self.scope = processMonthlyResults.scope.$('threemonth');
};
module.exports = new ThreeMonth();