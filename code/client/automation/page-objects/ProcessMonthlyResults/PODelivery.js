var processMonthlyResults = require('../ProcessMonthlyResults.js');

var PODelivery = function () {
    var self = this;
    self.url = processMonthlyResults.poDeliveryUrl;
    self.scope = processMonthlyResults.scope.$('podelivery');
};
module.exports = new PODelivery();