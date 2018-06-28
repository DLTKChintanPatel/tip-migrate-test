//Reporting Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var Reporting = function () {
    var self = this;
    self.name = "Reporting";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#reporting');

    //Default Rating Alert Notification
    self.emailRecipientLoginIdField = self.scope.$('input[ng-model="vm.ratingAlertUser"]');
    self.sendAlertIfBelowField = self.scope.$('input[ng-model="vm.alertRatingPercnt"]');
    self.alertUseRateDropdown = self.scope.$('select[ng-model="vm.alertUseRate"]');

    //Supplier Rating Scorecard Report
    self.defaultDeliveryTargetField = self.scope.$('input[ng-model="vm.gblDlvrPrfmTrgt"]');
    self.defaultPerformanceTargetField = self.scope.$('input[ng-model="vm.gblQltyPrfmTrgt"]');

    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'validation\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'po\')"]');
};
module.exports = new Reporting();