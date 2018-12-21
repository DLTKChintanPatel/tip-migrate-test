//Reporting Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var Reporting = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".Reporting";
    self.link = self.parent.reportingTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "reporting") and contains(@style, "display: block;")]'));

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