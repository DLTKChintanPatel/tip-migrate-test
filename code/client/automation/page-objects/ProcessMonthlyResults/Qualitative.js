var processMonthlyResults = require('../ProcessMonthlyResults.js');

var Qualitative = function () {
    var self = this;
    self.url = processMonthlyResults.qualitativeUrl;
    self.scope = processMonthlyResults.scope.$('qualitative');
};
module.exports = new Qualitative();