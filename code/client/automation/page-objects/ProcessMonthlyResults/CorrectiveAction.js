var processMonthlyResults = require('../ProcessMonthlyResults.js');

var CorrectiveAction = function () {
    var self = this;
    self.url = processMonthlyResults.correctiveActionUrl;
    self.scope = processMonthlyResults.scope.$('processMonthlyResultscorrectiveaction');
};
module.exports = new CorrectiveAction();