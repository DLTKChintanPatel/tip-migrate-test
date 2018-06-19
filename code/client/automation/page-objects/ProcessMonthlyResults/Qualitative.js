var processMonthlyResults = require('../ProcessMonthlyResults.js');

var Qualitative = function () {
    var self = this;
    self.name = "Qualitative";
    self.url = processMonthlyResults.qualitativeUrl;
    self.scope = processMonthlyResults.scope.$('qualitative');
    self.qualitativeRatingField = self.scope.$('input[ng-model="vm.domain.qualitativeRate.totalScore"]');
};
module.exports = new Qualitative();